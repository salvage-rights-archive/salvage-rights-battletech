// The picture of each kind of unit, by the kind's name on the Fan units page and in the Workshop. A kind without one is not listed.
export const UNIT_PICTURES: Readonly<Record<string, string>> = {
  BattleMechs: "type-mech",
  IndustrialMechs: "type-industrialmech",
  ProtoMechs: "type-protomech",
  "Combat Vehicles": "type-vehicle",
  "Support Vehicles": "type-support",
  Infantry: "type-infantry",
  "Battle Armor": "type-battle-armor",
  Buildings: "type-emplacement",
  "Conventional Fighters": "type-conventional-fighter",
  Airships: "type-airship",
  VTOLs: "type-vtol",
  WiGEs: "type-wige",
  Surface: "type-surface-ship",
  Subsurface: "type-submarine",
  "AeroSpace Fighters": "type-fighter",
  "Small Craft": "type-small-craft",
  DropShips: "type-ship",
  JumpShips: "type-jumpship",
  WarShips: "type-warship",
  Stations: "type-station",
};

export const unitPicture = (kind: string): string | undefined => UNIT_PICTURES[kind];
