import { Component, DestroyRef, computed, effect, inject, input, signal } from "@angular/core";
import { LanguageService } from "../i18n/language.service";
import type { TranslationKey } from "../i18n/types";
import type { RuntimeId } from "../catalog";
import { changes, metadata, object, parseExact, record, supportsCrud, targets } from "./crud-protocol";
import type { Envelope, Metadata, Operation, RecordValue, Scalar, Target } from "./crud-protocol";

import { ListGrid, FormComposition, applyDocumentFieldIntent, bindDocumentEditor,
    presentDocumentEditor, updateFormInteraction } from "@alxarafe/aur";
import type { FormFieldChange, FormFieldEdit, FormFieldTouch, FormViewState } from "@alxarafe/aur";
import { document, editor, grid, values } from "./crud-aur";

@Component({ selector: "arp-remote-crud", imports: [ListGrid, FormComposition], templateUrl: "./crud.html" })
export class RemoteCrud {
    readonly baseUrl = input.required<string>();
    readonly runtimeId = input.required<RuntimeId>();
    readonly t = inject(LanguageService).t;
    readonly token = signal("");
    readonly meta = signal<Metadata | undefined>(undefined);
    readonly rows = signal<RecordValue[]>([]);
    readonly selected = signal<RecordValue | undefined>(undefined);
    readonly mode = signal<"create" | "view" | "edit" | "delete" | undefined>(undefined);
    readonly catalogue = signal<Target[]>([]);
    readonly publicTarget = signal("");
    readonly editing = signal<ReturnType<typeof editor> | undefined>(undefined);
    readonly revision = signal(0);
    readonly viewState = signal<FormViewState>({});
    readonly grid = computed(() => this.meta() ? grid(this.meta()!, this.rows(), this.t("crud.records")) : undefined);
    readonly snapshot = computed(() => {
        this.revision();
        const editing = this.editing();
        return editing ? presentDocumentEditor(bindDocumentEditor(editing.session, editing.bindings()),
            editing.definition, { localErrors: "touched-or-submitted", viewState: this.viewState() }) : undefined;
    });
    readonly page = signal(1);
    readonly limit = signal(10);
    readonly next = signal<number | null>(null);
    readonly busy = signal(false);
    readonly blocked = signal(false);
    readonly consent = signal(false);
    readonly readbackKey = signal<object | undefined>(undefined);
    readonly status = signal<TranslationKey>("remote.idle");
    readonly issue = signal<TranslationKey | undefined>(undefined);
    readonly result = signal("");
    private controller = new AbortController();
    private sequence = 0;
    private target = "";
    private credential = "";

    constructor() {
        effect(() => { this.baseUrl(); this.runtimeId(); this.disconnect(); });
        inject(DestroyRef).onDestroy(() => this.disconnect());
    }

    disconnect(): void {
        this.controller.abort();
        this.controller = new AbortController();
        ++this.sequence;
        this.target = "";
        this.credential = "";
        this.token.set("");
        this.meta.set(undefined);
        this.catalogue.set([]);
        this.publicTarget.set("");
        this.rows.set([]);
        this.close();
        this.page.set(1);
        this.next.set(null);
        this.busy.set(false);
        this.issue.set(undefined);
        this.result.set("");
        this.status.set("remote.idle");
    }

    can(operation: Operation): boolean {
        return this.meta()?.operations.includes(operation) ?? false;
    }

    private async request(path: string, inputs?: object): Promise<{ response: Response; text: string; data: unknown }> {
        const response = await fetch(`${this.target}${path}`, {
            method: inputs === undefined ? "GET" : "POST",
            headers: { Authorization: `Bearer ${this.credential}`, ...(inputs === undefined ? {}
                : { "Content-Type": "application/json" }) },
            body: inputs === undefined ? undefined : JSON.stringify(inputs),
            credentials: "omit", redirect: "error", cache: "no-store",
            signal: AbortSignal.any([this.controller.signal, AbortSignal.timeout(10000)]),
        });
        const text = await response.text();
        return { response, text, data: parseExact(text) };
    }

