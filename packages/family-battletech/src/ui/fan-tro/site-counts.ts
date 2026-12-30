// How much a site we found holds, its stories with the rest: what its row and its page say, and what the list of sites adds up.
import type { ListRow } from "@salvage-rights/shared";
import type { ArchaeologyLead, LeadKind } from "../../data/archaeology-leads";
import { FICTION_SITES } from "../../data/fiction-sites";
import { otherWork } from "../../data/not-stories";
import { peopleOf } from "../../data/people";
import { SITE_RULES } from "../../data/site-rules";
import { SITE_SCENARIOS } from "../../data/site-scenarios";
import { leadKinds, siteStanding } from "./archaeology";
import { storiesOf } from "./chapters";

/** The stories of the fanon wiki, one in chapters once, and the fiction topics of the official forums: both are in digests (the tests compare). */
export const WIKI_TALES = 364;
export const FORUM_FICTION_TOPICS = 290;
const STORIES = new Map<string, number>([
  ["fanonwiki", WIKI_TALES],
  ["battletech_forum", FORUM_FICTION_TOPICS],
  ...FICTION_SITES.map((site): [string, number] => {
    const rows = site.works.filter((work) => otherWork(work[3]) === undefined).map(([title, credit, , url]): ListRow => ({ id: url, name: title, meta: "", href: url, values: { writer: peopleOf(credit) } }));
    return [site.id, storiesOf(rows).length];
  }),
]);
/** The stories on a site, one in chapters once. */
export const storyCount = (id: string): number => STORIES.get(id) ?? 0;

export type SiteKind = LeadKind | "Fiction";
/** The kinds of work on a site, most numerous first. */
export function siteKinds(lead: ArchaeologyLead): [SiteKind, number][] {
  const stories = storyCount(lead.id);
  return [...leadKinds(lead), ...(stories > 0 ? [["Fiction", stories] as [SiteKind, number]] : [])].sort((a, b) => b[1] - a[1]);
}
export const leadWorkCount = (lead: ArchaeologyLead): number => siteKinds(lead).reduce((sum, [, count]) => sum + count, 0);

/** What the app has of a site beside its units and its gear: its battles and campaigns to play, and its rules. */
export const playable = (id: string): boolean => SITE_SCENARIOS.some((one) => one.site === id) || SITE_RULES.some((one) => one.id === id);

/** "Dead · last update 2004 · 120 works · Units 80 (163 layouts) · Rules 12", or the pages saved where the works are not yet counted by kind. */
export function leadMeta(lead: ArchaeologyLead): string {
  const works = leadWorkCount(lead);
  const where = siteStanding(lead.id);
  if (works === 0) return `${where} · no works counted`;
  const top = siteKinds(lead).slice(0, 3);
  // The variants are named only where they are more than the titles already say.
  const layouts = lead.designs?.layouts ?? 0;
  const words = ([kind, count]: [SiteKind, number]): string =>
    `${kind} ${count.toLocaleString("en-US")}${kind === "Units" && layouts > count ? ` (${layouts.toLocaleString("en-US")} layouts)` : ""}`;
  return `${where} · ${works.toLocaleString("en-US")} ${works === 1 ? "work" : "works"} · ${top.map(words).join(" · ")}`;
}

/** What all the leads hold: sites, works by kind, and the sites not yet counted by kind. */
export function leadTotals(leads: readonly ArchaeologyLead[]) {
  const byKind = new Map<SiteKind, number>();
  let uncounted = 0;
  for (const lead of leads) {
    if (leadWorkCount(lead) === 0) uncounted += 1;
    for (const [kind, count] of siteKinds(lead)) byKind.set(kind, (byKind.get(kind) ?? 0) + count);
  }
  const kinds = [...byKind].sort((a, b) => b[1] - a[1]);
  return { sites: leads.length, works: kinds.reduce((sum, [, count]) => sum + count, 0), kinds, uncounted };
}

export const totalLine = (totals: ReturnType<typeof leadTotals>): string =>
  `${String(totals.sites)} sites found. ${totals.works.toLocaleString("en-US")} works counted: ${totals.kinds.map(([kind, count]) => `${kind} ${count.toLocaleString("en-US")}`).join(", ")}.` +
  (totals.uncounted > 0 ? ` ${String(totals.uncounted)} more sites are saved but not yet counted by kind.` : "");
