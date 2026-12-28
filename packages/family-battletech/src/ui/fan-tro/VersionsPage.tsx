// The other fan-made versions of a chassis: every one we know of that the app does not hold, with its designer and a link to where it is.
import { DigestStatus, ListPage, useDigest } from "@salvage-rights/shared";
import type { ListRow, ListSort } from "@salvage-rights/shared";
import { useMemo } from "react";
import { useSearchParams } from "react-router";
import { FAN_UNITS_PAGE, unitHref } from "./archaeology";
import { UNIT_ROWS } from "./fan-lists";
import { entryName } from "./fan-units";
import NotFound from "./NotFound";
import { versionPlace, versionsDigest, versionsKey, versionsWords } from "./other-versions";
import type { VersionsDigest } from "./other-versions";
import "../classic.scss";
import "./fan-tro.scss";

const SORTS: readonly ListSort[] = [
  { value: "name", label: "Name", by: (row) => row.name },
  { value: "designer", label: "Designer", by: (row) => row.values?.["designer"]?.[0] },
];

function Versions({ id, digest, name }: { id: string; digest: string; name: string }) {
  const { data, problem, retry } = useDigest<VersionsDigest>(versionsDigest(digest));
  const rows = useMemo<ListRow[]>(
    () =>
      (data?.[digest] ?? []).map(([title, by, where], i) => {
        const { site, ...link } = versionPlace(where);
        return { id: String(i), name: title, meta: `${by === "" ? "Designer not named" : `Designer: ${by}`} · ${site}`, ...link, ...(by === "" ? {} : { values: { designer: [by] } }) };
      }),
    [data, digest],
  );
  return (
    <ListPage
      back={{ to: unitHref(id), label: name }}
      title={`Other versions of the ${name}`}
      line={`${versionsWords(digest)}. Each opens where we found it.`}
      searchLabel="Search by name or designer"
      noun={["version", "versions"]}
      rows={rows}
      sorts={SORTS}
      status={data === undefined ? <DigestStatus what="the list of versions" problem={problem} retry={retry} /> : undefined}
      about={
        <p>
          Fan-made designs of the same chassis and tonnage that are not built in the app. Those on Mordel come from our saved copy of its list, so newer ones are missing, and the import page
          brings one into the app with your own key. Of many in the old Solaris7 armories only the name was saved.
        </p>
      }
    />
  );
}

export default function VersionsPage() {
  const [params] = useSearchParams();
  const id = params.get("id");
  const group = UNIT_ROWS.find((row) => row.group.models.some((unit) => unit.id === id))?.group;
  const digest = group === undefined ? undefined : versionsKey(group);
  return id !== null && group !== undefined && digest !== undefined ? <Versions key={digest} id={id} digest={digest} name={entryName(group)} /> : <NotFound back={{ to: FAN_UNITS_PAGE, label: "Fan units" }} what="unit" />;
}