    private async task(action: (sequence: number) => Promise<void>): Promise<void> {
        if (this.busy()) return;
        const sequence = this.sequence;
        this.busy.set(true);
        this.issue.set(undefined);
        try {
            await action(sequence);
        } catch {
            if (sequence === this.sequence) this.issue.set("crud.failed");
        } finally {
            if (sequence === this.sequence) this.busy.set(false);
        }
    }

    async connect(): Promise<void> {
        if (this.busy() || !this.baseUrl() || !this.token()) return;
        const credential = this.token();
        this.disconnect();
        this.credential = credential;
        this.target = this.baseUrl().replace(/\/$/, "");
        this.status.set("remote.connecting");
        const session = this.sequence;
        await this.task(async sequence => {
            // Never send the credential to discovery; only the recognized PHP adapter receives it.
            const response = await fetch(`${this.target}/demo/info`, {
                credentials: "omit", redirect: "error", cache: "no-store",
                signal: AbortSignal.any([this.controller.signal, AbortSignal.timeout(10000)]),
            });
            const info = parseExact(await response.text());
            if (sequence !== this.sequence) return;
            if (!response.ok || !supportsCrud(this.runtimeId(), info)) {
                this.issue.set("crud.unsupported");
                this.status.set("remote.failed");
                this.credential = "";
                return;
            }
            const reply = await this.request("/demo/crud/targets");
            if (sequence !== this.sequence) return;
            if (!reply.response.ok) {
                this.result.set(reply.text);
                this.issue.set(reply.response.status === 403 ? "crud.unauthorized" : "remote.httpError");
                this.status.set("remote.failed");
                this.credential = "";
                return;
            }
            this.catalogue.set(targets(reply.data));
            this.status.set("remote.connected");
        });
        if (session === this.sequence && this.status() !== "remote.connected") {
            this.credential = "";
            this.status.set("remote.failed");
        }
    }

    async selectTarget(name: string): Promise<void> {
        if (this.busy() || !this.catalogue().some(item => item.target === name)) return;
        await this.task(async sequence => {
            this.close();
            this.meta.set(undefined);
            this.rows.set([]);
            this.publicTarget.set(name);
            const reply = await this.request(`/demo/crud/metadata?target=${encodeURIComponent(name)}`);
            if (sequence !== this.sequence) return;
            if (!reply.response.ok) {
                this.result.set(reply.text);
                if (reply.response.status === 403) {
                    this.credential = "";
                    this.catalogue.set([]);
                    this.status.set("remote.failed");
                    this.issue.set("crud.unauthorized");
                    return;
                }
                throw new Error("Metadata unavailable");
            }
            const meta = metadata(reply.data);
            if (meta.target !== name) throw new Error("Mismatched target");
            this.meta.set(meta);
            this.limit.set(meta.pagination.defaultLimit);
            this.page.set(1);
            this.next.set(null);
            if (this.can("LIST")) await this.list(1, sequence);
        });
    }

    selectRow(key: string): void {
        const row = this.rows().find(row => JSON.stringify(row.key) === key);
        if (row) void this.open(row);
    }

    fieldEdit(intent: FormFieldChange | FormFieldEdit): void {
        const editing = this.editing();
        if (!editing || this.busy() || this.blocked()) return;
        applyDocumentFieldIntent(editing.session, intent);
        this.revision.update(value => value + 1);
    }

    touched(intent: FormFieldTouch): void {
        this.viewState.update(state => updateFormInteraction(state, { kind: "touch", path: intent.path }));
    }

