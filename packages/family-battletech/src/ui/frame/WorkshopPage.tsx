// The Workshop: every kind of unit under its group, each to the page that starts, lists and opens units of that kind.
import { Link } from "react-router";
import { unitPicture } from "../../artwork/unit-pictures";
import { AERO_FIGHTER, AERO_HOME } from "../aero/routes";
import { homeHref, mordelHref } from "../classicTypes";
import { MORDEL_UNITS_PAGE } from "../fan-tro/archaeology";
import { OFFICIAL_UNITS } from "../ready-made/official-links";
import { OFFICIAL_PAGE } from "./areas";
import { HubPage } from "./HubPage";
import type { HubLink, HubSection } from "./HubPage";

/** A link to a kind of unit, with the kind's picture. */
const unit = (name: string, to: string, picture = unitPicture(name)): HubLink => ({ name, to, picture });

const SECTIONS: readonly HubSection[] = [
  {
    name: "Ground",
    line: "Units that walk, roll, hover or dig in.",
    links: [
      unit("BattleMechs and IndustrialMechs", homeHref("mech"), "type-mech"),
      unit("ProtoMechs", homeHref("protomech")),
      unit("Combat Vehicles", homeHref("vehicle")),
      unit("Support Vehicles", homeHref("support-vehicle")),
      unit("Infantry", homeHref("infantry")),
      unit("Battle Armor", homeHref("battle-armor")),
      unit("Buildings", homeHref("building")),
      unit("Gothic 'Mechs", "/battletech/gothic/home", "gothic"),
    ],
  },
  {
    name: "Black Navy",
    line: "Units that fight in space.",
    links: [
      unit("AeroSpace Fighters", AERO_HOME),
      unit("Small Craft", AERO_HOME),
      unit("DropShips", AERO_HOME),
      unit("JumpShips", AERO_HOME),
      unit("WarShips", AERO_HOME),
      unit("Stations", AERO_HOME),
      unit("Simplified fighters", AERO_FIGHTER, "aerotech"),
    ],
  },
  {
    name: "Air",
    line: "Units that stay in the atmosphere.",
    links: [
      unit("Conventional Fighters", AERO_HOME),
      unit("Airships", homeHref("support-vehicle")),
      unit("VTOLs", homeHref("vehicle")),
      unit("WiGEs", homeHref("vehicle")),
    ],
  },
  {
    name: "Wet Navy",
    line: "Ships and boats, and what goes under them.",
    links: [
      unit("Surface", homeHref("vehicle")),
      unit("Subsurface", homeHref("vehicle")),
    ],
  },
  { name: "Special", line: "Units that change from one group to another.", links: [unit("Land-Air 'Mechs", homeHref("mech"))] },
  {
    name: "Cards and imports",
    line: "Alpha Strike and Aces cards, and units from other programs.",
    links: [
      { name: "Alpha Strike units", to: "/battletech/alpha-strike/home" },
      { name: "Aces cards", to: "/battletech/aces/cards" },
      { name: "Converters", to: "/battletech/classic/converters" },
      { name: "Import from Mordel", to: mordelHref("mech") },
      { name: "Search mordel.net", to: MORDEL_UNITS_PAGE },
    ],
  },
];

export default function WorkshopPage() {
  return <HubPage title="Workshop" line={<>Build a unit, open the ones you have saved, or pick one of the <Link to={OFFICIAL_PAGE}>{`${OFFICIAL_UNITS.toLocaleString("en-US")} official (canon) units`}</Link>.</>} sections={SECTIONS} />;
}
