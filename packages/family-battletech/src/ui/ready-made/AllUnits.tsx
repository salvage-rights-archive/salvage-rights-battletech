// "Every unit" on the Ready-made part of the Workshop's pages: all official and fan-made units of one kind that the edition on show can build, narrowed by era,
// tech base, rules level and maker. An official unit opens from its file in the Dig Digests, or by the import page where mordel.net has it; a fan-made one opens on its own page.
import { useId, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Link, useSearchParams } from "react-router";
import { clampPage, loadDigest, digestProblem, searchWords, useDigest } from "@salvage-rights/shared";
import { RULES_LEVELS } from "../../data/chassis";
import type { RulesLevel } from "../../data/chassis";
import { ERAS, eraLabel } from "../../data/editions";
import { classicTypeRow } from "../classicTypes";
import type { ClassicType } from "../classicTypes";
import ModelPicker from "../fan-tro/ModelPicker";
import { designerOf } from "../fan-tro/fan-units";
import { mordelImportHref, mordelUnitPage, mulPage } from "../fan-tro/mordel-list";
import { TECH_NAMES, chassisCount, findReady, readyEntries, readyMadeId } from "./all-units";
import type { ReadyEntry, ReadyMadeDigest, ReadyModel } from "./all-units";

export interface AllUnitsProps {
  readonly type: ClassicType;
  /** The edition the units have to fit. */
  readonly edition: string;
  readonly editionName: string;
  /** Whether that edition has rules levels and eras to choose by. */
  readonly levels: boolean;
  readonly eras: boolean;
  /** Takes the file of an official unit the way the page takes one picked by the player, and marks it OFFICIAL with the book that printed it. */
  readonly onFile: (file: File, book: string) => Promise<void> | void;
}

const SIZE = 20;
const MADE = [["official", "Official"], ["fan", "Fan-made"]] as const;

