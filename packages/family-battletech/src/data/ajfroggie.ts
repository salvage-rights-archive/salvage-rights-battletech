// The table rules of Froggie's BattleTech page, still online. The wording here is ours, with a link to every page. Its 'Mechs are files our import reads, so the site's
// page links them (data/archaeology-leads.ts); three it gives as text only are built (data/live-mechs.ts).
import type { HexapodRule } from "./hexapod";
import type { SiteRules } from "./site-rules";

export const FROGGIE_ID = "ajfroggie";
export const FROGGIE_SITE = "http://www.ajfroggie.com/battletech/";

const rule = (title: string, text: string, ours?: string): HexapodRule => ({ letter: "", title, text, ...(ours === undefined ? {} : { ours }) });

export const FROGGIE_RULES: SiteRules = {
  id: FROGGIE_ID,
  maker: "Froggie's BattleTech Page",
  name: "Fighter missiles, armed JumpShips and MechBall",
  line: "House rules for AeroTech 2, a kit that makes a 'Mech an Omni, and football with 'Mechs.",
  credit: "These are from Froggie's BattleTech Page and its archive of the rec.games.mecha newsgroup. They are Froggie's own unless a rule names another writer. The site is still online, so the wording here is ours and the pages are linked below. You roll these at the table: the map board does not use them. The site's weapons, missiles and parts are under Fan equipment.",
  pages: [
    ["Fighter rules and equipment", `${FROGGIE_SITE}at2/at2-optional.htm`],
    ["Aerospace missiles", `${FROGGIE_SITE}at2/at2-missile.htm`],
    ["Refueling", `${FROGGIE_SITE}at2/at2-refueling.htm`],
    ["Ship components", `${FROGGIE_SITE}at2/at2-comp.htm`],
    ["Smallest crews", `${FROGGIE_SITE}at2/at2-crew.htm`],
    ["Capital weapons on DropShips", `${FROGGIE_SITE}at2/navwep-drop.htm`],
    ["Other K-F drives", `${FROGGIE_SITE}at2/kf-drives.htm`],
    ["Omnimech Refit Kit", `${FROGGIE_SITE}rgm/omni-refit-kit.htm`],
    ["MechBall", `${FROGGIE_SITE}rgm/mechball.htm`],
  ],
  rules: [
    rule("A fighter with two engines", "An aerospace engine for space and high altitude, and a conventional one for low altitude, each paid for in weight. A turbine weighs twice a fusion engine. Thrust Points double on the way down and halve on the way up."),
    rule("Armor for fighters", "Light and heavy ferro-fibrous fit fighters, small craft and DropShips. With heavy, a wing carries 3 weapons at most. Laser-reflective armor halves laser damage. Gauss rifles do half as much again to it, and crashes, rams and physical attacks double."),
    rule("Bombs and missiles inside", "An OmniFighter may give pod space to bombs and missiles, and a designer may give any fighter weight for them. Each takes 1 ton, an Arrow IV 5 and a torpedo 3. The usual number per fighter still holds, but they do not slow it."),
    rule("What a bomb costs", "10,000 C-bills for high explosive or inferno, 20,000 for cluster, laser-guided or FASCAM, 30,000 for Arrow IV, 50,000 for a TAG pod you can use again."),
    rule("Missiles: how many", "One for each 10 tons of a fighter, or each 40 tons of an aerodyne small craft. With bombs too, a missile counts as two bombs."),
    rule("Missiles: firing", "Say so at the end of the Movement Phase. The target is in the front arc and in sight. Each missile makes 5 heat, and nothing else fires that turn. Both sides make a Control Roll, a DropShip at -2 and a WarShip at -4, and the difference changes the to-hit number. Then roll to hit. A target that does not fire may evade, for +2 to its Control Roll."),
    rule("Missiles: shooting them down", "Each point defense or anti-missile system in the arc may try for one missile, on 6 or more on 2D6. A torpedo takes two such hits. After one it attacks at +1 and does half damage."),
    rule("Refueling", "Any small craft with refueling gear (5 tons, 50,000 C-bills) can do it. Both craft end a turn in one hex at the same speed and heading. Next turn both make Control Rolls, at -1 for each turn already spent trying. A miss by 1 or 2 means try again; by 3 or more they bump for 10 points each. Then 1 ton flows each turn, and letting go takes a turn. Attackers are at -2 against either, and a hit on the nose or the tanker's rear breaks the hose for 5 points. On 9 or more it also explodes for 20 to both."),
    rule("Bays by size", "'Mech or fighter: up to 50 tons in a 100-ton bay, up to 75 in one of 125. Vehicles: up to 25 tons in a bay of 25, 50 in 50, 75 in 75 and 200 in 200. The Universal Bay, 165 tons, changes in half an hour between one 'Mech, two light ones, one to four vehicles, 60 battle armor troopers, four platoons or 150 tons of cargo."),
    rule("Smallest crews", "DropShip: 4, or 3 if civilian, and 1 for each 5,000 tons. JumpShip: 6 and 1 for each 20,000. WarShip: 45 and 1 for each 5,000. Add a gunner for every 6 standard weapons and for each capital one, 3 for a small craft or heavy fighter, 2 for a lighter fighter or a 'Mech, and 2 to 7 for a vehicle. One in five is an officer."),
    rule("Capital weapons on a DropShip", "In the nose only, and up to 30% of the ship's weight. The structure weighs 20% more, and the engine 0.5% more of the ship's weight for each point of thrust. Fire control is 5% of the capital weapons' weight, and 20% of any other nose weapons. When they fire, nothing else does. Each needs two crew."),
    rule("Light K-F drive", "Makes an armed JumpShip: the drive is 85% of the ship. It may choose its Structural Integrity, at 1/500 of the ship for each point, and carry a fifteenth of that weight in armor. The drive costs twice as much, and the crew is 8 and 1 for each 15,000 tons."),
    rule("Omnimech Refit Kit (Mike Miller and Froggie)", "Turns a plain 'Mech into something like an OmniMech, one location at a time: 240 minutes each, at +2 to the technician's roll. Pods then take 60 minutes to swap. A pod in a torso has one slot at most, ammunition is in the same place as its weapon, and jump jets, hands and lower arms stay fixed. It costs 100,000 C-bills, 20,000 for each location and 10,000 for each ton of pod space."),
    rule("MechBall", "Football, first played with a Savannah Master for the ball. Pass with both arms whole: Piloting at -1 to throw and +1 to catch. A handoff is -2 for both. To trip, tackle or push, both sides roll Piloting. The runner drops the ball on a failed roll. In a push the heavier 'Mech has -1 for each 15 tons, and losing by 5 costs one more hex. Nobody fires while they wrestle. By custom you fire only at the ball carrier, who may fire back."),
  ],
};
