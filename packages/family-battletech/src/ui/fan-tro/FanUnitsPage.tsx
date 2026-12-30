// Every fan-made unit in the app, whoever made it: one row for each chassis, with its models inside (UnitPage.tsx), by type (unit-homes.ts), source or creator.
import { Link } from "react-router";
import { battletechImage } from "../../artwork/images";
import { unitPicture } from "../../artwork/unit-pictures";
import { FAN_UNITS_PAGE, FORUM_PAGE, MORDEL_UNITS_PAGE } from "./archaeology";
import BrowsePage from "./BrowsePage";
import { UNIT_ROWS, unitRowTo } from "./fan-lists";
import type { UnitRow } from "./fan-lists";
import { MECH_SORTS, layoutsOfRow, mechFilters } from "./mech-facts";
import { UNIT_GROUPS } from "./unit-homes";
import { MarkKey } from "./WiringMark";

const FILTERS = mechFilters(UNIT_ROWS.filter((row) => row.kind === "BattleMechs"));
const pictureOf = (kind: string): string | undefined => {
  const id = unitPicture(kind);
  return id === undefined ? undefined : battletechImage(id).src;
};
/** A chassis opens on a model that has what the filters ask for. */
const rowTo = (row: UnitRow, words: readonly string[], fits: (layout: number) => boolean): string | undefined => {
  if (row.kind !== "BattleMechs") return unitRowTo(row, words);
  const wanted = new Set(layoutsOfRow(row).filter((_, layout) => fits(layout)).map(({ id }) => id));
  return unitRowTo(row, words, ({ id }) => wanted.has(id));
};

export default function FanUnitsPage() {
  return (
    <BrowsePage
      title="Fan units"
      page={FAN_UNITS_PAGE}
      rows={UNIT_ROWS}
      groups={UNIT_GROUPS}
      noun={["chassis", "chassis"]}
      searchLabel="Search by chassis, model, tonnage or maker"
      filters={FILTERS}
      sorts={MECH_SORTS}
      filtersOf="BattleMechs"
      everyGroup
      toOf={rowTo}
      pictureOf={pictureOf}
      about={
        <>
          <p>
            None of these units is OFFICIAL. Units with the same chassis name, type and tonnage share one entry: choose the model inside it. An Omni is one
            entry too, with its base and every pod layout. A link opens a preview: nothing is saved until you press Save.
          </p>
          <p>
            Vehicles are sorted by how they move.{" "}
            <Link to={MORDEL_UNITS_PAGE}>Search mordel.net</Link> · <Link to={`${FORUM_PAGE}?kind=Units`}>On the BattleTech forums</Link>
          </p>
          <p>
            BattleMechs can be narrowed and ordered by figures the app worked out from each design. The era is that of its year. The rules level is the
            lowest one its parts can be built at: every design here is itself Fan-made or Unlimited. The role is the one its Alpha Strike figures suggest.
            The quirks are those its designer gave it, and few designers gave any.
          </p>
          <MarkKey />
        </>
      }
    />
  );
}
