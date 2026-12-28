// The fan-made versions of an official chassis that others designed and the app does not hold: how many there are, and where each one is. The versions themselves are in the
// Dig Digests, by chassis (docs/archive-org-archaeology/build-versions.mjs writes both).
import { OTHER_VERSION_PARTS, OTHER_VERSIONS } from "../../data/other-versions";
import { SOLARIS7_ARMORIES } from "../../data/solaris7-armories";
import { FAN_UNITS_PAGE, leadById, siteHref } from "./archaeology";
import type { ChassisGroup } from "./chassis-groups";
import type { FanUnit } from "./fan-units";
import { mordelUnitPage } from "./mordel-list";
import { armoryAuthorHref, plainName } from "./solaris7-authors";

/** A version: its name, its designer ("" where the site names nobody) and where it is. */
export type OtherVersion = readonly [title: string, by: string, where: string];
export type VersionsDigest = Readonly<Record<string, readonly OtherVersion[]>>;

/** What the lists call an entry. One kept apart by its creator has no versions: it only shares a name. */
export function versionsKey({ chassis, type, mass, own }: ChassisGroup<FanUnit>): string | undefined {
  const key = `${plainName(chassis) || chassis}|${type}|${mass.replace(/,| t$/g, "")}`;
  return own === undefined && key in OTHER_VERSIONS ? key : undefined;
}
export const versionsDigest = (key: string): string => `list/versions-${String([...key].reduce((sum, c) => sum + (c.codePointAt(0) ?? 0), 0) % OTHER_VERSION_PARTS)}`;
export const versionsHref = (id: string): string => `${FAN_UNITS_PAGE}/versions?id=${encodeURIComponent(id)}`;

/** "356 other versions, by 153 designers" */
export function versionsWords(key: string): string {
  const [versions, people] = OTHER_VERSIONS[key] ?? [0, 0];
  return `${versions.toLocaleString("en-US")} other ${versions === 1 ? "version" : "versions"}${people === 0 ? "" : `, by ${people.toLocaleString("en-US")} ${people === 1 ? "designer" : "designers"}`}`;
}

/** Where a version is: a design on Mordel, an armory of the old Solaris7, a site we list, or a page of its own. */
export function versionPlace(where: string): { readonly site: string; readonly to?: string; readonly href?: string } {
  const [first = "", second = ""] = where.split(" ");
  if (where.startsWith("https://")) return { site: new URL(where).hostname.replace(/^www\./, ""), href: where };
  if (first === "lead") return { site: leadById(second)?.title ?? second, to: siteHref(second) };
  if (second !== "") return { site: "Mordel.net", href: mordelUnitPage({ unitType: first, id: Number(second) }) };
  return { site: `Solaris7 armory "${SOLARIS7_ARMORIES.find((row) => row[0] === first)?.[1] ?? first}"`, to: armoryAuthorHref(first) };
}
