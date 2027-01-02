// Every printable model in one place: search, tick, and take the ticked ones as one zip. Each file can be had by itself too.
import { Back, clampPage, filterOptions, filterRows, searchWords, useAddressSearch } from "@salvage-rights/shared";
import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useWide } from "../frame/useWide";
import { downloadBlob } from "../storage";
import { FAN_TRO_HOME } from "./archaeology";
import { PRINT_ROWS, bytesOf, filesOf, partsOf, zipPrintFiles } from "./print-files";
import type { SizeChoice } from "./print-files";
import { measure, printFile, sizeName } from "./unit-drawings";
import "../classic.scss";
import "./fan-tro.scss";

const KINDS = filterOptions(PRINT_ROWS, "kind", ["'Mechs", "Vehicles", "Fighters", "Transforming units", "Ships", "Battle armor", "ProtoMechs"]);
const CHOICES: readonly { readonly value: SizeChoice; readonly name: string }[] = [
  { value: "mini", name: "Minis" },
  { value: "display", name: "Display models, large DropShips" },
  { value: "both", name: "Both sizes" },
];
const WIDE_ROWS = 20;
const PHONE_ROWS = 6;
const NONE: ReadonlySet<string> = new Set();
/** What was ticked, so that a look at a unit's own page does not lose it. It goes when the app is closed. */
let kept = NONE;

const files = (n: number): string => `${n.toLocaleString("en-US")} ${n === 1 ? "file" : "files"}`;
const megabytes = (bytes: number): string => `${bytes < 10_000_000 ? (bytes / 1_000_000).toFixed(1) : Math.round(bytes / 1_000_000).toLocaleString("en-US")} MB`;

/** The size of every file, once it is here. Without it the page works and names no sizes. */
function useSizes(): Readonly<Record<string, number>> | undefined {
  const [sizes, setSizes] = useState<Readonly<Record<string, number>>>();
  useEffect(() => {
    let open = true;
    import("../../artwork/print-sizes").then(({ PRINT_SIZES }) => { if (open) setSizes(PRINT_SIZES); }).catch(() => undefined);
    return () => { open = false; };
  }, []);
  return sizes;
}

type Job = { readonly state: "running"; readonly done: number; readonly of: number } | { readonly state: "failed" } | { readonly state: "saved"; readonly of: number };

