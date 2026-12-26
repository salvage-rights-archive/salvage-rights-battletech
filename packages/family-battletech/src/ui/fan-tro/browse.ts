// What a page that browses a long list (BrowsePage.tsx) is told about it.
import type { ListRow } from "@salvage-rights/shared";

/** What a choice for the rows without a figure is called: it is offered only where there are some. */
export const NOT_KNOWN = "Not known";

/** A thing of the list, with what the three ways to browse sort it by. */
export interface BrowseRow extends ListRow {
  /** Its one home among the groups. */
  readonly kind: string;
  readonly makers: readonly string[];
  readonly designers: readonly string[];
  /** The middle column: its mass, or what it takes to carry. */
  readonly figure: string;
  /** The last column, left out on a phone. */
  readonly by: string;
}
export interface BrowseGroup {
  readonly name: string;
  readonly kinds: readonly string[];
}
/** One more thing a row is picked by. */
export interface BrowseFilter<Row extends BrowseRow> {
  readonly param: string;
  readonly label: string;
  readonly all: string;
  readonly options: readonly { readonly value: string; readonly name: string; /** The heading it stands under. */ readonly group?: string }[];
  /** The values of each layout in the row, in one order for every filter: what is asked for has to be found together, on one of them. One entry alone is for all. */
  readonly of: (row: Row) => readonly (readonly string[])[];
  /** Boxes to tick, all of which a layout must have, and not a picker. */
  readonly many?: true;
}
/** One order for the list, besides that of the names. */
export interface BrowseSort<Row extends BrowseRow> {
  readonly value: string;
  readonly name: string;
  /** The figure of each layout, in the filters' order. */
  readonly of: (row: Row) => readonly (number | undefined)[];
  readonly down?: true;
  /** The figure as the row shows it, where it does not show it already. */
  readonly told?: (figure: number) => string;
}
