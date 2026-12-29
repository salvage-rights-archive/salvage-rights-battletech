// 'Mechs of the Spanish forum Punto Nadir: from its magazines Perditecnia and Solaris CPP, and from the Solaris Times, the arena news of Solaris7.net that it collected. All three may be passed
// on freely with their source named. Not here: the Awesome AWS-9M of the Solaris Times and its Banshee BNC-CD0 (a ton over as printed), and Perditecnia's Gerridae (a homemade hover module).
import { DEFAULT_AERO_EDITION } from "./aero";
import type { LiveFighter } from "./live-aero";
import type { LiveMechRow, LiveMechSite } from "./live-mechs";

export const PUNTO_NADIR_SITE: LiveMechSite = { id: "puntonadir", maker: "Punto Nadir", edition: "total-warfare" };
/** The forum's list of its own books and magazines, with a link to each. */
export const PUNTO_NADIR_PAGE = "https://puntonadir.foroactivo.com/t194-catalogo-de-proyectos-punto-nadir";
const ARMS = "Its table does not list the actuators of its arms; ours has all that fit.";

const row = (id: string, chassis: string, model: string, tons: number, remark: string, unused?: number, omni?: string): LiveMechRow => [`puntonadir-${id}`, chassis, model, tons, PUNTO_NADIR_SITE, PUNTO_NADIR_PAGE, undefined, remark, unused, omni];
export const PUNTO_NADIR_MECHS: readonly LiveMechRow[] = [
  row("undertaker-undtkr-s", "Undertaker", "UNDTKR-S", 100, `It is in Solaris CPP, the arena magazine of 3047. ${ARMS}`),
  row("sirocco-src-1b", "Sirocco", "SRC-1B", 95, "It is in Solaris CPP 1002, of December 3047."),
  row("highlander-hgn-lao", "Highlander", "HGN-LAO", 90, `It is in the Solaris Times of 3042, where its pilot calls it Metatron. ${ARMS}`),
  row("behemoth-bhm-7j", "Behemoth", "BHM-7J", 100, `It is in Perditecnia 1. ${ARMS}`),
  row("bushman-bsm-2h", "Bushman", "BSM-2H", 55, `It is in Perditecnia 5, as a companion of the Griffin GRF-1N, whose year it has here. Its table names no ammunition for the autocannon, but counts the gun at the weight and room of one with a ton of it, so ours has that ton. ${ARMS}`),
  row("dragon-ejecutor-drg-ent1", "Dragón Ejecutor", "DRG-ENT1", 60, `It is in a scenario of Perditecnia 5, set in 3022, when the book has no double heat sinks, so ours has the nearest year it does. ${ARMS}`),
  row("yokozuna-ykz-a-01", "Yokozuna", "YKZ-A-01", 65, "It is in Perditecnia 7. The parts its table lists leave 11.5 tons unused.", 11.5),
  row("malleus-ii-mls-2c", "Malleus II", "MLS-2C", 50, "It is in Perditecnia 10. Its table weighs its jump jets at twice what the book does; with the right weight 2 tons are left.", 2),
  row("sidewinder-prime", "Sidewinder", "Prime", 75, "It is in Perditecnia 3, which has it from issue 8 of Life Support, the magazine of the first MechForce Germany. It is known in this configuration alone."),
];

export const PUNTO_NADIR_FIGHTERS: readonly LiveFighter[] = [
  {
    id: "puntonadir-syren-sr-31", chassis: "Syren", model: "SR-31", site: PUNTO_NADIR_SITE, page: PUNTO_NADIR_PAGE, edition: DEFAULT_AERO_EDITION, year: 2786, tons: 50, safe: 6, fuelTons: 5,
    armor: { type: "standard", tons: 12.5, points: { NO: 74, LW: 44, RW: 44, AF: 38 } }, heatSinks: { type: "single", count: 4 },
    mounts: [["NO", "large-laser-is"], ["LW", "large-laser-is"], ["LW", "medium-laser-is"], ["RW", "large-laser-is"], ["RW", "medium-laser-is"]], bv: 1237, remark: "It is in Perditecnia 2. Its text has it reach the Draconis Combine just in time for the First Succession War, so ours has the year that war began.",
  },
];