    private async invoke(operation: Operation, inputs: object, sequence: number): Promise<Envelope | undefined> {
        const meta = this.meta();
        if (!meta || !this.can(operation)) throw new Error("Unavailable");
        const reply = await this.request("/demo/crud/invoke", { target: meta.target, operation, inputs });
        if (sequence !== this.sequence) return undefined;
        if (reply.response.status === 403) {
            this.result.set(reply.text);
            this.credential = "";
            this.rows.set([]);
            this.catalogue.set([]);
            if (this.editing()) {
                this.meta.update(meta => meta ? { ...meta, operations: [] } : undefined);
                this.blocked.set(true);
            } else {
                this.meta.set(undefined);
                this.close();
                this.status.set("remote.failed");
            }
            this.issue.set("crud.unauthorized");
            return undefined;
        }
        if (!object(reply.data) || !["success", "conflict", "rejected", "failed"].includes(String(reply.data.status))) {
            this.result.set(reply.text);
            throw new Error("Invalid response");
        }
        const envelope = reply.data as unknown as Envelope;
        if (!reply.response.ok || envelope.status !== "success") {
            this.result.set(reply.text);
            this.issue.set(reply.response.status === 403 ? "crud.unauthorized"
                : envelope.status === "conflict" ? "crud.conflict" : "remote.httpError");
            if (envelope.status === "conflict" || envelope.status === "failed" || reply.response.status >= 500
                || /OUTCOME_UNKNOWN/.test(reply.text)) this.blocked.set(true);
            if (/operation-not-allowed|not-authorized|generation|UNAVAILABLE/.test(reply.text)) {
                this.blocked.set(true);
                const catalogue = await this.request("/demo/crud/targets");
                if (sequence !== this.sequence) return undefined;
                this.catalogue.set(catalogue.response.ok ? targets(catalogue.data) : []);
                const selected = this.meta()!.target;
                if (this.catalogue().some(item => item.target === selected)) {
                    const refreshed = await this.request(`/demo/crud/metadata?target=${encodeURIComponent(selected)}`);
                    if (sequence !== this.sequence) return undefined;
                    if (refreshed.response.ok) this.meta.set(metadata(refreshed.data));
                } else this.meta.update(meta => meta ? { ...meta, operations: [] } : undefined);
            }
            return undefined;
        }
        if (operation !== "LIST" && operation !== "GET") this.result.set(reply.text);
        return envelope;
    }

    private async list(page: number, sequence: number): Promise<void> {
        const meta = this.meta()!;
        const reply = await this.invoke("LIST", { page, limit: this.limit() }, sequence);
        if (!reply) return;
        const output = reply.output;
        if (!output || !Array.isArray(output.records) || !object(output.page)
            || !(output.page.next === null || Number.isSafeInteger(output.page.next))) throw new Error("Invalid page");
        this.rows.set(output.records.map(row => record(row,
            meta.fields.filter(field => field.operations.includes("LIST")), meta.identity)));
        this.page.set(page);
        const next = output.page.next as number | null;
        this.next.set(next !== null && next <= meta.pagination.maxPage ? next : null);
    }

    async loadPage(page: number): Promise<void> {
        if (!this.can("LIST") || page < 1 || page > this.meta()!.pagination.maxPage) return;
        await this.task(sequence => this.list(page, sequence));
    }

    async open(row: RecordValue, mode: "view" | "delete" = "view"): Promise<void> {
        if (!this.can("GET")) return;
        await this.task(async sequence => {
            const reply = await this.invoke("GET", { key: row.key }, sequence);
            if (!reply) return;
            if (reply.output?.found !== true) {
                this.close();
                this.issue.set("crud.missing");
                return;
            }
            const current = record(reply.output.record,
                this.meta()!.fields.filter(field => field.operations.includes("GET")),
                this.meta()!.identity);
            if (JSON.stringify(current.key) !== JSON.stringify(row.key)) throw new Error("Mismatched GET identity");
            this.selected.set(current);
            this.editing.set(undefined);
            this.mode.set(mode);
            this.blocked.set(false);
            this.consent.set(false);
        });
    }

    create(): void {
        if (!this.can("CREATE") || this.busy()) return;
        this.close();
        this.editing.set(editor(this.meta()!, true, {}));
        this.viewState.set({});
        this.mode.set("create");
        this.result.set("");
    }

    edit(): void {
        if (this.can("UPDATE") && this.selected() && !this.blocked() && !this.busy()) {
            this.editing.set(editor(this.meta()!, false, this.selected()!.values));
            this.viewState.set({});
            this.mode.set("edit");
        }
    }

    close(): void {
        this.selected.set(undefined);
        this.mode.set(undefined);
        this.editing.set(undefined);
        this.readbackKey.set(undefined);
        this.blocked.set(false);
        this.consent.set(false);
    }

    display(value: Scalar | undefined): string {
        return value === null ? "null" : value === undefined ? "" : String(value);
    }

