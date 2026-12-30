// The five 'Mechs in the technical readout of the Outreach Anthology, issue 1, a free book of the Star League Discord. Its record sheets are pictures, and nothing there can be imported,
// so they are built here from the sheets' figures, with a link to the book.
import type { LiveMechRow, LiveMechSite } from "./live-mechs";

export const OUTREACH_SITE: LiveMechSite = { id: "outreach_fanzine", maker: "Outreach Anthology", edition: "total-warfare" };
const BOOK = "https://outreach-fanzine.itch.io/outreach-anthology-issue-1";
const row = (id: string, chassis: string, model: string, tons: number, by: string, remark?: string, site: LiveMechSite = OUTREACH_SITE): LiveMechRow => [`outreach-${id}`, chassis, model, tons, site, BOOK, by, remark];
/** The TechManual gives Clan CASE to a Clan structure only, so ours leave it out, and its Battle Value with it. */
const noCase = (printed: string, counted: string): string => `Its sheet has Clan CASE, which the TechManual allows only on a Clan internal structure, so ours has none. That is why its sheet prints a Battle Value of ${printed}, and we count ${counted}.`;

export const OUTREACH_MECHS: readonly LiveMechRow[] = [
  row("bmn-d1", "Barramundi", "BMN-D1", 60, "RHDMiniatures"),
  row("kgc-000b-bbk", "King Crab", "KGC-000b-BBK", 100, "Kaiju", noCase("3,359", "3,305")),
  row("tdk-7b", "Thunder Hawk", "TDK-7B", 100, "FastJack"),
  row("pxh-iic-mg1", "Kiryu", "PXH-IIC-MG1", 80, "Z. H.", "Its two improved one-shot Streak LRM 5 launchers are not on the book's list of launchers that may be one-shot, so it is at Unlimited.", { ...OUTREACH_SITE, joke: true }),
  row("atm-k-02", "Arctotherium", "ATM-K-02", 100, "Z. H.", noCase("1,247", "1,229")),
];
