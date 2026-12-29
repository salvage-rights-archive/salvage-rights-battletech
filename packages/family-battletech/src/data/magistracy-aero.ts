// The fighters and the ProtoMechs of Magistracy Monthly (data/magistracy-mechs.ts has its 'Mechs). Its WarShips and its space station are not here.
import { DEFAULT_AERO_EDITION } from "./aero";
import type { AeroPlace } from "./aero-ready-made";
import type { LiveFighter } from "./live-aero";
import type { LiveMechSite } from "./live-mechs";
import { MAGISTRACY, magistracyMaker, magistracyPage } from "./magistracy-mechs";
import type { ProtoRecord } from "../rules/protomech/record";

const points = (nose: number, wing: number, aft: number) => ({ NO: nose, LW: wing, RW: wing, AF: aft });
const wings = (...ids: string[]): AeroPlace[] => ids.flatMap((id): AeroPlace[] => [["LW", id], ["RW", id]]);
const nose = (...ids: string[]): AeroPlace[] => ids.map((id) => ["NO", id]);
const aft = (...ids: string[]): AeroPlace[] => ids.map((id) => ["AF", id]);
const from = (issue: number) => ({ site: MAGISTRACY, page: magistracyPage(issue), by: magistracyMaker(issue), edition: DEFAULT_AERO_EDITION });

const ER_MEDIUM = "er-medium-laser-is";
const MEDIUM_PULSE = "medium-pulse-laser-is";
const SMALL = "small-laser-is";

export const MAGISTRACY_FIGHTERS: readonly LiveFighter[] = [
  {
    id: "magistracy-19-hummingbird-hb-77", chassis: "Hummingbird", model: "HB-77", ...from(19), year: 3094, tons: 40, safe: 9, engine: "xl", fuelTons: 2,
    armor: { type: "ferro-aluminum", tons: 10, points: points(54, 45, 35) }, heatSinks: { type: "double", count: 0 },
    mounts: [...nose(MEDIUM_PULSE, ER_MEDIUM, ER_MEDIUM), ...wings("mml-7-is", "artemis-iv-is"), ["FU", "ammo-mml-7-srm-is", 1], ["FU", "ammo-mml-7-lrm-is", 1]], bv: 1276,
  },
  {
    id: "magistracy-19-scramjet-alpha", chassis: "Scramjet", model: "Alpha", ...from(19), year: 3154, tons: 100, safe: 6, engine: "xl", fuelTons: 3,
    armor: { type: "heavy-ferro-aluminum", tons: 18.5, points: points(110, 92, 73) }, heatSinks: { type: "double", count: 0 },
    mounts: [...nose(MEDIUM_PULSE, MEDIUM_PULSE, "machine-gun-is", "machine-gun-is"), ...wings("gauss-rifle-is", "rocket-launcher-20-is", "rocket-launcher-20-is", ER_MEDIUM), ...aft("machine-gun-is", "machine-gun-is"), ["FU", "ammo-machine-gun-is", 1], ["FU", "ammo-gauss-rifle-is", 3], ["FU", "case-ii-is"]], bv: 2763, remark: "Its page prints a Battle Value of 2,743, and we count 2,763.",
  },
  {
    id: "magistracy-29-morgenstern-mr-1sf", chassis: "Morgenstern", model: "MR-1SF", ...from(29), year: 3147, tons: 70, safe: 6, fuelTons: 4,
    armor: { type: "ferro-aluminum", tons: 16, points: points(93, 71, 51) }, heatSinks: { type: "double", count: 1 },
    mounts: [...nose("lb-10-x-ac-is", "ultra-ac-5-is", "x-pulse-laser-medium-is"), ...wings(ER_MEDIUM), ...aft(SMALL, "laser-anti-missile-system-is"), ["FU", "ammo-lb-10-x-is", 2], ["FU", "ammo-ultra-ac-5-is", 2]], bv: 1681,
    remark: "Its table leaves out four tons and names no ammunition. Reconstructed: two tons for each autocannon fill its weight and give the Battle Value it prints.",
  },
  {
    id: "magistracy-31-vanity-vt-222", chassis: "Vanity", model: "VT-222", ...from(31), unitType: "conventional-fighter", year: 2919, tons: 50, safe: 5, fuelTons: 1,
    armor: { type: "standard", tons: 3, points: points(15, 12, 9) }, heatSinks: { type: "single", count: 1 },
    mounts: [...nose("ppc-is", "lrm-10-is"), ...wings("srm-4-is"), ...aft(SMALL), ["FU", "ammo-lrm-10-is", 1], ["FU", "ammo-srm-4-is", 1]], bv: 609, remark: "The parts its table lists leave 2.5 tons unused.",
  },
  {
    id: "magistracy-34-aquila-aqa-1m-fenring", chassis: "Aquila", model: "AQA-1M Fenring", ...from(34), year: 3118, tons: 55, safe: 7, engine: "xl", fuelTons: 4,
    armor: { type: "ferro-aluminum", tons: 11, points: points(60, 48, 41) }, heatSinks: { type: "double", count: 1 },
    mounts: [...nose("rotary-ac-5-is", "er-ppc-is"), ...wings("lrm-5-is", "artemis-iv-is"), ["FU", "ammo-lrm-5-is", 2], ["FU", "ammo-rotary-ac-5-is", 3]], bv: 1784,
  },
  {
    id: "magistracy-38-shoshana-sh-22", chassis: "Shoshana", model: "SH-22", ...from(38), year: 3050, tons: 60, safe: 8, engine: "xl", fuelTons: 2,
    armor: { type: "ferro-aluminum", tons: 9.5, points: points(52, 42, 34) }, heatSinks: { type: "double", count: 9 },
    mounts: wings("er-large-laser-is", "er-large-laser-is"), bv: 1761,
  },
  {
    id: "magistracy-40-marmot-mc-15", chassis: "Marmot", model: "MC-15", ...from(40), year: 3115, tons: 45, safe: 8, engine: "light", fuelTons: 2,
    armor: { type: "ferro-aluminum", tons: 15, points: points(81, 67, 53) }, heatSinks: { type: "double", count: 0 },
    mounts: [...nose("thunderbolt-10-is"), ...wings(ER_MEDIUM, ER_MEDIUM), ["FU", "ammo-thunderbolt-10-is", 3]], bv: 1605,
  },
  {
    id: "magistracy-56-strelka-st-k4", chassis: "Strelka", model: "ST-K4", ...from(56), year: 3057, tons: 100, safe: 5, fuelTons: 2,
    armor: { type: "ferro-aluminum", tons: 16, points: points(85, 72, 57) }, heatSinks: { type: "double", count: 5 },
    mounts: [...nose("ams-is", "arrow-iv-is"), ...wings("ultra-ac-10-is", "medium-laser-is", "medium-laser-is"), ...aft(SMALL, SMALL, "ams-is"), ["FU", "ammo-arrow-iv-is", 2], ["FU", "ammo-ultra-ac-10-is", 4], ["FU", "ammo-ams-is", 2]], bv: 2318,
  },
];

