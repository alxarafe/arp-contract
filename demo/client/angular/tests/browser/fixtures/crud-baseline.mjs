// Test-only boundary fixtures for the existing demo HTTP adapter, not a proposed ARP protocol.
export const integer = "18446744073709551615";
export const decimal = "12345678901234567890.123400000000000001";
export const largeInteger = "12345678901234567890123400000000000001";
export const fields = [
    { name: "serial", type: "INTEGER", label: "Serial", nullable: false, key: true,
        constraints: {},
        requiredOnCreate: true,
        operations: ["LIST", "GET", "CREATE"] },
    { name: "caption", type: "STRING", label: "Caption", nullable: false, key: false,
        constraints: {},
        requiredOnCreate: false,
        operations: ["LIST", "GET", "CREATE", "UPDATE"] },
    { name: "amount", type: "INTEGER", label: "Amount", nullable: true, key: false,
        constraints: {},
        requiredOnCreate: false,
        operations: ["LIST", "GET", "CREATE", "UPDATE"] },
    { name: "note", type: "STRING", label: "Note", nullable: true, key: false,
        constraints: {},
        requiredOnCreate: false,
        operations: ["LIST", "GET", "CREATE", "UPDATE"] },
    { name: "enabled", type: "TEXT", label: "Enabled", nullable: false, key: false,
        constraints: {},
        requiredOnCreate: false,
        operations: ["LIST", "GET", "CREATE", "UPDATE"] },
];
export const record = {
    key: { components: [{ field: "serial", type: "INTEGER", value: integer }] },
    values: { serial: integer, caption: "Original Á", amount: largeInteger, note: null, enabled: "Enabled" },
};
export const metadata = {
    apiVersion: "arp.metadata/v1", demoProtocol: "arp-demo-php-crud/2", target: "baseline.resource", label: "Resource",
    identity: { kind: "components", fields: ["serial"] },
    fields, operations: ["LIST", "GET", "CREATE", "UPDATE", "DELETE"],
    pagination: { defaultLimit: 1, maxLimit: 2, maxPage: 100 },
    update: { baseline: "changed fields", onConflict: "reload" },
    delete: { privateEvidence: false, confirmation: "complete displayed values" },
};
export const info = {
    runtime: "php", demoProtocol: "arp-demo-php/1", capabilities: ["crud.targets", "crud.metadata", "crud.invoke"],
};

// Return fixed responses and observe requests; this fixture does not simulate persistence or validation.
export async function mockCrud(page, options = {}) {
    const calls = [];
    await page.route("**/baseline/demo/**", async route => {
        const request = route.request();
        const body = request.postData() ? request.postDataJSON() : undefined;
        const kind = body?.operation ?? new URL(request.url()).pathname.split("/").at(-1);
        const call = { kind, body, url: request.url(), headers: request.headers() };
        calls.push(call);
        let reply = await options.respond?.(call, route);
        if (reply === null) return; // An explicit abort/fulfill was performed by the test.
        reply ??= kind === "info" ? (options.info ?? info)
            : kind === "targets" ? { apiVersion: "arp.targets/v1", demoProtocol: "arp-demo-php-crud/2",
                targets: [{ target: metadata.target, label: metadata.label }] }
            : kind === "metadata" ? (options.metadata ?? metadata)
            : kind === "LIST" ? { status: "success", output: { records: [record], page: { next: null } } }
            : kind === "GET" ? { status: "success", output: { found: true, record } }
            : kind === "DELETE" ? { status: "success", output: { deleted: true } }
            : kind === "CREATE" ? { status: "success", output: { created: true, key: record.key } }
            : { status: "success", output: { changed: true } };
        await route.fulfill({ json: reply });
    });
    const origin = process.env.ARP_DEMO_CLIENT_ORIGIN ?? "http://127.0.0.1:4173";
    return {
        calls,
        url: `${origin}/baseline`,
        async enter() {
            await page.goto("/");
            await page.getByTestId("runtime").selectOption("php");
            await page.getByTestId("instance-url").fill(`${origin}/baseline`);
            await page.locator('[data-capability="crud"]').click();
            await page.getByTestId("crud-token").fill("synthetic-baseline-token");
            await page.getByTestId("crud-connect").click();
            if (!options.pauseSelection && !(options.info && !options.info.capabilities.includes("crud.targets"))) {
                await page.getByTestId("crud-target-select").selectOption(metadata.target);
            }
        },
    };
}

export function gate() {
    let release;
    const promise = new Promise(resolve => { release = resolve; });
    return { promise, release };
}