import { negotiate } from "./protocol";
import type { RuntimeId } from "../catalog";

export type Scalar = string | boolean | null;
export type Values = Record<string, Scalar>;
export const OPERATIONS = ["LIST", "GET", "CREATE", "UPDATE", "DELETE"] as const;
export type Operation = typeof OPERATIONS[number];
export interface Field {
    name: string;
    type: string;
    label: string;
    nullable: boolean;
    key: boolean;
    constraints: Record<string, unknown>;
    requiredOnCreate: boolean;
    operations: Operation[];
}
export interface Metadata {
    demoProtocol: string;
    target: string;
    label: string;
    apiVersion: "arp.metadata/v1";
    identity: { kind: "components"; fields: string[] } | { kind: "reference" };
    fields: Field[];
    operations: Operation[];
    pagination: { defaultLimit: number; maxLimit: number; maxPage: number };
}
export interface RecordValue { key: object; values: Values; }
export interface Envelope {
    status: "success" | "conflict" | "rejected" | "failed";
    output?: Record<string, unknown>;
}

/** Exact numeric metadata stays distinguishable from portable scalar strings. */
export class ExactJsonNumber {
    constructor(readonly source: string) {}

    toJSON(): string {
        return this.source;
    }
}

/** Preserve scalar strings and exact numeric metadata, including fractions that round to integers. */
export function parseExact(text: string): unknown {
    // JSON.parse alone silently accepts duplicate object keys (including escaped spellings).
    const tokens = text.match(
        /"(?:[^"\\]|\\.)*"|[{}\[\]:,]|-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?|true|false|null/g) ?? [];
    let index = 0;
    function visit(): void {
        const token = tokens[index++];
        if (token === "{") {
            const keys = new Set<string>();
            while (tokens[index] !== "}") {
                const key = JSON.parse(tokens[index++]);
                if (keys.has(key)) throw new Error("Duplicate JSON key");
                keys.add(key);
                if (tokens[index++] !== ":") throw new Error("Invalid JSON object");
                visit();
                if (tokens[index] !== ",") break;
                index++;
            }
            if (tokens[index++] !== "}") throw new Error("Invalid JSON object");
        } else if (token === "[") {
            while (tokens[index] !== "]") {
                visit();
                if (tokens[index] !== ",") break;
                index++;
            }
            if (tokens[index++] !== "]") throw new Error("Invalid JSON array");
        } else if (token === undefined) throw new Error("Invalid JSON value");
    }
    visit();
    return JSON.parse(text, (_key: string, value: unknown, context?: { source: string }) => {
        if (typeof value !== "number") return value;
        if (!context?.source) throw new Error("Exact JSON source support is required");
        return /^-?(0|[1-9][0-9]*)$/.test(context.source) && Number.isSafeInteger(value)
            ? value : new ExactJsonNumber(context.source);
    });
}

export function supportsCrud(runtime: RuntimeId, info: unknown): boolean {
    if (runtime !== "php" || !negotiate(runtime, info)) return false;
    const capabilities = (info as { capabilities: string[] }).capabilities;
    return ["crud.targets", "crud.metadata", "crud.invoke"].every(item => capabilities.includes(item));
}

