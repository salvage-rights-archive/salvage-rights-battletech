// The official (canon) units: how many there are of each kind, and the way to each kind's list.
import { unitPicture } from "../../artwork/unit-pictures";
import type { ClassicType } from "../classicTypes";
import { OFFICIAL_KINDS, OFFICIAL_UNITS } from "../ready-made/official-links";
import { HubPage } from "./HubPage";

const PICTURES: Readonly<Partial<Record<ClassicType, string>>> = {
  mech: "type-mech",
  vehicle: unitPicture("Combat Vehicles"),
  aero: unitPicture("AeroSpace Fighters"),
  "battle-armor": unitPicture("Battle Armor"),
  protomech: unitPicture("ProtoMechs"),
  infantry: unitPicture("Infantry"),
  "support-vehicle": unitPicture("Support Vehicles"),
};

export default function OfficialPage() {
  return (
    <HubPage
      title="Official (canon) units"
      line={`The ${OFFICIAL_UNITS.toLocaleString("en-US")} published units we know of, every variant counted. Each list can be searched, and narrowed by edition, era, tech base and rules level.`}
      sections={[
        {
          name: "By kind",
          line: "A unit that mordel.net has is imported from there with your own Mordel key. The others open here.",
          links: OFFICIAL_KINDS.map(({ type, name, to, units }) => ({ name: `${name} (${units.toLocaleString("en-US")})`, to, picture: PICTURES[type] })),
        },
      ]}
    />
  );
}
