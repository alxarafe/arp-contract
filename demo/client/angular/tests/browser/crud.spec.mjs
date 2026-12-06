import { test, expect } from "@playwright/test";

const host = process.env.ARP_CRUD_HOST;
const token = process.env.ARP_CRUD_TOKEN;
const origin = process.env.ARP_DEMO_CLIENT_ORIGIN ?? "http://127.0.0.1:4173";
test.skip(!host || !token, "Requires the isolated PHP/MariaDB demo");
// Never trace a credential or record password input in screenshots/attachments.
test.use({ trace: "off", screenshot: "off", video: "off" });

const key = id => ({ components: [{ field: "id", type: "INTEGER", value: String(id) }] });
async function invoke(request, operation, inputs, target = "demo.items") {
    const response = await request.post(`${host}/demo/crud/invoke`, {
        headers: { Authorization: `Bearer ${token}`, Origin: origin },
        data: { target, operation, inputs },
    });
    return { status: response.status(), body: await response.json() };
}
async function enter(page, credential = token) {
    await page.goto("/");
    await page.getByTestId("runtime").selectOption("php");
    await page.getByTestId("instance-url").fill(host);
    await page.locator('[data-capability="crud"]').click();
    await page.getByTestId("crud-token").fill(credential);
    await page.getByTestId("crud-connect").click();
    if (credential === token) await page.getByTestId("crud-target-select").selectOption("demo.items");
}
const row = (page, id) => page.locator("aur-list-grid tbody tr").filter({
    has: page.getByRole("cell", { name: id, exact: true }),
});