function Choice({ label, all, options, value, onChange }: { label: string; all: string; options: readonly (readonly [string, string])[]; value: string; onChange: (value: string) => void }) {
  const id = useId();
  return (
    <div className="bt-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => { onChange(event.target.value); }}>
        <option value="">{all}</option>
        {options.map(([option, name]) => (
          <option key={option} value={option}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}

const bookPage = ({ book, page }: { readonly book: string; readonly page?: number }): string => (page === undefined ? book : `${book}, p. ${String(page)}`);
const metaOf = (entry: ReadyEntry, model: ReadyModel): string =>
  [
    entry.kind,
    entry.mass,
    TECH_NAMES.find(([tech]) => tech === model.tech)?.[1] ?? "",
    model.year === undefined ? "" : String(model.year),
    model.level === undefined ? "" : (RULES_LEVELS[model.level]?.label ?? ""),
    model.source.official ? bookPage(model.source) : [model.source.fan.maker, designerOf(model.source.fan) ?? ""].filter((text, at, all) => text !== "" && all.indexOf(text) === at).join(", "),
  ]
    .filter((text) => text !== "")
    .join(" · ");

function Row({ entry, busy, onOpen }: { entry: ReadyEntry; busy: boolean; onOpen: (model: ReadyModel) => void }) {
  const [picked, setPicked] = useState<string>();
  const model = entry.models.find(({ key }) => key === picked) ?? entry.models.find(({ key }) => key === entry.first) ?? entry.models[0];
  if (model === undefined) return null;
  const { source } = model;
  let actions: ReactNode;
  if (!source.official)
    actions = (
      <>
        <Link className="bt-button" to={source.fan.editor} aria-label={`Open ${model.name}`}>
          Open
        </Link>
        {source.fan.sheet !== undefined && (
          <Link className="bt-button bt-button--secondary" to={source.fan.sheet} aria-label={`${model.name}: Record sheet`}>
            Record sheet
          </Link>
        )}
      </>
    );
  else if (source.mordel !== undefined)
    actions = (
      <>
        <Link className="bt-button" to={mordelImportHref(source.mordel)} aria-label={`Import from Mordel: ${model.name}`}>
          Import from Mordel
        </Link>
        <a className="bt-button bt-button--secondary" href={mordelUnitPage(source.mordel)} target="_blank" rel="noreferrer" aria-label={`${model.name} on mordel.net`}>
          mordel.net
        </a>
      </>
    );
  else
    actions = (
      <button type="button" className="bt-button" disabled={busy} aria-label={`Open ${model.name}`} onClick={() => { onOpen(model); }}>
        Open
      </button>
    );
  const sure = source.official && (source.mul || source.book !== "" || model.base === true);
  return (
    <li className="bt-ready__row">
      <span className="bt-row__text">
        <strong>{model.name}</strong>
        {source.official ? (sure ? ", OFFICIAL" : ", on mordel.net's official list; we found no Master Unit List number for it") : ", Fan-made, not OFFICIAL"}
        <br />
        {metaOf(entry, model)}
        {source.official && source.file !== undefined && (
          <>
            <br />
            <span className="bt-hint">{source.page === undefined ? "File from MegaMek Data" : `Written by us from the book.${source.note === undefined ? "" : ` ${source.note}`}`}</span>
          </>
        )}
      </span>
      <span className="bt-row__actions">
        {actions}
        {source.official && source.mul && (
          <a className="bt-button bt-button--secondary" href={mulPage(model.name)} target="_blank" rel="noreferrer" aria-label={`MUL page of ${model.name}`}>
            MUL
          </a>
        )}
      </span>
      {entry.models.length > 1 && <ModelPicker chassis={entry.name} word={entry.word} options={entry.models.map(({ key, label }) => ({ id: key, label }))} value={model.key} onChange={setPicked} />}
    </li>
  );
}

export default function AllUnits({ type, edition, editionName, levels, eras, onFile }: AllUnitsProps) {
  const { lower } = classicTypeRow(type);
  const id = useId();
  const { data, problem, retry } = useDigest<ReadyMadeDigest>(readyMadeId(type));
  const entries = useMemo(() => (data === undefined ? [] : readyEntries(type, data)), [type, data]);
  const [query, setQuery] = useState("");
  const [era, setEra] = useState("");
  const [tech, setTech] = useState("");
  const [level, setLevel] = useState("");
  // "made=official" in the address opens the list on the official units.
  const [params] = useSearchParams();
  const [made, setMade] = useState<string>(() => MADE.find(([one]) => one === params.get("made"))?.[0] ?? "");
  const [asked, setAsked] = useState(1);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState("");
  const found = useMemo(
    () =>
      findReady(entries, {
        words: searchWords(query),
        edition,
        ...(eras && era !== "" ? { era: ERAS.find((row) => row.id === era) } : {}),
        ...(tech === "" ? {} : { tech }),
        ...(levels && level !== "" ? { level: level as RulesLevel } : {}),
        ...(made === "" ? {} : { made }),
      }),
    [entries, query, edition, era, eras, tech, level, levels, made],
  );
  const pages = Math.max(1, Math.ceil(found.length / SIZE));
  const chassis = chassisCount(found);
  const page = clampPage(String(asked), pages);
  const from1 = (set: (value: string) => void) => (value: string) => {
    set(value);
    setAsked(1);
  };
  const open = async (model: ReadyModel) => {
    if (!model.source.official || model.source.file === undefined) return;
    const { digest, key } = model.source.file;
    setBusy(true);
    setFailed("");
    try {
      const text = (await loadDigest<Record<string, string>>(digest))[key];
      if (text === undefined) throw new Error("no such unit");
      await onFile(new File([text], type === "mech" ? "unit.mtf" : "unit.blk", { type: "text/plain" }), model.source.book);
    } catch (error) {
      setFailed(digestProblem(error) ?? "We could not open that unit. Try again.");
    } finally {
      setBusy(false);
    }
  };
  const models = found.reduce((sum, entry) => sum + entry.models.filter((model) => model.base !== true).length, 0);

  return (
    <section className="bt-section bt-every" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{`Every official and fan-made unit: ${lower}`}</h2>
      <p>{`These are the ${lower} that ${editionName} has the parts for.`}</p>
      {problem !== undefined ? (
        <>
          <p role="alert" className="bt-problem">
            {problem}
          </p>
          <button type="button" className="bt-button" onClick={retry}>
            Try again
          </button>
        </>
      ) : data === undefined ? (
        <p role="status">Loading the list…</p>
      ) : (
        <>
          <div className="bt-field">
            <label htmlFor={`${id}-search`}>{`Search every unit: ${lower}`}</label>
            <input id={`${id}-search`} type="search" autoComplete="off" value={query} onChange={(event) => { from1(setQuery)(event.target.value); }} />
          </div>
          <div className="bt-ready__filters">
          <div className="bt-grid">
            {eras && <Choice label="In service by the end of" all="Any era" options={ERAS.map((row) => [row.id, eraLabel(row)] as const)} value={era} onChange={from1(setEra)} />}
            <Choice label="Tech base" all="Any tech base" options={TECH_NAMES} value={tech} onChange={from1(setTech)} />
            {levels && <Choice label="Rules level, up to" all="Any rules level" options={RULES_LEVELS.map((row) => [row.id, row.label] as const)} value={level} onChange={from1(setLevel)} />}
            <Choice label="Made by" all="Official and fan-made" options={MADE} value={made} onChange={from1(setMade)} />
          </div>
          </div>
          <div role="alert" className="bt-problem">
            {failed}
          </div>
          <p role="status">
            {found.length === 0
              ? `No unit fits all of that under ${editionName}.`
              : `${models.toLocaleString("en-US")} ${models === 1 ? "unit" : "units"} of ${chassis.toLocaleString("en-US")} ${chassis === 1 ? "chassis" : "different chassis"}.${pages > 1 ? ` Page ${String(page)} of ${String(pages)}.` : ""}`}
          </p>
          <ul className="bt-list" aria-label={`Every unit: ${lower}`}>
            {found.slice((page - 1) * SIZE, page * SIZE).map((entry) => (
              <Row key={`${entry.key}|${entry.first ?? ""}`} entry={entry} busy={busy} onOpen={(model) => void open(model)} />
            ))}
          </ul>
          {pages > 1 && (
            <nav className="sr-pager" aria-label={`Pages of every unit: ${lower}`}>
              <button type="button" className="sr-button sr-button--secondary" aria-label="Previous page of units" disabled={page === 1} onClick={() => { setAsked(page - 1); }}>
                Previous
              </button>
              <button type="button" className="sr-button" aria-label="Next page of units" disabled={page === pages} onClick={() => { setAsked(page + 1); }}>
                Next
              </button>
            </nav>
          )}
          <p className="bt-hint">
            {classicTypeRow(type).mordel.length > 0 && "An official unit that mordel.net has is imported from there with your own Mordel key; the others open here. "}
            A fan-made unit opens under the rules it was built for; copy it to another edition in its editor. An official unit with a page number was checked against that page, and we wrote its file ourselves. The other files, and the years and source books of the list, come from{" "}
            <a href="https://github.com/MegaMek/mm-data" target="_blank" rel="noreferrer">
              MegaMek Data
            </a>{" "}
            by the MegaMek Team, under{" "}
            <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
              CC BY-NC-SA 4.0
            </a>
            ; we removed the write-ups from its files and worked out the rules levels and editions ourselves.
          </p>
        </>
      )}
    </section>
  );
}
