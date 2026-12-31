// The Fan TROs home: a tile for each kind of fan-made content, with how much of it there is. A kind with nothing in it has no tile.
// The fan rules are in the Rules area.
import { LauncherPage } from "@salvage-rights/shared";
import type { LauncherTile } from "@salvage-rights/shared";
import { battletechImage } from "../../artwork/images";
import { CREATORS_PAGE, FANZINES_PAGE, FAN_SEARCH_PAGE, FAN_UNITS_PAGE, GEAR_PAGE, LIVE_FICTION_PAGE, PLANETS_PAGE, PRINT_PAGE, SCENARIOS_PAGE, SITES_PAGE } from "./archaeology";
import { FAN_SYSTEM_COUNT } from "../../data/fan-planets";
import { CREATOR_ROWS } from "./creators";
import { FANZINE_ROWS, GEAR_COUNT, SCENARIO_ROWS, SITE_ROWS, UNIT_ROWS } from "./fan-lists";
import { FICTION_COUNT } from "./fiction";
import { PRINT_ROWS, filesOf } from "./print-files";
import { MarkKey } from "./WiringMark";
import "../classic.scss";
import "./fan-tro.scss";

const tile = (id: string, to: string, name: string, picture: string, n: number, noun: string): LauncherTile => ({ id, to, name, picture: battletechImage(picture).src, note: `${n.toLocaleString("en-US")} ${noun}` });
const TILES: readonly LauncherTile[] = [
  tile("units", FAN_UNITS_PAGE, "Units", "fan-units", UNIT_ROWS.length, "chassis"),
  tile("print", PRINT_PAGE, "3D print files", "fan-print", PRINT_ROWS.length, `models, ${PRINT_ROWS.reduce((sum, row) => sum + filesOf(row, "both").length, 0).toLocaleString("en-US")} files`),
  tile("gear", GEAR_PAGE, "Equipment", "fan-gear", GEAR_COUNT, "items"),
  tile("scenarios", SCENARIOS_PAGE, "Scenarios", "fan-scenarios", SCENARIO_ROWS.length, "to play"),
  tile("planets", PLANETS_PAGE, "Planets", "fan-planets", FAN_SYSTEM_COUNT, "fan systems"),
  tile("fiction", LIVE_FICTION_PAGE, "Fiction", "fan-fiction", FICTION_COUNT, "works"),
  tile("fanzines", FANZINES_PAGE, "Fanzines", "fan-fanzines", FANZINE_ROWS.length, "magazines"),
  tile("sites", SITES_PAGE, "Recovered sites", "fan-sites", SITE_ROWS.length, "sites"),
  tile("creators", CREATORS_PAGE, "By creator", "fan-lore", CREATOR_ROWS.length, "makers"),
];

export default function FanTroHomePage() {
  return (
    <LauncherPage
      title="Fan TROs"
      line="Units, gear, battles, planets and stories made by the community. None of it is OFFICIAL."
      band={battletechImage("fan-tros").src}
      search={{ label: "Search all the Fan TROs", to: FAN_SEARCH_PAGE }}
      tiles={TILES}
      about={
        <>
          <p>
            Fan technical readouts hold what BattleTech players made and posted. Some of it comes from sites that are gone: each piece says where it
            came from and where we found it. What is on a site still online is linked there, and we keep none of its text.
          </p>
          <p>A unit opens as a preview: nothing is saved until you press Save. Models of one chassis share an entry: choose the model inside it.</p>
          <p>The marks say how far a piece is built into the games:</p>
          <MarkKey />
        </>
      }
    />
  );
}