for (const language of ["es", "en"]) {
    test(`real Angular HTTP MariaDB lifecycle and conflict handling (${language})`, async ({ page, request }, info) => {
        const initial = (await invoke(request, "LIST", { limit: 100 })).body.output.records;
        expect(initial).toHaveLength(30);
        const id = language === "es" ? "90001" : "90002";
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        try {
            await enter(page);
            await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
            await page.getByTestId("language").selectOption(language);
            expect(await page.getByTestId("crud-token").count()).toBe(0);
            for (const expected of [2, 3]) {
                await page.getByTestId("crud-next").click();
                await expect(page.getByTestId("crud-page")).toContainText(String(expected));
                await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
            }
            await expect(page.getByTestId("crud-next")).toBeDisabled();
            await page.getByTestId("crud-previous").click();
            await page.getByTestId("crud-previous").click();
            await row(page, "3").getByRole("button").first().click();
            await expect(page.locator('[data-detail="code"]')).toHaveText("CÓDIGO-03");
            await page.getByTestId("crud-cancel").click();
            await page.getByTestId("crud-create").click();
            await page.locator('[data-aur-field="id"] input').fill(id);
            await page.locator('[data-aur-field="code"] input').fill("WEB-Á");
            await page.locator('[data-aur-field="rating"] input').fill("11");
            await page.getByTestId("crud-save").click();
            await expect(page.locator('[data-aur-field="rating"]')).toContainText(/máximo|maximum/i);
            await page.locator('[data-aur-field="rating"] input').fill("5");
            for (const theme of ["default", "alternative", "cyberpunk", "vintage", "high-contrast"]) {
                await page.getByTestId("theme").selectOption(theme);
                await expect(page.locator("[data-active-theme]")).toHaveAttribute("data-active-theme", theme);
                await expect(page.locator('[data-aur-field="id"] input')).toHaveValue(id);
                await expect(page.locator('[data-aur-field="code"] input')).toHaveValue("WEB-Á");
                await page.screenshot({ path: `/artifacts/browser/crud-${info.project.name}-${language}-${theme}.png`,
                    fullPage: true });
            }
            await page.getByTestId("crud-save").click();
            await expect(page.getByTestId("crud-editor")).toHaveCount(0);
            expect((await invoke(request, "GET", { key: key(id) })).body.output.record.values)
                .toEqual({ id, code: "WEB-Á", rating: "5" });
            for (let index = 0; index < 3; index++) await page.getByTestId("crud-next").click();
            await row(page, id).getByRole("button").first().click();
            await page.getByTestId("crud-edit").click();
            await expect(page.locator('[data-aur-field="id"] input')).toHaveAttribute("readonly");
            await page.locator('[data-aur-field="rating"] input').fill("6");
            await page.getByTestId("crud-save").click();
            await expect(page.getByTestId("crud-editor")).toHaveCount(0);
            expect((await invoke(request, "GET", { key: key(id) })).body.output.record.values)
                .toEqual({ id, code: "WEB-Á", rating: "6" });
            await row(page, id).getByRole("button").first().click();
            await page.getByTestId("crud-edit").click();
            await page.locator('[data-aur-field="rating"] input').fill("7");
            expect((await invoke(request, "UPDATE", { key: key(id), changes: { rating: "8" },
                baseline: { rating: "6" } })).status).toBe(200);
            await page.getByTestId("crud-save").click();
            await expect(page.getByTestId("crud-result")).toContainText("CONCURRENT_CHANGE");
            await expect(page.getByTestId("crud-save")).toBeDisabled();
            await expect(page.locator('[data-aur-field="rating"] input')).toHaveValue("7");
            await expect(page.locator('[data-aur-field="code"] input')).toHaveValue("WEB-Á");
            await page.getByTestId("crud-reload").click();
            await expect(page.locator('[data-detail="rating"]')).toHaveText("8");
            await page.getByTestId("crud-cancel").click();
            await row(page, id).getByRole("button").first().click();
            await page.getByTestId("crud-delete").click();
            await expect(page.getByTestId("crud-confirm-delete")).toBeDisabled();
            await expect(page.locator('[data-detail="rating"]')).toHaveText("8");
            await invoke(request, "UPDATE", { key: key(id), changes: { rating: "9" }, baseline: { rating: "8" } });
            await page.getByTestId("crud-consent").check();
            await page.getByTestId("crud-confirm-delete").click();
            await expect(page.getByTestId("crud-result")).toContainText("DEMO_DELETE_CONCURRENT_CHANGE");
            await expect(page.getByTestId("crud-confirm-delete")).toBeDisabled();
            await page.getByTestId("crud-reload").click();
            await expect(page.locator('[data-detail="rating"]')).toHaveText("9");
            await page.getByTestId("crud-cancel").click();
            await row(page, id).getByRole("button").first().click();
            await page.getByTestId("crud-delete").click();
            await expect(page.getByTestId("crud-consent")).not.toBeChecked();
            await page.getByTestId("crud-consent").check();
            await page.getByTestId("crud-confirm-delete").click();
            await expect(page.getByTestId("crud-editor")).toHaveCount(0);
            expect((await invoke(request, "GET", { key: key(id) })).body.output.found).toBe(false);
            expect((await invoke(request, "LIST", { limit: 100 })).body.output.records).toEqual(initial);
            const storage = await page.evaluate(() => [JSON.stringify(localStorage), JSON.stringify(sessionStorage)]);
            expect(storage.some(value => value.includes(token))).toBe(false);
            await page.reload();
            await page.locator('[data-capability="crud"]').click();
            await expect(page.getByTestId("crud-token")).toHaveValue("");
            expect(errors).toEqual([]);
        } finally {
            // Delete only this test's own temporary record; never touch a CSV row.
            const found = (await invoke(request, "GET", { key: key(id) })).body.output;
            if (found?.found) await invoke(request, "DELETE", { key: key(id), confirmedValues: found.record.values });
        }
    });
}

test("wrong token, unsupported runtime and disconnect never leave usable credentials", async ({ page }) => {
    await enter(page, "invalid");
    await expect(page.getByTestId("crud-result")).toContainText("DEMO_UNAUTHORIZED");
    await expect(page.getByTestId("crud-token")).toHaveValue("");
    await page.getByTestId("crud-token").fill(token);
    await page.getByTestId("crud-connect").click();
    if (await page.getByTestId("runtime").inputValue() === "php") {
        await page.getByTestId("crud-target-select").selectOption("demo.items");
    }
    await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
    await page.getByTestId("runtime").selectOption("java");
    await expect(page.getByTestId("crud-token")).toHaveValue("");
    await page.getByTestId("instance-url").fill(host);
    await page.getByTestId("crud-token").fill(token);
    const credentials = [];
    page.on("request", request => {
        if (request.headers().authorization) credentials.push(request.url());
    });
    await page.getByTestId("crud-connect").click();
    if (await page.getByTestId("runtime").inputValue() === "php") {
        await page.getByTestId("crud-target-select").selectOption("demo.items");
    }
    await expect(page.getByTestId("crud-issue")).toContainText("compatible");
    expect(credentials).toEqual([]);
});

