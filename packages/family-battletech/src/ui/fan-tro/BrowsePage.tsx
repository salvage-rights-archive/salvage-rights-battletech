// A long list browsed by type, by source or by creator: groups, kinds and a search over all of them. Every choice is in the address, so Back returns to
// it and a link can be shared. The Fan units, the Fan equipment and the Personnel gear are such lists.
import { useId, useMemo } from "react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { clampPage, filterRows, searchWords, useAddressSearch } from "@salvage-rights/shared";
import { useWide } from "../frame/useWide";
import { NOT_KNOWN } from "./browse";
import type { BrowseFilter, BrowseGroup, BrowseRow, BrowseSort } from "./browse";
import "../classic.scss";
import "./fan-tro.scss";

const ROWS_SHOWN = 10;
const NAMES_SHOWN = 24;
/** The address's word for every group at once. */
const EVERY = "all";
const number = (n: number): string => n.toLocaleString("en-US");

interface Props<Row extends BrowseRow> {
  readonly title: string;
  readonly rows: readonly Row[];
  readonly groups: readonly BrowseGroup[];
  readonly noun: readonly [one: string, many: string];
  readonly searchLabel: string;
  readonly filters: readonly BrowseFilter<Row>[];
  readonly sorts?: readonly BrowseSort<Row>[];
  /** The one kind that has the filters and the orders. Absent: every kind. */
  readonly filtersOf?: string;
  readonly page: string;
  /** It has a button for every group at once. */
  readonly everyGroup?: boolean;
  /** The browse modes it has. Absent: all three. */
  readonly modes?: readonly Mode[];
  /** Where a row leads. `fits` tells whether the layout with this place in the filters' order is what the filters ask for. */
  readonly toOf?: (row: Row, words: readonly string[], fits: (layout: number) => boolean) => string | undefined;
  /** Under the search box: that more rows are on their way, or why they are not. */
  readonly loading?: ReactNode;
  /** The address of a picture of a kind, shown beside the buttons on a wide screen. It is decoration. */
  readonly pictureOf?: (kind: string) => string | undefined;
  readonly about: ReactNode;
}

type Mode = "type" | "source" | "creator";
const MODES: readonly { readonly id: Mode; readonly name: string }[] = [
  { id: "type", name: "By type" },
  { id: "source", name: "By source" },
  { id: "creator", name: "By creator" },
];
/** Who each list of names is of: the address's word for a name, and the names a row is under. */
const NAMES = {
  source: { param: "maker", one: "source", many: "sources", of: (row: BrowseRow) => row.makers },
  creator: { param: "creator", one: "creator", many: "creators", of: (row: BrowseRow) => row.designers },
} as const;

