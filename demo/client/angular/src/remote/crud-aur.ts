import { createDocumentState, DocumentSession } from "@alxarafe/aur";
import type {
    DocumentObject, FormDefinition, FormLayout, ObjectValidationPlan, ValidationFieldDefinition,
    DocumentBindingOptions, ListGridContext,
} from "@alxarafe/aur";
import type { Field, Metadata, RecordValue, Values } from "./crud-protocol";

export const path = (name: string) => [{ kind: "property" as const, name }];

/** A flat document preserves missing members, explicit null and exact scalar strings. */
export function document(fields: Field[], values: Values, writable: string[] = []): DocumentObject {
    return { kind: "object", properties: Object.fromEntries(fields.map(field => [field.name, {
        kind: "field", equality: { type: "exact" }, readOnly: !writable.includes(field.name),
        input: Object.hasOwn(values, field.name) ? { kind: "value", value: values[field.name] } : { kind: "absent" },
    }])) };
}

export function values(document: DocumentObject): Values {
    return Object.fromEntries(Object.entries(document.properties).flatMap(([name, node]) => {
        if (node.kind !== "field" || node.input.kind === "raw") throw new Error("Unparsed submission");
        return node.input.kind === "absent" ? [] : [[name, node.input.value]];
    }));
}

function validation(field: Field, required: boolean, constrained: boolean): ValidationFieldDefinition {
    const base = { required, nullable: constrained ? field.nullable : true };
    const c = constrained ? field.constraints : {};
    if (field.type === "INTEGER") return { ...base, type: "INTEGER", constraints: {
        ...(c.minimum !== undefined ? { minimum: { value: c.minimum as string } } : {}),
        ...(c.maximum !== undefined ? { maximum: { value: c.maximum as string } } : {}),
        ...(c.multipleOf !== undefined ? { multipleOf: c.multipleOf as string } : {}),
    } };
    return { ...base, type: field.type as "STRING" | "TEXT", constraints: {
        ...(c.minimumLength !== undefined ? { minimumLength: c.minimumLength as number } : {}),
        ...(c.maximumLength !== undefined ? { maximumLength: c.maximumLength as number } : {}),
        ...(c.pattern !== undefined ? { pattern: { dialect: "portable-ascii-v1", source: c.pattern as string } } : {}),
    } };
}

export function editor(meta: Metadata, creating: boolean, initial: Values) {
    const operation = creating ? "CREATE" : "UPDATE";
    const fields = meta.fields.filter(field => field.operations.includes(operation)
        || (!creating && field.operations.includes("GET")));
    const writable = fields.filter(field => field.operations.includes(operation)).map(field => field.name);
    const definition: FormDefinition = {
        id: meta.target, label: meta.label,
        fields: fields.map(field => ({ id: field.name, path: path(field.name),
            artifact: `field.${field.type}` as "field.INTEGER" | "field.STRING" | "field.TEXT" })),
    };
    const layout: FormLayout = { actions: [], tabs: [{ id: "record", label: meta.label, actions: [], sections: [{
        id: "record", label: meta.label, collapsible: false, initiallyCollapsed: false, actions: [],
        groups: [{ id: "record", label: meta.label, fields: fields.map(field => path(field.name)) }],
    }] }] };
    const session = new DocumentSession(createDocumentState(document(fields, initial, writable)));
    const plan = (): ObjectValidationPlan => ({ kind: "object", properties: Object.fromEntries(fields.map(field => {
        const node = session.state.current.properties[field.name]!;
        const original = session.state.original.properties[field.name]!;
        const changed = JSON.stringify(node) !== JSON.stringify(original);
        return [field.name, { kind: "field", definition: validation(field,
            creating && field.requiredOnCreate, writable.includes(field.name) && (creating || changed)) }];
    })) });
    const bindings = (): DocumentBindingOptions => ({ definition, plan: plan(), collections: {},
        fields: Object.fromEntries(fields.map(field => [field.name, { id: field.name, label: field.label }])) });
    return { session, definition, layout, fields, writable, plan, bindings };
}

export function grid(meta: Metadata, rows: RecordValue[], label: string): ListGridContext {
    return { id: meta.target, label, selectable: meta.operations.includes("GET"),
        columns: meta.fields.filter(field => field.operations.includes("LIST"))
            .map(field => ({ id: field.name, field: field.name, label: field.label })),
        rows: rows.map(row => ({ key: JSON.stringify(row.key), label: JSON.stringify(row.key), values: row.values })),
    };
}