export function object(value: unknown): value is Record<string, unknown> {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

const TYPES = new Set(["STRING", "TEXT", "INTEGER"]);
const targetName = /^[A-Za-z][A-Za-z0-9_-]*(\.[A-Za-z][A-Za-z0-9_-]*)+$(?![\s\S])/;
const label = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 128;
const unique = (values: unknown[]) => new Set(values).size === values.length;
const only = (value: object, names: string[]) => Object.keys(value).every(name => names.includes(name));

export interface Target { target: string; label: string; }
export function targets(value: unknown): Target[] {
    if (!object(value) || value.apiVersion !== "arp.targets/v1" || value.demoProtocol !== "arp-demo-php-crud/2"
        || !only(value, ["apiVersion", "demoProtocol", "targets"]) || !Array.isArray(value.targets)
        || !value.targets.every(item => object(item) && only(item, ["target", "label"])
            && label(item.target) && targetName.test(item.target) && label(item.label))
        || !unique(value.targets.map(item => item.target))) throw new Error("Invalid target catalogue");
    return value.targets as Target[];
}

export function metadata(value: unknown): Metadata {
    if (!object(value) || value.apiVersion !== "arp.metadata/v1" || value.demoProtocol !== "arp-demo-php-crud/2"
        || !label(value.target) || !targetName.test(value.target) || !label(value.label)
        || !only(value, ["apiVersion", "demoProtocol", "target", "label", "fields", "operations", "identity",
            "pagination", "update", "delete"])
        || !Array.isArray(value.fields) || !value.fields.length || value.fields.length > 128
        || !Array.isArray(value.operations) || !value.operations.length || !unique(value.operations)
        || !value.operations.every(op => OPERATIONS.includes(op)) || !object(value.pagination)) {
        throw new Error("Invalid CRUD metadata");
    }
    const operations = value.operations;
    if (operations.some(op => ["CREATE", "UPDATE", "DELETE"].includes(op)) && !operations.includes("GET")) {
        throw new Error("Writing requires authorized readback");
    }
    for (const field of value.fields) {
        if (!object(field) || !label(field.name) || !label(field.label) || typeof field.type !== "string"
            || !TYPES.has(field.type) || typeof field.nullable !== "boolean" || typeof field.key !== "boolean"
            || !object(field.constraints) || typeof field.requiredOnCreate !== "boolean"
            || !only(field, ["name", "label", "type", "nullable", "key", "constraints",
                "requiredOnCreate", "operations"])
            || !Array.isArray(field.operations) || !field.operations.length || !unique(field.operations)
            || !field.operations.every(op => op !== "DELETE" && operations.includes(op))
            || (field.key && field.operations.includes("UPDATE"))
            || (field.requiredOnCreate && !field.operations.includes("CREATE"))) throw new Error("Invalid field");
        const c = field.constraints;
        if (field.type === "INTEGER") {
            if (!only(c, ["minimum", "maximum", "multipleOf"])
                || !Object.values(c).every(n => typeof n === "string" && /^-?(0|[1-9][0-9]*)$(?![\s\S])/.test(n))
                || (c.multipleOf !== undefined && BigInt(c.multipleOf as string) <= 0n)) {
                throw new Error("Invalid integer constraints");
            }
        } else if (!only(c, ["minimumLength", "maximumLength", "pattern"])
            || [c.minimumLength, c.maximumLength].some(n => n !== undefined
                && (!Number.isSafeInteger(n) || (n as number) < 0 || (n as number) > 2147483647))
            || (c.pattern !== undefined && typeof c.pattern !== "string")) throw new Error("Invalid text constraints");
    }
    if (!unique(value.fields.map(field => field.name)) || !object(value.identity)) throw new Error("Invalid fields");
    const keys = value.fields.filter(field => field.key).map(field => field.name);
    if (value.identity.kind === "components") {
        const ids = value.identity.fields;
        if (!only(value.identity, ["kind", "fields"]) || !Array.isArray(ids) || !ids.length || !unique(ids)
            || keys.length !== ids.length || !keys.every(key => ids.includes(key))
            || value.fields.some(field => field.key && ["LIST", "GET"].some(op => operations.includes(op)
                && !field.operations.includes(op)))) throw new Error("Invalid identity");
    } else if (value.identity.kind !== "reference" || keys.length || !only(value.identity, ["kind"])) {
        throw new Error("Invalid identity");
    }
    const page = value.pagination;
    if (!only(page, ["defaultLimit", "maxLimit", "maxPage"])
        || ![page.defaultLimit, page.maxLimit, page.maxPage].every(n => Number.isSafeInteger(n))
        || (page.defaultLimit as number) < 1 || (page.maxLimit as number) < (page.defaultLimit as number)
        || (page.maxLimit as number) > 100 || page.maxPage !== 100) throw new Error("Invalid pagination");
    if (!object(value.update) || value.update.onConflict !== "reload" || value.update.baseline !== "changed fields"
        || !object(value.delete) || value.delete.privateEvidence !== false
        || value.delete.confirmation !== "complete displayed values") throw new Error("Unsupported preconditions");
    return value as unknown as Metadata;
}

export function record(value: unknown, fields: Field[], identity?: Metadata["identity"]): RecordValue {
    if (!object(value) || !object(value.key) || !object(value.values)
        || Object.keys(value.values).length !== fields.length) throw new Error("Invalid record");
    const values = value.values;
    if (identity?.kind === "components") {
        const components = value.key.components;
        if (!only(value.key, ["components"]) || !Array.isArray(components)
            || components.length !== identity.fields.length || components.some((part, index) => {
                const field = fields.find(field => field.name === identity.fields[index]);
                return !object(part) || !field || !only(part, ["field", "type", "value"])
                    || part.field !== field.name || part.type !== field.type || typeof part.value !== "string"
                    || part.value !== values[field.name];
            })) throw new Error("Invalid record identity");
    } else if (identity?.kind === "reference" && (typeof value.key.reference !== "string" || !value.key.reference)) {
        throw new Error("Invalid record reference");
    }
    for (const field of fields) {
        const scalar = values[field.name];
        if (!(scalar === null && field.nullable)
            && typeof scalar !== (field.type === "BOOLEAN" ? "boolean" : "string")) {
            throw new Error("Invalid scalar kind");
        }
    }
    return value as unknown as RecordValue;
}

export function changes(fields: Field[], original: Values, draft: Values): Values {
    return Object.fromEntries(fields.filter(field => !field.key && field.operations.includes("UPDATE")
        && Object.hasOwn(draft, field.name) && draft[field.name] !== original[field.name])
        .map(field => [field.name, draft[field.name]]));
}
