import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { TANK_BUNKER_AS_RULES, TANK_BUNKER_CLASSIC_RULES, TANK_BUNKER_TOPIC } from "../../data/tank-bunker";
import { BUNKER_CF } from "../../maps/bunker";
import { AS_BUNKER_ARMOR } from "../../rules/as-bunker";
import { SOLARIS7_RULES } from "./house-rules";
import RulePage from "./RulePage";

afterEach(cleanup);

describe("the tank bunker's page", () => {
  it("credits the forum's players, links the topic and gives the figures the app plays by", () => {
    render(<MemoryRouter initialEntries={["/rule?id=tank-bunker"]}><RulePage /></MemoryRouter>);
    expect(screen.getByRole("heading", { level: 1, name: "The tank bunker" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "From the BattleTech forums" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "The topic on the BattleTech forums" }).getAttribute("href")).toBe(TANK_BUNKER_TOPIC);
    expect(TANK_BUNKER_CLASSIC_RULES[1]?.text).toContain(`Construction Factor of ${String(BUNKER_CF.hasty)}, deliberate works one of ${String(BUNKER_CF.deliberate)}`);
    expect(TANK_BUNKER_AS_RULES[0]?.text).toContain(`by ${String(AS_BUNKER_ARMOR.hasty)} behind hasty works and by ${String(AS_BUNKER_ARMOR.deliberate)} behind`);
    expect(SOLARIS7_RULES.some((one) => one.id === "tank-bunker")).toBe(false);
  });
});