export default function PrintPage() {
  const id = useId();
  const { pathname, search } = useLocation();
  const { params, text, set } = useAddressSearch();
  const wide = useWide();
  const sizes = useSizes();
  const [ticked, setTicked] = useState(kept);
  const [job, setJob] = useState<Job>();
  const running = useRef<AbortController>(undefined);
  useEffect(() => () => {
    running.current?.abort();
    running.current = undefined;
  }, []);

  const choice = CHOICES.find(({ value }) => value === params.get("size"))?.value ?? "mini";
  const kind = KINDS.find(({ value }) => value === params.get("kind"))?.value ?? "";
  const found = filterRows(PRINT_ROWS, searchWords(params.get("q") ?? ""), { kind });
  const perPage = wide ? WIDE_ROWS : PHONE_ROWS;
  const pages = Math.max(1, Math.ceil(found.length / perPage));
  const page = clampPage(params.get("p"), pages);
  const chosen = PRINT_ROWS.filter((row) => ticked.has(row.id));
  const count = chosen.reduce((sum, row) => sum + filesOf(row, choice).length, 0);
  const bytes = bytesOf(chosen, choice, sizes);
  const allTicked = found.length > 0 && found.every((row) => ticked.has(row.id));

  const tick = (ids: readonly string[], on: boolean) => {
    const next = new Set(ticked);
    for (const one of ids) {
      if (on) next.add(one);
      else next.delete(one);
    }
    kept = next;
    setTicked(next);
    if (job?.state !== "running") setJob(undefined);
  };
  const turn = (to: number) => { set({ p: to === 1 ? "" : String(to) }); };

  const download = async () => {
    const leave = new AbortController();
    running.current = leave;
    setJob({ state: "running", done: 0, of: count });
    try {
      const zip = await zipPrintFiles(chosen, choice, leave, (done) => { setJob({ state: "running", done, of: count }); });
      if (leave.signal.aborted) return;
      downloadBlob("salvage-rights-print-files.zip", zip);
      setJob({ state: "saved", of: count });
    } catch {
      if (running.current === leave) setJob({ state: "failed" });
    }
  };
  const cancel = () => {
    running.current?.abort();
    running.current = undefined;
    setJob(undefined);
  };

  const busy = job?.state === "running";
  const said =
    job?.state === "running"
      ? `Getting the files: ${String(job.done)} of ${String(job.of)}. Keep this page open.`
      : job?.state === "failed"
        ? "A file could not be fetched, so there is no zip. Check your connection and try again."
        : job?.state === "saved"
          ? `The zip is made, with ${files(job.of)} in it. Look in your downloads.`
          : count === 0
            ? chosen.length === 0 ? "Tick the models you want." : "What you ticked has no file in this size."
            : `${files(count)} ticked${bytes === undefined ? "" : `, ${megabytes(bytes)} to fetch`}.`;

  return (
    <div className="sr-page sr-listpage ft-print">
      <Back to={FAN_TRO_HOME} label="Fan TROs" />
      <h1>3D print files</h1>
      <div className="sr-list__controls">
        <div className="sr-list__search">
          <label htmlFor={`${id}q`}>Search by unit or designer</label>
          <input id={`${id}q`} type="search" autoComplete="off" value={text} onChange={(event) => { set({ q: event.target.value, p: "" }); }} />
        </div>
        <div className="sr-list__filter">
          <label htmlFor={`${id}kind`}>Type</label>
          <select id={`${id}kind`} value={kind} onChange={(event) => { set({ kind: event.target.value, p: "" }); }}>
            <option value="">All types</option>
            {KINDS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>
      <section className="ft-print__zip" aria-label="Download as one zip">
        <div className="sr-list__filter">
          <label htmlFor={`${id}size`}>Size in the zip</label>
          <select id={`${id}size`} value={choice} disabled={busy} onChange={(event) => { setJob(undefined); set({ size: event.target.value === "mini" ? "" : event.target.value }); }}>
            {CHOICES.map(({ value, name }) => (
              <option key={value} value={value}>{name}</option>
            ))}
          </select>
        </div>
        <button type="button" className="sr-button sr-button--secondary" disabled={busy || found.length === 0} onClick={() => { tick(found.map((row) => row.id), !allTicked); }}>
          {allTicked ? `Untick these ${String(found.length)}` : `Tick all ${String(found.length)}`}
        </button>
        {ticked.size > 0 && !busy && (
          <button type="button" className="sr-button sr-button--secondary" onClick={() => { tick([...ticked], false); }}>
            Clear
          </button>
        )}
        {busy ? (
          <button type="button" className="sr-button" onClick={cancel}>Cancel</button>
        ) : (
          <button type="button" className="sr-button" disabled={count === 0} onClick={() => { void download(); }}>Download zip</button>
        )}
        <p role="status">{said}</p>
      </section>
      {found.length === 0 ? (
        <p>No model matches.</p>
      ) : (
        <ul className="ft-print__rows" aria-label="Models">
          {found.slice((page - 1) * perPage, page * perPage).map((row) => (
            <li key={row.id}>
              <label className="ft-print__tick">
                <input type="checkbox" aria-label={row.name} checked={ticked.has(row.id)} disabled={busy} onChange={(event) => { tick([row.id], event.target.checked); }} />
              </label>
              <span className="ft-print__what">
                <Link to={row.to} state={{ from: `${pathname}${search}`, label: "3D print files" }}>{row.name}</Link> <span>{row.meta}</span>
              </span>
              {filesOf(row, "both").map(({ size, mm }) => {
                const { name, url } = printFile(row.file, size, row.parts);
                return (
                  <a key={size} href={url} download aria-label={`${row.name}: ${sizeName(size, row.parts, row.stands)}, ${measure(mm, size, partsOf(row, size), row.kit, row.stands)}, zipped STL${sizes?.[name] === undefined ? "" : `, ${megabytes(sizes[name])}`}`}>
                    {sizeName(size, row.parts, row.stands)} <span>{row.kit === undefined ? `${String(mm)} mm` : `${String(partsOf(row, size))} ${partsOf(row, size) === 1 ? "part" : "parts"}`}</span>
                  </a>
                );
              })}
            </li>
          ))}
        </ul>
      )}
      {pages > 1 && (
        <nav className="sr-pager" aria-label="Pages of the list">
          <button type="button" className="sr-button sr-button--secondary" aria-label="Previous page" disabled={page === 1} onClick={() => { turn(page - 1); }}>Previous</button>
          <span>{`${String(page)} of ${String(pages)}`}</span>
          <button type="button" className="sr-button sr-button--secondary" aria-label="Next page" disabled={page === pages} onClick={() => { turn(page + 1); }}>Next</button>
        </nav>
      )}
      <details className="sr-about">
        <summary>About these files</summary>
        <div className="sr-about__body">
          <p>
            Each unit is the idea and original design of the person named with it. The 3D models are new work of the Salvage Rights Archive Team, as STL files, each in a small zip. A mini
            stands on a 32 mm hex base for the map, a display model on one of 116 mm. The heights include the base.
          </p>
          <p>
            A DropShip comes in AeroTech size, on the 32 mm base, and in BattleMech size (1:285), to stand beside the &apos;Mechs. The large one is cut into parts for a 220 x 220 mm printer
            bed, with dowels to join them and a guide in its zip. Most designs give no size, so we worked it out from the ship&apos;s tonnage.
          </p>
          <p>
            There is no full model of an official unit here. For a fan version of one we give only the parts that differ, where we have made them, to put on the official miniature. The size
            named is the length of the miniature they fit: scale them if yours is longer or shorter. A ship that cannot land has no BattleMech size.
          </p>
          <p>The front edge of the base has the make and model, and the underside names the team and the unit&apos;s designer.</p>
          <p>Nobody has test-printed them yet. Print the minis in resin, and add supports under the arms, the guns and other parts that hang free.</p>
        </div>
      </details>
    </div>
  );
}