test("disconnect, URL changes and a real HTTP authorization rejection clear the session", async ({ page }) => {
    await enter(page);
    await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
    await page.getByTestId("crud-disconnect").click();
    await expect(page.getByTestId("crud-token")).toHaveValue("");
    await page.getByTestId("crud-token").fill(token);
    await page.getByTestId("crud-connect").click();
    if (await page.getByTestId("runtime").inputValue() === "php") {
        await page.getByTestId("crud-target-select").selectOption("demo.items");
    }
    await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
    await page.getByTestId("instance-url").fill(host + "/");
    await expect(page.getByTestId("crud-token")).toHaveValue("");
    await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(0);
    await page.getByTestId("crud-token").fill(token);
    await page.getByTestId("crud-connect").click();
    if (await page.getByTestId("runtime").inputValue() === "php") {
        await page.getByTestId("crud-target-select").selectOption("demo.items");
    }
    await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
    // The real server rejects this request. No synthetic response substitutes for authorization.
    await page.route("**/demo/crud/invoke", route => route.continue({
        headers: { ...route.request().headers(), authorization: "Bearer revoked" },
    }));
    await page.getByTestId("crud-refresh").click();
    await expect(page.getByTestId("crud-result")).toContainText("DEMO_UNAUTHORIZED");
    await expect(page.getByTestId("crud-token")).toHaveValue("");
    await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(0);
});


test("real committed CREATE with lost response retains draft, blocks replay and permits explicit readback",
    async ({ page, request }, info) => {
        const id = info.project.name === "desktop" ? "90011" : "90012";
        const writes = [];
        try {
            await enter(page);
            await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
            await page.getByTestId("crud-create").click();
            await page.locator('[data-aur-field="id"] input').fill(id);
            await page.locator('[data-aur-field="code"] input').fill("LOST-Á");
            await page.locator('[data-aur-field="rating"] input').fill("4");
            await page.route("**/demo/crud/invoke", async route => {
                const body = route.request().postDataJSON();
                if (body.operation !== "CREATE") { await route.continue(); return; }
                writes.push(body);
                const response = await route.fetch(); // The real PHP/MariaDB write happens exactly once.
                expect(response.status()).toBe(200);
                expect((await response.json()).status).toBe("success");
                await route.abort("failed"); // Deliberately lose only the response delivered to the browser.
            });
            await page.getByTestId("crud-save").click();
            await expect(page.getByTestId("crud-issue")).toBeVisible();
            await expect(page.getByTestId("crud-save")).toBeDisabled();
            await expect(page.locator('[data-aur-field="id"] input')).toHaveValue(id);
            await expect(page.locator('[data-aur-field="code"] input')).toHaveValue("LOST-Á");
            await expect(page.locator('[data-aur-field="rating"] input')).toHaveValue("4");
            await page.getByTestId("crud-save").dispatchEvent("click");
            expect(writes).toHaveLength(1);
            const found = await invoke(request, "GET", { key: key(id) });
            expect(found.status).toBe(200);
            expect(found.body.output.record.values).toEqual({ id, code: "LOST-Á", rating: "4" });
            // Inspection is explicit; the client never silently replays an uncertain CREATE.
            await page.getByTestId("crud-cancel").click();
            await page.getByTestId("crud-refresh").click();
            for (let index = 0; index < 3; index++) await page.getByTestId("crud-next").click();
            await row(page, id).getByRole("button").first().click();
            await expect(page.locator('[data-detail="code"]')).toHaveText("LOST-Á");
            expect(writes).toHaveLength(1);
        } finally {
            const found = (await invoke(request, "GET", { key: key(id) })).body.output;
            if (found?.found) await invoke(request, "DELETE", { key: key(id), confirmedValues: found.record.values });
        }
    });
