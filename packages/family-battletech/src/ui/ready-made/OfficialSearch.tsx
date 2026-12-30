// The search box of the import page: official units by name, from the same list as the Ready-made part. Picking one that mordel.net has imports its Classic design and its Alpha
// Strike card together; the list itself is a digest, asked for when the player starts to type.
import { useId, useMemo, useState } from "react";
import { Link } from "react-router";
import { searchWords, useDigest } from "@salvage-rights/shared";
import { classicTypeRow, homeHref } from "../classicTypes";
import type { ClassicType } from "../classicTypes";
import { mordelUnitPage, mulPage } from "../fan-tro/mordel-list";
import { officialModels, readyMadeId } from "./all-units";
import type { ReadyMadeDigest } from "./all-units";

const MOST = 20;

export default function OfficialSearch({ type, busy, onPick }: { type: ClassicType; busy: boolean; onPick: (unitType: string, id: number) => void }) {
  const { one, lower } = classicTypeRow(type);
  const id = useId();
  const [query, setQuery] = useState("");
  const words = searchWords(query);
  const { data, problem, retry } = useDigest<ReadyMadeDigest>(words.length === 0 ? undefined : readyMadeId(type));
  const all = useMemo(() => (data === undefined ? [] : officialModels(data)), [data]);
  const found = words.length === 0 ? [] : all.filter(({ model }) => words.every((word) => model.name.toLowerCase().includes(word)));
  return (
    <section className="bt-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{`Find an official ${one} by name`}</h2>
      <p className="bt-hint">Its Classic design and its Alpha Strike card are imported together, and both are saved on this device.</p>
      <div className="bt-field">
        <label htmlFor={`${id}-search`}>{`Search official ${lower}`}</label>
        <input id={`${id}-search`} type="search" autoComplete="off" value={query} onChange={(event) => { setQuery(event.target.value); }} />
      </div>
      {problem !== undefined && (
        <>
          <p role="alert" className="bt-problem">
            {problem}
          </p>
          <button type="button" className="bt-button" onClick={retry}>
            Try again
          </button>
        </>
      )}
      <p role="status">
        {words.length === 0 || problem !== undefined
          ? ""
          : data === undefined
            ? "Loading the list…"
            : found.length === 0
              ? "No official unit has that name."
              : found.length > MOST
                ? `${String(found.length)} units match; the first ${String(MOST)} are shown. Add a word to narrow it.`
                : `${String(found.length)} ${found.length === 1 ? "unit matches" : "units match"}.`}
      </p>
      {found.length > 0 && (
        <ul className="bt-list" aria-label={`Official ${lower} found`}>
          {found.slice(0, MOST).map(({ model, tons, mordel, mul }) => (
            <li key={model.key} className="bt-row">
              <span className="bt-row__text">
                <strong>{model.name}</strong>
                {[tons === null ? "" : `${String(tons)} tons`, model.year === undefined ? "" : String(model.year)].filter((text) => text !== "").map((text) => `, ${text}`).join("")}
              </span>
              <span className="bt-row__actions">
                {mordel === undefined ? (
                  <Link className="bt-button" to={`${homeHref(type)}${type === "mech" ? "?" : "&"}tab=ready`} aria-label={`${model.name}: find it under Ready-made`}>
                    Under Ready-made
                  </Link>
                ) : (
                  <>
                    <button type="button" className="bt-button" disabled={busy} aria-label={`Import ${model.name}`} onClick={() => { onPick(mordel.unitType, mordel.id); }}>
                      Import
                    </button>
                    <a className="bt-button bt-button--secondary" href={mordelUnitPage(mordel)} target="_blank" rel="noreferrer" aria-label={`${model.name} on mordel.net`}>
                      mordel.net
                    </a>
                  </>
                )}
                {mul && (
                  <a className="bt-button bt-button--secondary" href={mulPage(model.name)} target="_blank" rel="noreferrer" aria-label={`MUL page of ${model.name}`}>
                    MUL
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
