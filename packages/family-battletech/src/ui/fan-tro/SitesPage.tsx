// The fan sites we found: those whose work is in the app, those saved but not built yet, and live fiction sites we only link to. The list opens by name;
// a search looks at the names, the status, the kinds of work and, once they have arrived, the titles of the works on each site.
import { ListPage, filterOptions, missingSiteUrl, useAddressSearch, useDigest } from "@salvage-rights/shared";
import type { ListRow, ListSort } from "@salvage-rights/shared";
import { useMemo } from "react";
import { LEAD_KINDS } from "../../data/archaeology-leads";
import { SITE_STATES } from "../../data/site-status";
import { FAN_TRO_HOME } from "./archaeology";
import { FOUND, IMPORTABLE, IN_APP, LINKED, NOT_BUILT, SITE_ROWS, siteDate, siteStateOrder, siteWorks } from "./fan-lists";
import { leadTotals, totalLine } from "./site-counts";
import { MarkKey } from "./WiringMark";
import "../classic.scss";
import "./fan-tro.scss";

const FILTERS = [
  { id: "status", label: "Status", all: "Any status", options: filterOptions(SITE_ROWS, "status", SITE_STATES) },
  { id: "kind", label: "Sites with", all: "Any work", options: filterOptions(SITE_ROWS, "kind", LEAD_KINDS) },
  { id: "state", label: "In the app", all: "All sites", options: filterOptions(SITE_ROWS, "state", [IN_APP, IMPORTABLE, FOUND, LINKED]) },
];
const SORTS: readonly ListSort[] = [
  { value: "name", label: "Name", by: (row) => row.name },
  { value: "newest", label: "Newest update", by: siteDate, down: true },
  { value: "oldest", label: "Oldest update", by: siteDate },
  { value: "status", label: "Status", by: siteStateOrder },
  { value: "works", label: "Most works", by: siteWorks, down: true },
];

/** The titles of every lead's works, a line each, by the lead's id with - for _. */
export const SITE_TITLES_DIGEST = "list/site-titles";
type SiteTitles = Readonly<Record<string, string>>;

function MissingSite({ sought }: { sought: string }) {
  return (
    <p>
      {sought === "" ? "Do you know a site we are missing? " : `Is a site for “${sought}” missing here? `}
      <a href={missingSiteUrl(sought)} target="_blank" rel="noreferrer">
        Ask us to add it
      </a>
      . The form is on GitHub, needs a free account there, and is public.
    </p>
  );
}

export default function SitesPage() {
  const searching = (useAddressSearch().params.get("q") ?? "").trim() !== "";
  // Fetched at the first search only: the list itself needs none of it.
  const { data: titles, problem } = useDigest<SiteTitles>(searching ? SITE_TITLES_DIGEST : undefined);
  const rows = useMemo(
    (): readonly ListRow[] => (titles === undefined ? SITE_ROWS : SITE_ROWS.map((row) => ({ ...row, search: `${row.search ?? ""} ${titles[row.id.replaceAll("_", "-")] ?? ""}` }))),
    [titles],
  );
  return (
    <ListPage
      back={{ to: FAN_TRO_HOME, label: "Fan TROs" }}
      title="Recovered sites"
      line="Fan sites we found, live and long gone, each kept apart under its own name."
      searchLabel="Search by name, content or status"
      noun={["site", "sites"]}
      rows={rows}
      filters={FILTERS}
      sorts={SORTS}
      status={searching && titles === undefined ? <p>{problem === undefined ? "Loading the titles of each site's works." : "The titles of the works could not be loaded, so only names, status and kinds of work are searched."}</p> : undefined}
      whenNone={(sought) => (searching && titles === undefined && problem === undefined ? undefined : <MissingSite sought={sought} />)}
      about={
        <>
          <p>Open a site to see who posted its work, when, and what was saved. Archived for provenance: the rules, designs and text remain their authors&apos;.</p>
          <p>
            Live: online and changed since the start of 2025, or still kept up. Stale: online, with nothing new since. Dead: gone, and only saved copies are left. We looked in December 2026. The last update is the newest date a site or its files give; where a
            dead site gives none, we give the day of its last saved copy, and a site with neither has no date and is sorted last.
          </p>
          <p>{`Not built yet: ${totalLine(leadTotals(NOT_BUILT))}`}</p>
          <MissingSite sought="" />
          <MarkKey />
        </>
      }
    />
  );
}