type ProtoGear = readonly [id: string, name: string, location: string, more?: { readonly tubes?: number; readonly shots?: number }];
export interface LiveProto {
  readonly id: string;
  readonly site: LiveMechSite;
  readonly page: string;
  readonly by: string;
  readonly chassis: string;
  readonly model: string;
  readonly tons: number;
  /** The Battle Value its page prints. */
  readonly bv: number;
  readonly build: Pick<ProtoRecord, "year" | "walk" | "jump" | "heatSinks" | "armor" | "configuration" | "cockpit">;
  readonly gear: readonly ProtoGear[];
  readonly remark?: string;
}
const ER_MICRO: ProtoGear = ["er-micro-laser-clan", "ER Micro Laser", "t"];
const QUAD = "Its table says 6 tons and its article 9; its parts and its Battle Value fit 9. The magazine dates it 3072, and it stands here from 3075, when the first four-legged ProtoMechs were built.";
const ghoul = (model: string, bv: number, heatSinks: number, gear: readonly ProtoGear[], quad = false): LiveProto => ({
  id: `magistracy-33-ghoul-${model.toLowerCase()}`, site: MAGISTRACY, page: magistracyPage(33), by: "Lucen Dacier", chassis: "Ghoul", model, tons: quad ? 9 : 6, bv,
  build: {
    year: quad ? 3075 : 3072, walk: 4, jump: quad ? 0 : 3, heatSinks, cockpit: "interface", ...(quad ? { configuration: "quad" } : {}),
    armor: quad ? { hd: 5, t: 10, la: 0, ra: 0, lg: 8, mg: 3 } : { hd: 3, t: 10, la: 3, ra: 3, lg: 7, mg: 3 },
  },
  gear,
  ...(quad ? { remark: QUAD } : {}),
});

/** The ProtoMechs: rules/live-protos.ts makes the records. */
export const LIVE_PROTOS: readonly LiveProto[] = [
  ghoul("1", 167, 4, [ER_MICRO, ["light-active-probe-clan", "Light Active Probe", "t"], ["heavy-small-laser-clan", "Heavy Small Laser", "mg"]]),
  ghoul("2", 205, 1, [ER_MICRO, ["srm-2-clan", "SRM 5", "mg", { tubes: 5, shots: 10 }]]),
  ghoul("3", 246, 1, [ER_MICRO, ["ecm-suite-clan", "ECM Suite", "t"], ["ap-gauss-rifle-clan", "AP Gauss Rifle", "mg", { shots: 10 }]]),
  ghoul("Quad", 191, 1, [ER_MICRO, ["protomech-ac-4-clan", "ProtoMech AC/4", "mg", { shots: 8 }]], true),
];