for (const theme of ["default", "alternative", "cyberpunk", "vintage", "high-contrast"]) {
    test(`real complete CRUD using AUR in ${theme}`, async ({ page, request }, info) => {
        const id = info.project.name === "desktop" ? "90101" : "90102";
        const calls = [];
        page.on("request", request => {
            if (request.url().endsWith("/demo/crud/invoke")) calls.push(request.postDataJSON());
        });
        try {
            await enter(page);
            await page.getByTestId("theme").selectOption(theme);
            await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
            await page.getByTestId("crud-create").click();
            await expect(page.locator("aur-form")).toHaveCount(1);
            await page.locator('[data-aur-field="id"] input').fill(id);
            await page.locator('[data-aur-field="code"] input').fill("AUR-Á");
            await page.locator('[data-aur-field="rating"] input').fill("3");
            await page.getByTestId("crud-save").click();
            await expect(page.getByTestId("crud-editor")).toHaveCount(0);
            expect(calls.slice(-3).map(call => call.operation)).toEqual(["CREATE", "GET", "LIST"]);
            for (let index = 0; index < 3; index++) await page.getByTestId("crud-next").click();
            await row(page, id).getByRole("button").first().click();
            await page.getByTestId("crud-edit").click();
            await page.locator('[data-aur-field="rating"] input').fill("4");
            await page.getByTestId("crud-save").click();
            await expect(page.getByTestId("crud-editor")).toHaveCount(0);
            expect(calls.slice(-3).map(call => call.operation)).toEqual(["UPDATE", "GET", "LIST"]);
            expect(calls.find(call => call.operation === "UPDATE").inputs)
                .toEqual({ key: key(id), changes: { rating: "4" }, baseline: { rating: "3" } });
            await row(page, id).getByRole("button").first().click();
            await page.getByTestId("crud-delete").click();
            await expect(page.locator('[data-detail="rating"]')).toHaveText("4");
            await page.getByTestId("crud-consent").check();
            await page.getByTestId("crud-confirm-delete").click();
            await expect(page.getByTestId("crud-editor")).toHaveCount(0);
            expect((await invoke(request, "GET", { key: key(id) })).body.output.found).toBe(false);
        } finally {
            const found = (await invoke(request, "GET", { key: key(id) })).body.output;
            if (found?.found) await invoke(request, "DELETE", { key: key(id), confirmedValues: found.record.values });
        }
    });
}

test("generated customers CRUD enforces maximumLength 100 through AUR and PHP", async ({ page, request }, info) => {
    const target = "demo.customers";
    const customer = (operation, inputs) => invoke(request, operation, inputs, target);
    const initial = (await customer("LIST", { limit: 100 })).body.output.records;
    expect(initial.map(record => record.values)).toEqual([
        { id: "1", name: "Ada" }, { id: "2", name: "José" }, { id: "3", name: "Lin" },
    ]);
    const id = info.project.name === "desktop" ? "90201" : "90202";
    const calls = [];
    page.on("request", request => {
        if (request.url().endsWith("/demo/crud/invoke")) calls.push(request.postDataJSON());
    });
    try {
        await enter(page);
        await page.getByTestId("crud-target-select").selectOption(target);
        await expect(page.getByTestId("crud-target")).toHaveText(target);
        await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(3);
        await expect(page.locator("aur-list-grid")).toContainText("José");
        await expect(page.locator("aur-list-grid")).not.toContainText("CÓDIGO-03");
        await row(page, "1").getByRole("button").first().click();
        await expect(page.locator('[data-detail="name"]')).toHaveText("Ada");
        await expect(page.locator('[data-detail="code"]')).toHaveCount(0);
        await page.getByTestId("crud-cancel").click();
        await page.getByTestId("crud-create").click();
        await expect(page.locator("aur-form")).toHaveCount(1);
        await expect(page.locator("[data-aur-field]")).toHaveCount(2);
        await page.locator('[data-aur-field="id"] input').fill(id);
        await page.locator('[data-aur-field="name"] input').fill("Á".repeat(101));
        const before = calls.length;
        await page.getByTestId("crud-save").click();
        await expect(page.locator('[data-aur-field="name"]')).toContainText(/longitud máxima|maximum length/i);
        expect(calls).toHaveLength(before);
        expect((await customer("CREATE", { values: { id, name: "Á".repeat(101) } })).status).toBe(422);
        expect((await customer("GET", { key: key(id) })).body.output.found).toBe(false);
        await page.locator('[data-aur-field="name"] input').fill("Á".repeat(100));
        await page.getByTestId("crud-save").click();
        await expect(page.getByTestId("crud-editor")).toHaveCount(0);
        expect((await customer("GET", { key: key(id) })).body.output.record.values)
            .toEqual({ id, name: "Á".repeat(100) });
        await row(page, id).getByRole("button").first().click();
        await page.getByTestId("crud-edit").click();
        await expect(page.locator('[data-aur-field="id"] input')).toHaveAttribute("readonly");
        await page.locator('[data-aur-field="name"] input').fill("X".repeat(101));
        const beforeUpdate = calls.length;
        await page.getByTestId("crud-save").click();
        await expect(page.locator('[data-aur-field="name"]')).toContainText(/longitud máxima|maximum length/i);
        expect(calls).toHaveLength(beforeUpdate);
        expect((await customer("UPDATE", { key: key(id), changes: { name: "X".repeat(101) },
            baseline: { name: "Á".repeat(100) } })).status).toBe(422);
        await page.locator('[data-aur-field="name"] input').fill("Updated José");
        await page.getByTestId("crud-save").click();
        await expect(page.getByTestId("crud-editor")).toHaveCount(0);
        const update = calls.find(call => call.target === target && call.operation === "UPDATE");
        expect(update.inputs).toEqual({ key: key(id), changes: { name: "Updated José" },
            baseline: { name: "Á".repeat(100) } });
        await row(page, id).getByRole("button").first().click();
        await expect(page.locator('[data-detail="name"]')).toHaveText("Updated José");
        await page.getByTestId("crud-delete").click();
        await expect(page.getByTestId("crud-confirm-delete")).toBeDisabled();
        await page.getByTestId("crud-consent").check();
        await page.getByTestId("crud-confirm-delete").click();
        await expect(page.getByTestId("crud-editor")).toHaveCount(0);
        expect((await customer("GET", { key: key(id) })).body.output.found).toBe(false);
        expect(new Set(calls.filter(call => call.target === target).map(call => call.operation)))
            .toEqual(new Set(["LIST", "GET", "CREATE", "UPDATE", "DELETE"]));
        expect((await customer("LIST", { limit: 100 })).body.output.records).toEqual(initial);
    } finally {
        const found = (await customer("GET", { key: key(id) })).body.output;
        if (found?.found) await customer("DELETE", { key: key(id), confirmedValues: found.record.values });
    }
});

