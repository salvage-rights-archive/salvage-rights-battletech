// The sites that many people share, where each design is listed under who made it, as on Solaris7: Mordel, and those whose copies say who posted what. The names and
// counts are in the light index; a person's works are fetched from the Dig Digests when somebody opens them.
import { ARCHAEOLOGY_LEADS } from "../../data/archaeology-leads";
import { SHARED_SITE_PEOPLE } from "../../data/shared-site-people";
import type { SharedKind } from "../../data/shared-site-people";
import { CREATORS_PAGE } from "./archaeology";
import { MORDEL_KINDS, mordelUnitPage } from "./mordel-list";
import { plainName } from "./solaris7-authors";

export const MORDEL = "mordel";
export interface SharedSite {
  readonly id: string;
  readonly title: string;
  readonly url: string;
}
const siteOf = (id: string): SharedSite => {
  if (id === MORDEL) return { id, title: "Mordel.net", url: "https://www.mordel.net/" };
  const lead = ARCHAEOLOGY_LEADS.find((one) => one.id === id);
  if (lead === undefined) throw new Error(`No site ${id} for its makers`);
  return { id, title: lead.title, url: lead.url };
};
export const SHARED_SITES: readonly SharedSite[] = Object.keys(SHARED_SITE_PEOPLE).map(siteOf);

/** A work as the digest has it: a unit's name, with its type, tons and number where Mordel serves it, or a work's title, its kind, its page where it has one, and the archived copy of that, or null and the day the owner read it there by hand (forum.ts). */
export type SharedWork = readonly [title: string, kind?: string, tonsOrPage?: number | string, idOrCopy?: number | string | null, readOn?: string];
export type SharedWorks = Readonly<Record<string, readonly SharedWork[]>>;

export const sameName = (a: string, b: string): boolean => (plainName(a) || a) === (plainName(b) || b);
/** The digest that holds a person's works on a site (docs/archive-org-archaeology/build-makers.mjs parts them the same way). */
export function sharedDigest(site: string, name: string): string {
  const parts = SHARED_SITE_PEOPLE[site]?.parts ?? 1;
  const file = `list/makers-${site.replaceAll("_", "-")}`;
  return parts === 1 ? file : `${file}-${String([...(plainName(name) || name)].reduce((sum, c) => sum + (c.codePointAt(0) ?? 0), 0) % parts)}`;
}
export const sharedHref = (site: string, name: string): string => `${CREATORS_PAGE}/works?site=${encodeURIComponent(site)}&name=${encodeURIComponent(name)}`;

/** What a work is, and where it opens. */
export function sharedWork([title, kind, tons, id]: SharedWork): { title: string; kind: string; tons?: number; href?: string } {
  if (typeof tons === "string") return { title, kind: kind ?? "Units", href: tons };
  if (tons === undefined || typeof id !== "number" || kind === undefined) return { title, kind: (kind as SharedKind | undefined) ?? "Units" };
  return { title, kind: MORDEL_KINDS[kind] ?? kind, tons, href: mordelUnitPage({ unitType: kind, id }) };
}
