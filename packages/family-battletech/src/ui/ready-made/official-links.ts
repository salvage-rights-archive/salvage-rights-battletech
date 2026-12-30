// The ways to the official (canon) units: each kind's Ready-made list, opened on the official ones, with how many there are. A variant or a configuration counts as a unit, and an
// Omni's bare base does not. The lists are digests; a test compares each with its number here, so run it after docs/ready-made-units/build.mjs.
import { AERO_HOME } from "../aero/routes";
import type { ClassicType } from "../classicTypes";

const list = (type: ClassicType): string => (type === "aero" ? `${AERO_HOME}?tab=ready&made=official` : `/battletech/classic/home?type=${type}&tab=ready&made=official`);
export interface OfficialKind {
  readonly type: ClassicType;
  readonly name: string;
  readonly to: string;
  readonly units: number;
}
export const OFFICIAL_KINDS: readonly OfficialKind[] = (
  [
    ["mech", "'Mechs", 4234],
    ["vehicle", "Combat vehicles", 1215],
    ["aero", "Aerospace units", 937],
    ["battle-armor", "Battle armor", 1185],
    ["protomech", "ProtoMechs", 87],
    ["infantry", "Infantry", 378],
    ["support-vehicle", "Support vehicles", 254],
  ] as const
).map(([type, name, units]) => ({ type, name, to: list(type), units }));
export const OFFICIAL_UNITS: number = OFFICIAL_KINDS.reduce((sum, { units }) => sum + units, 0);