test("switching targets clears rows, drafts and metadata in both directions", async ({ page }) => {
    await enter(page);
    await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(10);
    await page.getByTestId("crud-next").click();
    await page.getByTestId("crud-create").click();
    await page.locator('[data-aur-field="id"] input').fill("90301");
    await page.locator('[data-aur-field="code"] input').fill("ITEM-DRAFT");
    const writes = [];
    page.on("request", request => {
        if (request.url().endsWith("/demo/crud/invoke")) {
            const call = request.postDataJSON();
            if (["CREATE", "UPDATE", "DELETE"].includes(call.operation)) writes.push(call);
        }
    });
    for (const target of ["demo.customers", "demo.items", "demo.customers"]) {
        let release;
        const gate = new Promise(resolve => { release = resolve; });
        let arrived;
        const waiting = new Promise(resolve => { arrived = resolve; });
        const pattern = `**/demo/crud/metadata?target=${target}`;
        await page.route(pattern, async route => {
            arrived();
            await gate;
            await route.continue();
        });
        await page.getByTestId("crud-target-select").selectOption(target);
        await waiting;
        try {
            await expect(page.getByTestId("crud-editor")).toHaveCount(0);
            await expect(page.locator("aur-list-grid")).toHaveCount(0);
            await expect(page.getByTestId("crud-target")).toHaveCount(0);
        } finally {
            release();
        }
        await expect(page.getByTestId("crud-target")).toHaveText(target);
        await expect(page.locator("aur-list-grid tbody tr")).toHaveCount(target === "demo.items" ? 10 : 3);
        await expect(page.getByTestId("crud-page")).toContainText("1");
        await row(page, "1").getByRole("button").first().click();
        if (target === "demo.customers") {
            await expect(page.locator('[data-detail="name"]')).toHaveText("Ada");
            await expect(page.locator('[data-detail="code"]')).toHaveCount(0);
        } else {
            await expect(page.locator('[data-detail="code"]')).toBeVisible();
            await expect(page.locator('[data-detail="name"]')).toHaveCount(0);
        }
        await page.getByTestId("crud-cancel").click();
        await page.getByTestId("crud-create").click();
        await expect(page.locator('[data-aur-field="id"] input')).toHaveValue("");
        const field = target === "demo.items" ? "code" : "name";
        const absent = target === "demo.items" ? "name" : "code";
        await expect(page.locator(`[data-aur-field="${absent}"]`)).toHaveCount(0);
        await expect(page.locator(`[data-aur-field="${field}"] input`)).toHaveValue("");
        await page.locator(`[data-aur-field="${field}"] input`).fill("DISCARDED-DRAFT");
        await page.unroute(pattern);
    }
    expect(writes).toEqual([]);
});