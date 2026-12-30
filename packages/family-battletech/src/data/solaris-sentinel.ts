// The fan 'Mechs of Solaris Sentinel, an online newsletter of 2000 to 2002 whose makers met on the old Solaris7 site. It ended in 2002; Sarna's Downloads keep its editions, so its designs are
// recovered here for others and ask their makers to tell us if they should go. Its Savage Coyote, Hauptmann, Pillager, Charger, Commando and Raven RVN-1X are official and not here. Mordel.net has
// other designs called Mad Cat X, Grasshopper IIC, Enforcer III ENF-6D and Raven RVN-3D, with other weapons. Its Ravens RVN-3J and RVN-3P have no list of weapons to build from.
import type { LiveMechRow, LiveMechSite } from "./live-mechs";

export const SENTINEL_SITE: LiveMechSite = {
  id: "solaris-sentinel", maker: "Solaris Sentinel", gone: true,
  recovered: "It was in Solaris Sentinel, an online newsletter of 2000 to 2002 whose makers met on the old Solaris7 site. The newsletter has ended; Sarna's Downloads have a copy.",
};
const KOGA = "Ross Koga";
const row = (id: string, edition: number, chassis: string, model: string, tons: number, by?: string, remark?: string, omni?: string): LiveMechRow =>
  [`sentinel-${id}`, chassis, model, tons, SENTINEL_SITE, `https://www.sarna.net/files/info/media/magazines/solaris_sentinel_${String(edition)}.pdf`, by, remark, undefined, omni];
const RAVEN = "The newsletter lists its weapons, engine and armor type, but not its armor points, heat sinks or places. Those are reconstructed: ours, to fill its 35 tons.";

export const SENTINEL_MECHS: readonly LiveMechRow[] = [
  row("dire-wolf-x", 9, "Dire Wolf", "X", 100, KOGA, "A configuration of the Clans' OmniMech.", "sentinel-dire-wolf"),
  row("mad-cat-x", 13, "Timber Wolf", "X", 75, KOGA, "A configuration of the Clans' OmniMech. The newsletter gives the year of the chassis, 3050; ours is that of its ATM launcher. Its sheet prints a Battle Value of 2,446, and we count 2,438.", "sentinel-mad-cat"),
  row("wvr-8r", 13, "Wolverine", "WVR-8R", 55, KOGA),
  row("ckn-1l", 15, "Chu Ko Nu", "CKN-1L", 75, undefined, "Its sheet prints a Battle Value of 1,658, and we count 1,723."),
  row("ckn-1l-prototype", 15, "Chu Ko Nu", "CKN-1L Prototype", 75, undefined, "Its article says that some early prototypes lacked the stealth armor and were otherwise the same. The standard armor in its place is ours."),
  row("grasshopper-iic", 18, "Grasshopper IIC", "", 70),
  row("super-hopper", 18, "Grasshopper IIC", "Super 'Hopper", 70, undefined, "Its article describes it: an XL engine for more speed, a fifth jump jet in place of the rear laser, and the PPC in the left torso. The engine's rating, 350, is ours; with it the weight comes out exactly."),
  row("enf-6d", 18, "Enforcer III", "ENF-6D", 50),
  row("rvn-3k", 19, "Raven", "RVN-3K", 35, undefined, RAVEN),
  row("rvn-3d", 19, "Raven", "RVN-3D", 35, undefined, RAVEN),
  row("rvn-3s", 19, "Raven", "RVN-3S", 35, undefined, RAVEN),
];
