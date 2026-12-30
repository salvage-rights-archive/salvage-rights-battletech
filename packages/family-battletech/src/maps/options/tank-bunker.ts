// The tank bunker as a play option of the Classic map board: a house rule, off until a table switches it on. maps/bunker.ts plays it.
import type { PlayOption, PlayRules } from "../play-options";
import { BUNKER_CF } from "../bunker";

export const TANK_BUNKER_ID = "tank-bunker";

export const TANK_BUNKER: PlayOption = {
  id: TANK_BUNKER_ID,
  label: "Tank bunkers: old tanks buried to the turret",
  note: "Before a side's vehicle acts in the first turn, its player may dig it in where it stands. It never moves, only its turret fires, and a hit on the buried hull strikes the earthworks until they are gone. For tracked, wheeled and hover vehicles of 100 tons or less with a turret. The idea is PuppyLikesLaserPointers', the two grades of works truetanker's; the rules are ours.",
  book: "Tank bunker, an idea by PuppyLikesLaserPointers; house rule written by the Salvage Rights Archive Team",
  page: 1,
  year: 2026,
  level: "fan-made",
  houseRule: true,
  defaultOn: false,
  roles: ["vehicle", "artillery"],
  tables: [
    {
      id: "works",
      caption: "The earthworks",
      columns: ["Works", "Construction Factor"],
      rows: [
        ["Hasty", BUNKER_CF.hasty],
        ["Deliberate", BUNKER_CF.deliberate],
      ],
      cite: "Tank bunker, rule B",
    },
  ],
  notModelled: "Digging a new bunker during a game and towing a turret on a trailer. The board takes a bunker for a vehicle when it draws lines of sight.",
  effects: {},
};

export const bunkersOn = (rules: PlayRules): boolean => rules.some(({ option }) => option.id === TANK_BUNKER_ID);
