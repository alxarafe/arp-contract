import "@angular/compiler";
import { test } from "node:test";
import assert from "node:assert/strict";
import { applyDocumentFieldIntent } from "@alxarafe/aur";
import { editor, values, document, grid, path } from "../../out-unit/remote/crud-aur.js";

const fields = [
    { name: "token", label: "Token", type: "INTEGER", key: true, nullable: false,
        requiredOnCreate: false, constraints: {}, operations: ["LIST", "GET"] },
    { name: "title", label: "Title", type: "STRING", key: false, nullable: true,
        requiredOnCreate: true, constraints: { minimumLength: 2 }, operations: ["GET", "CREATE", "UPDATE"] },
    { name: "quantity", label: "Quantity", type: "INTEGER", key: false, nullable: false,
        requiredOnCreate: false, constraints: { maximum: "10" }, operations: ["LIST", "GET", "UPDATE"] },
];
const meta = { target: "unrelated.resource", label: "Unrelated", fields,
    operations: ["LIST", "GET", "CREATE", "UPDATE"] };
const initial = { token: "18446744073709551615", title: null, quantity: "99" };

test("AUR adaptation preserves absent, null, field authority and generated identity", () => {
    const creating = editor(meta, true, {});
    assert.deepEqual(creating.fields.map(field => field.name), ["title"]);
    assert.deepEqual(values(creating.session.state.current), {});
    assert.equal(creating.session.submit(creating.plan()).kind, "blocked");
    applyDocumentFieldIntent(creating.session,
        { id: "title", path: path("title"), input: { kind: "value", value: null } });
    const result = creating.session.submit(creating.plan());
    assert.equal(result.kind, "ready");
    assert.deepEqual(values(result.submission.document), { title: null });
    const editing = editor(meta, false, initial);
    assert.equal(editing.session.state.current.properties.token.readOnly, true);
    assert.throws(() => applyDocumentFieldIntent(editing.session,
        { id: "token", path: path("token"), input: { kind: "value", value: "2" } }));
    assert.deepEqual(grid(meta, [{ key: { reference: "opaque" }, values: initial }], "Rows")
        .columns.map(column => column.field), ["token", "quantity"]);
});

test("unchanged historical values do not revalidate against today's input domain", () => {
    const editing = editor(meta, false, initial);
    applyDocumentFieldIntent(editing.session,
        { id: "title", path: path("title"), input: { kind: "value", value: "Revised" } });
    assert.equal(editing.session.submit(editing.plan()).kind, "ready");
    const changed = editor(meta, false, initial);
    applyDocumentFieldIntent(changed.session,
        { id: "quantity", path: path("quantity"), input: { kind: "raw", text: "100" } });
    assert.equal(changed.session.submit(changed.plan()).kind, "blocked");
    assert.equal(changed.session.state.current.properties.quantity.input.text, "100");
});

test("committed and uncertain sessions retain drafts and block replay until authorized recovery", () => {
    for (const kind of ["committed", "uncertain"]) {
        const editing = editor(meta, false, initial);
        applyDocumentFieldIntent(editing.session,
            { id: "title", path: path("title"), input: { kind: "value", value: "Draft" } });
        const { submission } = editing.session.submit(editing.plan());
        editing.session.resolve(submission, { kind });
        assert.equal(editing.session.locked, true);
        assert.equal(values(editing.session.state.current).title, "Draft");
        assert.throws(() => editing.session.submit(editing.plan()));
        editing.session.recover(submission,
            document(editing.fields, { ...initial, title: "Authorized" }, editing.writable), true);
        assert.equal(editing.session.locked, false);
        assert.equal(values(editing.session.state.current).title, "Authorized");
    }
});
