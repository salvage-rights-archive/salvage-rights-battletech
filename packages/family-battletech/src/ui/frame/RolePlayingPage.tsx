// Role-playing and campaigns: the six books, the campaigns and the shared table.
import { RPG_EDITIONS } from "../../rpg/convert";
import { ACES_CAMPAIGNS } from "../aces/routes";
import { AS_CAMPAIGNS } from "../campaign/routes";
import { PERSONNEL_PAGE, SCENARIOS_PAGE } from "../fan-tro/archaeology";
import { RPG_BASE, RPG_HOME, rpgBookHref } from "../rpg/routes";
import { HubPage } from "./HubPage";
import type { HubSection } from "./HubPage";

/** The picture of each book, by the book's id. A book without one is not listed. */
const BOOK_PICTURES: Readonly<Record<string, string>> = { mw1: "rpg-mw1", mw2: "rpg-mw2", "classic-rpg": "rpg-classic", atow: "rpg-atow", destiny: "rpg-destiny" };

const SECTIONS: readonly HubSection[] = [
  {
    name: "The books",
    line: "Turn a character of any of the six books into a pilot for the board games.",
    picture: "mechwarrior-rpg",
    links: [...RPG_EDITIONS.map((edition) => ({ name: edition.title, to: rpgBookHref(edition.id), picture: BOOK_PICTURES[edition.id] })), { name: "What each book has here", to: RPG_HOME }],
  },
  {
    name: "Campaigns",
    line: "One battle leads to the next: repairs, salvage and replacements.",
    picture: "campaign-play",
    links: [
      { name: "Alpha Strike campaigns", to: AS_CAMPAIGNS },
      { name: "Aces campaigns", to: ACES_CAMPAIGNS },
      { name: "Fan campaigns", to: `${SCENARIOS_PAGE}?kind=Campaigns` },
      { name: "3026: Outworlds Alliance", to: "https://secretsofbattletech.substack.com/p/3026-outworlds-alliance", outside: true, note: "a campaign briefing with characters, on its own site" },
    ],
  },
  { name: "Personnel gear", line: "What infantry, pilots and crews carry, from fans and from magazines.", picture: "aces-quartermaster", links: [{ name: "Weapons, armor and gear", to: PERSONNEL_PAGE }] },
  { name: "Play together", line: "One table for the game master and the players.", picture: "do-shared-table", links: [{ name: "Shared table", to: `${RPG_BASE}/shared-table` }] },
];

export default function RolePlayingPage() {
  return <HubPage title="Role-playing and campaigns" line="Characters, pilots and the battles between them." sections={SECTIONS} />;
}
