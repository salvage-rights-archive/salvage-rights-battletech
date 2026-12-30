// What one person made on a site that many share: every design or work of theirs there, by name.
import { DigestStatus, ListPage, filterOptions, useDigest } from "@salvage-rights/shared";
import type { ListRow, ListSort } from "@salvage-rights/shared";
import { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import { CREATORS_PAGE, makerHref, siteHref } from "./archaeology";
import { CREATORS } from "./creators";
import type { Creator } from "./creators";
import { Namesakes } from "./CreatorPage";
import { copyOf } from "./forum";
import NotFound from "./NotFound";
import { MORDEL, SHARED_SITES, sameName, sharedDigest, sharedHref, sharedWork } from "./shared-sites";
import type { SharedSite, SharedWorks } from "./shared-sites";
import "../classic.scss";
import "./fan-tro.scss";

const BACK = { to: CREATORS_PAGE, label: "By creator" };
const SORTS: readonly ListSort[] = [
  { value: "name", label: "Name", by: (row) => row.name },
  { value: "tons", label: "Heaviest", by: (row) => Number(/^([\d.]+) tons/.exec(row.meta)?.[1]) || undefined, down: true },
];

function Works({ name, site, who }: { name: string; site: SharedSite; who: Creator }) {
  const { data, problem, retry } = useDigest<SharedWorks>(sharedDigest(site.id, name));
  const rows = useMemo<ListRow[]>(() => {
    const works = Object.entries(data ?? {}).find(([one]) => sameName(one, name))?.[1] ?? [];
    return works.map((work, i) => {
      const { title, kind, tons, href } = sharedWork(work);
      const copy = copyOf(work);
      const meta = tons === undefined ? kind : `${String(tons)} tons · ${kind}`;
      return { id: String(i), name: title, meta: copy === undefined ? meta : `${meta} · ${copy.words}`, ...(copy?.also === undefined ? {} : { also: copy.also }), ...(href === undefined ? {} : { href }), values: { kind: [kind] } };
    });
  }, [data, name]);
  const kinds = [...new Set(rows.flatMap((row) => row.values?.["kind"] ?? []))];
  const alone = who.sites.length === 1 && who.author === undefined && who.works.length === 0;
  return (
    <ListPage
      back={alone ? BACK : { to: makerHref(who.name), label: who.name }}
      title={`${name} on ${site.title}`}
      line={site.id === MORDEL ? "Each design opens on Mordel, which holds it. The import page brings it into the app with your own key." : "What the site shows as theirs."}
      searchLabel="Search by name"
      noun={site.id === MORDEL ? ["design", "designs"] : ["work", "works"]}
      rows={rows}
      filters={kinds.length > 1 ? [{ id: "kind", label: "Kind", all: "Every kind", options: filterOptions(rows, "kind", kinds) }] : []}
      sorts={site.id === MORDEL ? SORTS : []}
      status={data === undefined ? <DigestStatus what="the list of their works" problem={problem} retry={retry} /> : undefined}
      about={
        <>
          {who.proof !== undefined && <p>{`One person: ${who.proof}`}</p>}
          {who.namesakes.length > 0 && <Namesakes who={who} />}
          {site.id === MORDEL ? (
          <p>From our saved copy of Mordel&apos;s list, so designs added there since are missing. Those that were first on Solaris7 are on this creator&apos;s Solaris7 page.</p>
        ) : (
          <p>
            Read from saved copies of <Link to={siteHref(site.id)}>{site.title}</Link>. A work is listed under the name that posted or signed it there.
          </p>
        )}
        </>
      }
    />
  );
}

export default function MakerWorksPage() {
  const [params] = useSearchParams();
  const name = params.get("name");
  const site = SHARED_SITES.find((one) => one.id === params.get("site"));
  const who = name === null || site === undefined ? undefined : CREATORS.find((one) => one.sites.some(({ to }) => to === sharedHref(site.id, name)));
  return name !== null && site !== undefined && who !== undefined ? <Works key={`${site.id} ${name}`} name={name} site={site} who={who} /> : <NotFound back={BACK} what="creator" />;
}
