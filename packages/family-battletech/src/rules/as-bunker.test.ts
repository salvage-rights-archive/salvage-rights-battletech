import { describe, expect, it } from "vitest";
import { defaultDeck, isEmplacement } from "./aces-game";
import { AS_BUNKER_ARMOR, bunkerAt, bunkerCard, bunkerUnit, canBeAsBunker, digIn, mayDig, withBunkers } from "./as-bunker";
import { applyCrit, attackDamage } from "./as-play";
import { cardInPlay, endTurn, fitTable, newTable, resetTable, stageHit } from "./as-table";
import { isUnofficialUnit } from "./as-print";
import { formatSpecials, newAsUnit, parseSpecials } from "./as-unit";
import type { AsCard } from "./as-unit";

/** An invented tank: 3/3/2, of which the turret has 2/2/2 with LRMs. */
const tank = (patch: Partial<AsCard> = {}): AsCard => ({
  ...newAsUnit("x").card, type: "CV", size: 3, tmm: 1, move: [{ inches: 8, mode: "t" }], role: "Juggernaut", pv: 30, armor: 6, structure: 3,
  damage: { s: { value: 3 }, m: { value: 3 }, l: { value: 2 } }, specials: parseSpecials("AC1/1/0, CASE, ECM, IF1, IT3, REAR(1/1/0), TUR(2/2/2, IF1, LRM1/1/1)"), ...patch,
});

describe("the tank bunker's card", () => {
  it("is an emplacement with the turret's figures, the works' armor and no Move", () => {
    const card = bunkerCard(tank(), "hasty")!;
    expect(card).toMatchObject({ type: "BD", tmm: null, move: [], role: null, armor: 8, structure: 3, damage: { s: { value: 2 }, m: { value: 2 }, l: { value: 2 } } });
    expect(bunkerCard(tank(), "deliberate")?.armor).toBe(6 + AS_BUNKER_ARMOR.deliberate);
    expect(card.specials.map((one) => one.code)).toEqual(["CASE", "ECM", "IF", "LRM", "TUR", "IMMOBILE"]);
    expect(formatSpecials(card.specials)).not.toMatch(/REAR|IT3|AC1/);
    expect(isEmplacement(card)).toBe(true);
    expect(defaultDeck(card, ["Juggernaut"]).status).toBe("none");
  });

  it("is priced again: less than the moving tank, more behind better works", () => {
    const [hasty, deliberate] = [bunkerCard(tank(), "hasty")!.pv, bunkerCard(tank(), "deliberate")!.pv];
    expect(hasty).toBeGreaterThan(0);
    expect(hasty).toBeLessThan(30);
    expect(deliberate).toBeGreaterThan(hasty);
  });

  it("is for ground vehicles with a turret, up to Size 4", () => {
    expect(canBeAsBunker(tank())).toBe(true);
    expect(canBeAsBunker(tank({ type: "SV", move: [] }))).toBe(true);
    for (const wrong of [tank({ type: "BM" }), tank({ specials: [] }), tank({ move: [{ inches: 20, mode: "v" }] }), tank({ size: 5 }), tank({ specials: parseSpecials("LG, TUR(2/2/2)") })]) expect(bunkerCard(wrong, "hasty")).toBeNull();
  });

  it("saves as a fan-made unit of its own", () => {
    const own = { ...newAsUnit("own"), name: { chassis: "Old Tank", model: "" }, card: tank(), source: { kind: "mordel" as const, credit: "A maker", values: tank() } };
    const dug = bunkerUnit(own, "hasty", "new")!;
    expect(dug).toMatchObject({ id: "new", mode: "tank bunker, hasty works", rulesLevel: "fan-made", source: { kind: "manual", credit: "A maker" } });
    expect(isUnofficialUnit(dug)).toBe(true);
    expect(own.card).toEqual(tank());
  });
});

describe("a tank bunker at the Alpha Strike table", () => {
  const own = tank();
  it("digs in before the first turn, keeps its card over a turn and a reload, and is reset with the game", () => {
    const start = withBunkers(newTable("f", [own]), [own], true);
    const dug = digIn(start, 0, own, "hasty");
    expect(bunkerAt(dug, 0)).toBe("hasty");
    expect(dug.units[0]?.play.armor).toBe(8);
    expect(digIn(dug, 0, own, null).units[0]).toEqual(start.units[0]);
    const later = endTurn(stageHit(dug, 0, { damage: 3 }), [own], () => 7);
    expect(later.units[0]?.play.armor).toBe(5);
    expect(cardInPlay(fitTable(later, [own]), 0, own).type).toBe("BD");
    expect(mayDig(later, 0, own)).toBe(false);
    expect(digIn(later, 0, own, null)).toBe(later);
    expect(resetTable(later, [own])).toMatchObject({ bunkers: true, turn: 1, units: [{ play: { armor: 6 } }] });
    expect(resetTable(later, [own]).units[0]?.mode).toBeUndefined();
    expect(withBunkers(dug, [own], false).units[0]?.mode).toBeUndefined();
  });

  it("loses a point of the turret's damage to a Weapon Hit", () => {
    const card = bunkerCard(own, "hasty")!;
    const play = digIn(newTable("f", [own]), 0, own, "hasty").units[0]!.play;
    expect(attackDamage(applyCrit(play, card, "weapon").state, card)).toMatchObject({ s: { value: 1 }, m: { value: 1 }, l: { value: 1 } });
  });
});