/** How many rows each value has. */
function tally<T>(rows: readonly BrowseRow[], valuesOf: (row: BrowseRow) => readonly T[]): Map<T, number> {
  const counts = new Map<T, number>();
  for (const row of rows) for (const value of valuesOf(row)) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
}
interface Choice {
  readonly value: string;
  readonly name: string;
  readonly count?: number;
  readonly group?: string;
}
/** One choice of a few: a row of buttons where there is room for it, else a picker. */
function Choices({ label, choices, chosen, onChoose, buttons, minor = false, all }: { label: string; choices: readonly Choice[]; chosen: string; onChoose: (value: string) => void; buttons: boolean; minor?: boolean; all?: string }) {
  if (!buttons) return <Picker label={label} choices={choices} chosen={chosen} onChoose={onChoose} all={all} />;
  return (
    <div role="group" aria-label={label} className={minor ? "ft-choices ft-choices--minor" : "ft-choices"}>
      {choices.map(({ value, name, count }) => (
        <button key={value} type="button" aria-pressed={value === chosen} onClick={() => { onChoose(value === chosen && all !== undefined ? "" : value); }}>
          {name}
          {count !== undefined && <span> {number(count)}</span>}
        </button>
      ))}
    </div>
  );
}
function Picker({ label, choices, chosen, onChoose, all }: { label: string; choices: readonly Choice[]; chosen: string; onChoose: (value: string) => void; all?: string | undefined }) {
  const id = useId();
  const options = (group: string | undefined) =>
    choices.filter((one) => one.group === group).map(({ value, name, count }) => (
      <option key={value} value={value}>
        {count === undefined ? name : `${name} (${number(count)})`}
      </option>
    ));
  return (
    <div className="sr-list__filter">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={chosen} onChange={(event) => { onChoose(event.target.value); }}>
        {(all !== undefined || chosen === "") && <option value="">{all ?? "All"}</option>}
        {options(undefined)}
        {[...new Set(choices.flatMap((one) => one.group ?? []))].map((group) => (
          <optgroup key={group} label={group}>
            {options(group)}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

/** Boxes to tick, folded under a field that looks like a picker. What is ticked is one word of the address, its values apart by "+". */
function Boxes({ label, choices, chosen, onChoose }: { label: string; choices: readonly Choice[]; chosen: readonly string[]; onChoose: (value: string) => void }) {
  return (
    <div className="sr-list__filter ft-boxes">
      <span aria-hidden="true">{label}</span>
      <details>
        <summary aria-label={`${label}: ${chosen.length === 0 ? "any" : `${String(chosen.length)} ticked`}`}>{chosen.length === 0 ? "Any" : `${String(chosen.length)} ticked`}</summary>
        <div role="group" aria-label={label}>
          {choices.map(({ value, name, count = 0 }) => (
            <label key={value}>
              <input type="checkbox" checked={chosen.includes(value)} onChange={(event) => { onChoose((event.target.checked ? [...chosen, value] : chosen.filter((one) => one !== value)).join("+")); }} />
              {`${name} (${number(count)})`}
            </label>
          ))}
        </div>
      </details>
    </div>
  );
}

/** Which of a row's layouts have everything asked for. */
type Asked<Row extends BrowseRow> = readonly { readonly filter: BrowseFilter<Row>; readonly values: readonly string[] }[];
const fitting = <Row extends BrowseRow>(row: Row, asked: Asked<Row>): ((layout: number) => boolean) => {
  const held = asked.map(({ filter, values }) => ({ values, of: filter.of(row) }));
  return (layout) => held.every(({ values, of }) => values.every((value) => (of.length === 1 ? of[0] : of[layout])?.includes(value) ?? false));
};
const layoutsOf = <Row extends BrowseRow>(row: Row, filters: readonly BrowseFilter<Row>[]): number[] => [...Array(Math.max(1, ...filters.map((one) => one.of(row).length))).keys()];

function Pager({ page, pages, turn }: { page: number; pages: number; turn: (to: number) => void }) {
  if (pages < 2) return null;
  return (
    <nav className="sr-pager" aria-label="Pages of the list">
      <button type="button" className="sr-button sr-button--secondary" aria-label="Previous page" disabled={page === 1} onClick={() => { turn(page - 1); }}>
        Previous
      </button>
      <button type="button" className="sr-button" aria-label="Next page" disabled={page === pages} onClick={() => { turn(page + 1); }}>
        Next
      </button>
    </nav>
  );
}

export default function BrowsePage<Row extends BrowseRow>({ title, rows, groups, noun, searchLabel, filters, sorts = [], filtersOf, everyGroup = false, page: home, modes = ["type", "source", "creator"], toOf, loading, pictureOf, about }: Props<Row>) {
  const id = useId();
  const { pathname, search } = useLocation();
  const { params, text, set } = useAddressSearch();
  const wide = useWide();
  const unasked = Object.fromEntries([...filters.map(({ param }) => [param, ""]), ["sort", ""]]) as Readonly<Record<string, string>>;

  const nameCounts = useMemo(
    () => ({
      source: [...tally(rows, NAMES.source.of)].sort(([a, m], [b, n]) => n - m || a.localeCompare(b, "en")),
      creator: [...tally(rows, NAMES.creator.of)].sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true })),
    }),
    [rows],
  );
  /** A kind with nothing in it has no button. */
  const there = useMemo(() => {
    const kindsThere = new Set(rows.map((row) => row.kind));
    return groups.map(({ name, kinds }) => ({ name, kinds: kinds.filter((kind) => kindsThere.has(kind)) })).filter(({ kinds }) => kinds.length > 0);
  }, [rows, groups]);

  const query = params.get("q") ?? "";
  const words = searchWords(query);
  const by = params.get("by");
  const mode: Mode = params.has("creator") || by === "creator" ? "creator" : params.has("maker") || by === "source" ? "source" : "type";

  // Every choice below that the page does not have (an old link) is no choice.
  const who = mode === "type" ? "" : (nameCounts[mode].find(([name]) => name === params.get(NAMES[mode].param))?.[0] ?? "");
  const picking = mode !== "type" && who === "";
  const type = params.get("type") ?? "";
  const listed = rows.filter((row) => (picking || mode === "type" || NAMES[mode].of(row).includes(who)) && (type === "" || (row.values?.["type"]?.includes(type) ?? false)));
  const matching = filterRows(listed, picking ? [] : words, {});

  const kinds = tally(matching, (row) => [row.kind]);
  const askedKind = there.flatMap((group) => group.kinds).find((kind) => kind === params.get("kind"));
  const askedGroup = there.find(({ name }) => name === (askedKind === undefined ? params.get("group") : there.find((one) => one.kinds.includes(askedKind))?.name));
  // Words are looked for in every group until one is chosen. Without either, the list opens on its first kind.
  const every = everyGroup && params.get("group") === EVERY;
  const start = !every && mode === "type" && words.length === 0 && type === "" ? there[0] : undefined;
  const group = askedGroup ?? start;
  const kind = askedKind ?? (words.length === 0 && mode === "type" ? group?.kinds[0] : undefined);
  const filtering = !picking && (filtersOf === undefined || filtersOf === kind);
  const asked = (filtering ? filters : []).map((filter) => {
    const given = params.get(filter.param) ?? "";
    return { filter, values: (filter.many ? given.split("+") : [given]).filter((value) => filter.options.some((one) => one.value === value)) };
  });
  const active = asked.filter(({ values }) => values.length > 0);
  const sort = filtering ? sorts.find((one) => one.value === params.get("sort")) : undefined;

  const inGroup = matching.filter((row) => (kind === undefined ? group === undefined || group.kinds.includes(row.kind) : row.kind === kind));
  const meets = (row: Row, by: Asked<Row>): boolean => by.length === 0 || layoutsOf(row, filters).some(fitting(row, by));
  /** How many rows each choice of a filter would leave, beside what the others ask. */
  const countsOf = ({ filter, values }: (typeof asked)[number]): readonly Choice[] => {
    const others = active.filter((one) => one.filter !== filter || filter.many === true);
    const counts = new Map<string, number>();
    for (const row of inGroup) {
      const fits = fitting(row, others);
      const of = filter.of(row);
      const has = new Set(layoutsOf(row, filters).filter(fits).flatMap((layout) => (of.length === 1 ? of[0] : of[layout]) ?? []));
      for (const value of has) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    return filter.options.filter(({ value, name }) => name !== NOT_KNOWN || counts.has(value) || values.includes(value)).map((one) => ({ ...one, count: counts.get(one.value) ?? 0 }));
  };
  const kept = inGroup.filter((row) => meets(row, active));
  /** The figure a row is ordered by: of the layouts asked for, the one that comes first. */
  const figureOf = (row: Row): number | undefined => {
    if (sort === undefined) return undefined;
    const fits = fitting(row, active);
    const figures = sort.of(row);
    const own = (figures.length === 1 ? figures : figures.filter((_, layout) => fits(layout))).filter((one) => one !== undefined);
    return own.length === 0 ? undefined : sort.down === true ? Math.max(...own) : Math.min(...own);
  };
  const last = sort?.down === true ? -Infinity : Infinity;
  const ordered = sort === undefined ? [] : kept.map((row) => ({ row, figure: figureOf(row) })).sort((a, b) => ((a.figure ?? last) === (b.figure ?? last) ? 0 : ((a.figure ?? last) - (b.figure ?? last)) * (sort.down === true ? -1 : 1)));
  const found: readonly { readonly row: Row; readonly figure?: number | undefined }[] = sort === undefined ? kept.map((row) => ({ row })) : ordered;
  const names = picking ? nameCounts[mode].filter(([name]) => words.every((word) => name.toLowerCase().includes(word))) : [];

  const [size, total] = picking ? [wide ? NAMES_SHOWN : ROWS_SHOWN, names.length] : [ROWS_SHOWN, found.length];
  const pages = Math.max(1, Math.ceil(total / size));
  const page = clampPage(params.get("p"), pages);
  const turn = (to: number) => { set({ p: to === 1 ? "" : String(to) }); };
  const from = (page - 1) * size;

  const countOf = (kindsOfGroup: readonly string[]): number => kindsOfGroup.reduce((sum, one) => sum + (kinds.get(one) ?? 0), 0);
  const kindChoices = (group?.kinds ?? there.flatMap((one) => one.kinds)).filter((one) => mode === "type" ? group !== undefined : kinds.has(one)).map((one) => ({ value: one, name: one, count: kinds.get(one) ?? 0 }));

  const told = (one: string, many: string): string => `${number(total)} ${total === 1 ? one : many}.${pages > 1 ? ` Page ${String(page)} of ${number(pages)}.` : ""}`;
  const status = picking ? (total === 0 ? `No ${NAMES[mode].one} matches.` : told(NAMES[mode].one, NAMES[mode].many)) : total === 0 ? `No ${noun[0]} matches.` : told(...noun);

  let list: ReactNode = null;
  if (picking) {
    const { param, many } = NAMES[mode];
    list = (
      <ul className="ft-names" aria-label={`All ${many}`}>
        {names.slice(from, from + size).map(([name, count]) => (
          <li key={name}>
            <Link to={`${home}?${param}=${encodeURIComponent(name)}`}>
              <span>{name}</span> <span>{number(count)}</span>
            </Link>
          </li>
        ))}
      </ul>
    );
  } else if (total > 0) {
    list = (
      <ul className="ft-listing" aria-label={title}>
        {found.slice(from, from + size).map(({ row, figure }) => (
          <li key={row.id}>
            <Link className="ft-listed" to={toOf?.(row, words, fitting(row, active)) ?? row.to ?? home} state={{ from: `${pathname}${search}`, label: title }}>
              <span className="ft-listed__name">
                <span className="sr-row__name">{row.name}</span>
                {row.mark}
              </span>{" "}
              <span className="ft-listed__mass">
                {row.figure}
                {figure !== undefined && sort?.told !== undefined && `, ${sort.told(figure)}`}
                {kind === undefined && <span className="ft-listed__kind">, {row.kind}</span>}
              </span>{" "}
              <span className="ft-listed__by">{row.by}</span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  const picture = wide && mode === "type" && kind !== undefined ? pictureOf?.(kind) : undefined;

  const pickers = asked.map((one) => {
    const { filter, values } = one;
    const choose = (to: string) => { set({ [filter.param]: to, p: "" }); };
    return filter.many === true ? (
      <Boxes key={filter.param} label={filter.label} choices={countsOf(one)} chosen={values} onChoose={choose} />
    ) : (
      <Picker key={filter.param} label={filter.label} all={filter.all} choices={filters.length === 1 ? filter.options : countsOf(one)} chosen={values[0] ?? ""} onChoose={choose} />
    );
  });
  const clear = filters.length > 1 && active.length > 0 && (
    <button type="button" className="sr-button sr-button--secondary ft-clear" onClick={() => { set({ ...unasked, sort: sort?.value ?? "", p: "" }); }}>
      Clear the choices
    </button>
  );

  return (
    <div className="sr-page sr-listpage ft-browse">
      <div className="ft-browse__top">
        <h1>{title}</h1>
        <Choices
          label="Browse"
          buttons
          choices={MODES.filter((one) => modes.includes(one.id)).map((one) => ({ value: one.id, name: one.name }))}
          chosen={mode}
          onChoose={(to) => { set({ by: to === "type" ? "" : to, maker: "", creator: "", type: "", group: "", kind: "", ...unasked, q: "", p: "" }); }}
        />
      </div>
      {mode === "type" && (
        <div className={wide ? (picture === undefined ? "ft-browse__groups" : "ft-browse__groups ft-browse__groups--picture") : "ft-browse__pickers"}>
          {picture !== undefined && <img src={picture} alt="" width={128} height={96} />}
          {there.length > 1 && (
            <Choices
              label="Group"
              buttons={wide}
              choices={[...(everyGroup ? [{ value: EVERY, name: "All", count: matching.length }] : []), ...there.map(({ name, kinds: own }) => ({ value: name, name, count: countOf(own) }))]}
              chosen={group?.name ?? (everyGroup ? EVERY : "")}
              {...(words.length > 0 && !everyGroup ? { all: "All groups" } : {})}
              onChoose={(to) => { set({ group: to, kind: "", ...unasked, p: "" }); }}
            />
          )}
          {group !== undefined && (
            <Choices
              label="Kind"
              buttons={wide}
              minor
              choices={kindChoices}
              chosen={kind ?? ""}
              {...(words.length > 0 ? { all: "All kinds" } : {})}
              onChoose={(to) => { set({ group: group.name, kind: to, ...unasked, p: "" }); }}
            />
          )}
        </div>
      )}
      <div className="ft-browse__panel">
        <div className={filters.length > 1 && filtering ? "sr-list__controls ft-browse__controls ft-browse__controls--many" : "sr-list__controls ft-browse__controls"}>
          <div className="sr-list__search">
            <label htmlFor={id}>{picking ? `Search the ${NAMES[mode].many}` : searchLabel}</label>
            {/* Words are looked for in every group: a choice made before is let go. */}
            <input id={id} type="search" autoComplete="off" value={text} onChange={(event) => { set({ q: event.target.value, p: "", ...(mode === "type" ? { group: every ? EVERY : "", kind: "", ...unasked } : {}) }); }} />
          </div>
          {mode !== "type" && !picking && (
            <>
              <Picker label={mode === "source" ? "Source" : "Creator"} all={`All ${NAMES[mode].many}`} choices={nameCounts[mode].map(([name, count]) => ({ value: name, name, count }))} chosen={who} onChoose={(to) => { set({ [NAMES[mode].param]: to, by: mode, type: "", kind: "", ...unasked, q: "", p: "" }); }} />
              <Picker label="Kind" all="All kinds" choices={kindChoices} chosen={kind ?? ""} onChoose={(to) => { set({ kind: to, ...unasked, p: "" }); }} />
            </>
          )}
          {filtering && sorts.length > 0 && <Picker label="Order" all="By name" choices={sorts} chosen={sort?.value ?? ""} onChoose={(to) => { set({ sort: to, p: "" }); }} />}
          {(wide || filters.length === 1) && pickers}
          {wide && clear}
        </div>
        {!wide && filters.length > 1 && filtering && (
          <details className="ft-narrow">
            <summary>{active.length === 0 ? "Narrow the list" : `Narrow the list (${String(active.length)} chosen)`}</summary>
            <div className="ft-narrow__pickers">
              {pickers}
              {clear}
            </div>
          </details>
        )}
        {loading}
        {list}
        <div className="ft-browse__foot">
          <p role="status">{status}</p>
          <Pager page={page} pages={pages} turn={turn} />
        </div>
      </div>
      <details className="sr-about">
        <summary>About this list</summary>
        <div className="sr-about__body">
          {about}
        </div>
      </details>
    </div>
  );
}