    async save(event: Event): Promise<void> {
        event.preventDefault();
        const editing = this.editing();
        if (!editing || this.busy() || this.blocked() || editing.session.locked) return;
        this.viewState.update(state => ({ ...state, submitted: true }));
        const submitted = editing.session.submit(editing.plan());
        this.revision.update(value => value + 1);
        if (submitted.kind !== "ready") return;
        const attempt = submitted.submission;
        await this.task(async sequence => {
            const creating = this.mode() === "create";
            const current = this.selected();
            const draft = values(attempt.document);
            const changed = creating ? Object.fromEntries(Object.entries(draft)
                .filter(([name]) => editing.writable.includes(name)))
                : changes(this.meta()!.fields, current!.values, draft);
            const baseline = Object.fromEntries(Object.keys(changed).map(name => [name, current?.values[name]]));
            try {
                const reply = await this.invoke(creating ? "CREATE" : "UPDATE", creating ? { values: changed }
                    : { key: current!.key, changes: changed, baseline }, sequence);
                if (sequence !== this.sequence) return;
                if (!reply) {
                    editing.session.resolve(attempt, this.blocked() ? { kind: "uncertain" }
                        : { kind: "rejected", reason: "validation" });
                    return;
                }
                editing.session.resolve(attempt, { kind: "committed" });
                const key = creating ? reply.output?.key : current!.key;
                if (!key || (creating ? reply.output?.created !== true : typeof reply.output?.changed !== "boolean")) {
                    throw new Error("Incomplete write result");
                }
                this.readbackKey.set(key as object);
                const readback = await this.invoke("GET", { key }, sequence);
                if (sequence !== this.sequence) return;
                if (!readback || readback.output?.found !== true) throw new Error("Readback unavailable");
                const persisted = record(readback.output.record,
                    this.meta()!.fields.filter(field => field.operations.includes("GET")), this.meta()!.identity);
                if (JSON.stringify(persisted.key) !== JSON.stringify(key)) {
                    throw new Error("Mismatched readback identity");
                }
                editing.session.recover(attempt, document(editing.fields, persisted.values, editing.writable), true);
                if (editing.session.locked) throw new Error("Readback rejected");
                this.close();
                if (this.can("LIST")) await this.list(this.page(), sequence);
            } catch (error) {
                if (sequence === this.sequence) {
                    editing.session.resolve(attempt, { kind: "uncertain" });
                    this.blocked.set(true);
                }
                throw error;
            } finally {
                this.revision.update(value => value + 1);
            }
        });
    }

    async reconcile(): Promise<void> {
        const editing = this.editing();
        const key = this.readbackKey();
        if (!editing || !key || !this.can("GET") || editing.session.save.kind === "idle") return;
        const attempt = editing.session.save.submission;
        await this.task(async sequence => {
            const reply = await this.invoke("GET", { key }, sequence);
            if (!reply || reply.output?.found !== true) throw new Error("Readback unavailable");
            const persisted = record(reply.output.record,
                this.meta()!.fields.filter(field => field.operations.includes("GET")), this.meta()!.identity);
            if (JSON.stringify(persisted.key) !== JSON.stringify(key)) {
                throw new Error("Mismatched readback identity");
            }
            editing.session.recover(attempt, document(editing.fields, persisted.values, editing.writable), true);
            this.revision.update(value => value + 1);
            if (!editing.session.locked) {
                this.close();
                if (this.can("LIST")) await this.list(this.page(), sequence);
            }
        });
    }

    async remove(): Promise<void> {
        if (this.mode() !== "delete" || !this.consent() || this.blocked() || !this.selected()) return;
        await this.task(async sequence => {
            const shown = this.selected()!;
            let reply: Envelope | undefined;
            try {
                reply = await this.invoke("DELETE", { key: shown.key, confirmedValues: shown.values }, sequence);
                if (reply && typeof reply.output?.deleted !== "boolean") throw new Error("Invalid DELETE result");
            } catch (error) {
                if (sequence === this.sequence) this.blocked.set(true);
                throw error;
            }
            if (!reply) return;
            this.close();
            if (this.can("LIST")) await this.list(1, sequence);
        });
    }
}
