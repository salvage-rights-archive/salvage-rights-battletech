// The infantry platoons that sites still online give only as printed sheets: built here with credit and a link, and none of their story kept.
import type { InfantryRecord } from "../rules/infantry/platoon";

export interface LiveInfantry {
  readonly id: string;
  readonly name: string;
  readonly model: string;
  readonly tons: number;
  /** The site's id among the recovered sites (data/archaeology-leads.ts). */
  readonly site: { readonly id: string; readonly maker: string };
  readonly page: string;
  readonly build: Pick<InfantryRecord, "year" | "motive" | "squads" | "perSquad" | "primary" | "secondary" | "armor"> & Partial<Pick<InfantryRecord, "sneakSystems" | "specializations">>;
  readonly by?: string;
  /** Where we differ from its sheet. */
  readonly remark?: string;
}

const WIECZOREK = { name: "Kampfgruppe Wieczorek", site: { id: "battletech_forum", maker: "BattleTech forum" }, page: "https://www.battletech.com/forums/index.php/topic,79273.0.html", by: "ANS Kamas P81" } as const;
const READ = "The topic was read there by hand on 29 December 2026. The Battle Value of its main weapon is reconstructed: we have not seen one in print.";
const LARGO = "inf-smg-dsk-largo-sga-is";
const L5L = "inf-laser-sniper-rifle-dws-l5l-is";
const LAUNCHER = { weapon: "inf-grenade-launcher-heavy-is", perSquad: 1 };

export const LIVE_INFANTRY: readonly LiveInfantry[] = [
  {
    id: "comstar-122nd-militia",
    name: "122nd Militia",
    model: "Mechanized Platoon (Tracked)",
    tons: 28,
    site: { id: "comstar_home_blog", maker: "ComStar blog" },
    page: "https://comstar.home.blog/2022/03/23/the-fall-of-geneva/",
    build: {
      year: 3151, motive: "tracked", squads: 4, perSquad: 7,
      primary: "inf-rifle-federated-barrett-m42b-is", secondary: { weapon: "inf-machine-gun-support-is", perSquad: 2 },
      armor: "ballistic-plate-standard",
    },
    remark: "The sheet gives it 3 MP and a Battle Value of 153. Its armor is encumbering, which takes 1 MP off, so here it has 2 MP and 135. The year is that of the story.",
  },
  {
    ...WIECZOREK, id: "forum-wieczorek-jump", model: "Jump Platoon", tons: 4,
    build: { year: 3151, motive: "jump", squads: 4, perSquad: 6, primary: L5L, secondary: LAUNCHER, armor: "kit-lyran-commonwealth" },
    remark: `${READ} It gives 4.76 damage a squad.`,
  },
  {
    ...WIECZOREK, id: "forum-wieczorek-ranger", model: "Ranger Platoon", tons: 1,
    build: { year: 3151, motive: "jump", squads: 3, perSquad: 2, primary: L5L, secondary: LAUNCHER, armor: "sneak-2", sneakSystems: ["camo", "ir"] },
    remark: `${READ} Three two-man teams who find targets for the artillery. It gives 2.36 damage a squad.`,
  },
  {
    ...WIECZOREK, id: "forum-wieczorek-engineers", model: "Bridging Engineers", tons: 3,
    build: { year: 3151, motive: "foot", squads: 2, perSquad: 7, primary: LARGO, secondary: { weapon: null, perSquad: 0 }, armor: "kit-lyran-commonwealth", specializations: ["combat-engineers"] },
    remark: `${READ} It gives 3.08 damage a squad.`,
  },
  {
    ...WIECZOREK, id: "forum-wieczorek-techs", model: "Armed Tech Teams", tons: 2.5,
    build: { year: 3151, motive: "foot", squads: 4, perSquad: 7, primary: LARGO, secondary: LAUNCHER, armor: "kit-lyran-commonwealth" },
    remark: `${READ} The technicians of the unit, armed when the base itself is attacked. It gives 4.4 damage a squad, 17.6 in all.`,
  },
  {
    id: "forum-space-marines-3025", name: "3025 Space Marines", model: "Platoon", tons: 1,
    site: { id: "battletech_forum", maker: "BattleTech forum" }, page: "https://www.battletech.com/forums/index.php/topic,80030.0.html", by: "Lagrange",
    build: { year: 3025, motive: "foot", squads: 5, perSquad: 2, primary: L5L, secondary: { weapon: "inf-grenade-launcher-automatic-is", perSquad: 1 }, armor: "environment-marine", specializations: ["marines"] },
    remark: `${READ} Marines for the time before battle armor: in each pair one snipes while the other spots, then clears rooms with grenades. The maker counts 15 marine points for a boarding action. TechManual gives the grenade launcher 1.49 damage, which makes 10 for the platoon; the maker and two others work it out as 0.99, which would make 8. We use the book's figure.`,
  },
];
