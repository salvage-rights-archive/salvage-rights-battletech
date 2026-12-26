import { DEV, expect, expectPage, tabTo, test } from "./fixtures";

test.describe("the frame around every page", () => {
  test("the app's own address opens the front page, whose title follows the heading", async ({ page }) => {
    await page.goto(`${DEV}/battletech/`);
    await expect(page).toHaveURL(/\/salvage-rights\/battletech\/home$/);
    await expect(page).toHaveTitle("BattleTech · Salvage Rights");
  });

  test("the header leads out to Salvage Rights, which is another app on the site", async ({ page }) => {
    for (const name of ["Salvage Rights, back to all games", "All games"]) {
      await page.goto(`${DEV}/battletech/about`);
      await page.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(/\/salvage-rights\/$/);
      await expect(page.getByRole("link", { name: "Open BattleTech" })).toBeVisible();
    }
  });

  test("the front page has the games and the areas, and fits 320 px with 44 px links", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(`${DEV}/battletech/home`);
    await expect(page.getByRole("heading", { level: 1, name: "BattleTech" })).toBeVisible();
    const games = page.getByRole("list", { name: "Games" }).getByRole("link");
    await expect(games).toHaveCount(6);
    for (const [name, id] of [["Classic BattleTech", "classic"], ["AeroTech", "aerotech"], ["Gothic", "gothic"], ["Succession Wars", "succession-wars"]] as const) {
      await expect(games.filter({ hasText: name })).toHaveAttribute("href", new RegExp(`/battletech/${id}/home$`));
    }
    await expect(page.getByText("Coming next: Nova Combat")).toBeVisible();
    await expect(page.getByRole("link", { name: /Nova Combat/ })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "MechWarrior", exact: true })).toHaveAttribute("href", /\/battletech\/mechwarrior-rpg\/home$/);
    await expect(page.getByRole("link", { name: "Campaigns", exact: true })).toHaveAttribute("href", /\/battletech\/campaign-play\//);
    const widths = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    expect(widths.scroll).toBe(widths.client);
    for (const link of await page.getByRole("main").getByRole("link").all()) {
      const box = await link.boundingBox();
      if (box) expect(box.height, (await link.textContent()) ?? "").toBeGreaterThanOrEqual(44);
    }
  });

  test("the BattleTech bar leads to each area and marks the one that is open", async ({ page }) => {
    await page.goto(`${DEV}/battletech/home`);
    const bar = page.getByRole("navigation", { name: "BattleTech" });
    for (const [name, path] of [["Workshop", "workshop"], ["Role-playing", "role-playing"], ["Fan TROs", "fan-tros/home"], ["Rules", "rules"], ["Games", "home"]] as const) {
      await bar.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/battletech/${path}$`));
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(bar.locator("[aria-current]")).toHaveText(name);
    }
  });

  test("a game hidden in Settings leaves the front page, survives a reload and comes back", async ({ page }) => {
    const aerotech = page.getByRole("list", { name: "Games" }).getByRole("link").filter({ hasText: "AeroTech" });
    await page.goto(`${DEV}/battletech/settings`);
    await page.getByRole("checkbox", { name: "AeroTech" }).uncheck();
    // Reload at once: a change just made must not be lost.
    await page.reload();
    await expectPage(page.getByRole("checkbox", { name: "AeroTech" })).not.toBeChecked();
    await page.goto(`${DEV}/battletech/home`);
    await expect(page.getByRole("list", { name: "Games" }).getByRole("link")).toHaveCount(5);
    await expect(aerotech).toHaveCount(0);
    await page.goto(`${DEV}/battletech/settings`);
    await page.getByRole("checkbox", { name: "AeroTech" }).check();
    await page.goto(`${DEV}/battletech/home`);
    await expect(aerotech).toHaveCount(1);
  });

  test("a deep link keeps its query and hash", async ({ page }) => {
    await page.goto(`${DEV}/battletech/about?x=1#credits`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("About BattleTech at Salvage Rights");
    expect(new URL(page.url()).search).toBe("?x=1");
    expect(new URL(page.url()).hash).toBe("#credits");
  });

  test("an unknown path shows Nothing here", async ({ page }) => {
    await page.goto(`${DEV}/battletech/nope`);
    await expectPage(page.getByRole("heading", { name: "Nothing here" })).toBeVisible();
    expect(new URL(page.url()).pathname).toBe("/salvage-rights/battletech/nope");
  });

  test("no page scrolls sideways at 320 px wide", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    for (const path of ["/home", "/about", "/about/images", "/about/rights", "/about/host-a-table", "/settings", "/settings/stored"]) {
      await page.goto(`${DEV}/battletech${path}`);
      await expectPage(page.getByRole("heading", { level: 1 })).toBeVisible();
      const widths = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(widths.scroll, `scroll width on ${path}`).toBe(widths.client);
    }
  });

  test("Tab reaches every link of the front page in order and each shows a focus outline", async ({ page, browserName }) => {
    await page.goto(`${DEV}/battletech/home`);
    await expect(page.getByRole("list", { name: "Games" }).getByRole("link")).toHaveCount(6);
    // The strip that offers the app is a stop of its own, between the header and the page.
    const strip = page.getByRole("button", { name: "Add BattleTech" });
    await expect(strip).toBeVisible();
    // Every link in the page's own content, in document order.
    const contentLinks = page.getByRole("main").locator("a[href]");
    const expected = ["Skip to content", "Salvage Rights, back to all games", "About", "Settings"].map((name) => ({
      name,
      link: page.getByRole("link", { name, exact: true }),
      token: "--sr-header-focus",
    }));
    expected.push({ name: "Add BattleTech", link: strip, token: "--sr-focus" });
    const contentCount = await contentLinks.count();
    expect(contentCount).toBeGreaterThan(2);
    for (let i = 0; i < contentCount; i += 1) {
      // The game's own menu is on the dark band under the strip.
      const inMenu = await contentLinks.nth(i).evaluate((element) => element.closest(".bt-areas") !== null);
      expected.push({ name: `content link ${String(i + 1)}`, link: contentLinks.nth(i), token: inMenu ? "--sr-header-focus" : "--sr-focus" });
    }
    for (const { name, link, token } of expected) {
      await tabTo(page, browserName, link);
      await expect(link).toBeFocused();
      const ring = await page.locator(":focus").evaluate(
        (element, ringToken) => {
          const probe = document.createElement("span");
          probe.style.color = `var(${ringToken})`;
          document.body.append(probe);
          const expectedColor = getComputedStyle(probe).color;
          probe.remove();
          const style = getComputedStyle(element);
          // A link that is a whole tile draws its ring as an overlay inside the clipped edge instead of an outline.
          const after = getComputedStyle(element, "::after");
          const overlay = element.getAttribute("data-testid") === "family-tile";
          return {
            expectedColor,
            overlay,
            color: overlay ? after.borderTopColor : style.outlineColor,
            visible: overlay
              ? after.content !== "none" && parseFloat(after.borderTopWidth) > 0
              : style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0,
          };
        },
        token,
      );
      expect(ring.visible, `focus ring on ${name}`).toBe(true);
      expect(ring.color, `focus ring colour on ${name}`).toBe(ring.expectedColor);
    }
  });
});
