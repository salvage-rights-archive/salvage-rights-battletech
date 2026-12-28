// Everyone whose work is here, by name: a search, filters by kind of work, by where it is from and by who made it, and orders by how much there is.
import { ListPage, filterOptions } from "@salvage-rights/shared";
import { FAN_TRO_HOME } from "./archaeology";
import { CREATOR_FROM, CREATOR_ROWS, CREATOR_SORTS, GROUP, PERSON, WORK_KINDS } from "./creators";
import { MarkKey } from "./WiringMark";
import "../classic.scss";
import "./fan-tro.scss";

const FILTERS = [
  { id: "kind", label: "Creators of", all: "Any work", options: filterOptions(CREATOR_ROWS, "kind", WORK_KINDS) },
  { id: "from", label: "From", all: "Everywhere", options: filterOptions(CREATOR_ROWS, "from", CREATOR_FROM) },
  { id: "who", label: "Who", all: "Everyone", options: filterOptions(CREATOR_ROWS, "who", [PERSON, GROUP]) },
];

export default function CreatorsPage() {
  return (
    <ListPage
      back={{ to: FAN_TRO_HOME, label: "Fan TROs" }}
      title="By creator"
      line="Everyone whose work is in the Fan TROs or on a site we found, each with a page."
      searchLabel="Search by name, armory, site or work"
      noun={["creator", "creators"]}
      rows={CREATOR_ROWS}
      filters={FILTERS}
      sorts={CREATOR_SORTS}
      about={
        <>
          <p>
            Every variant and every configuration of an Omni counts as a unit of its own. A design that is on two lists of one creator, or on a list and in the forum, counts once. The count takes in what we found and have not built yet, and what each designer has on Mordel.
          </p>
          <p>
            A name on several sites is one creator only where something proves it, such as the same designs under both names: the creator&apos;s page says what. Otherwise the later one has the site behind the name, such as Rook (Mordel). A site whose maker nobody names, has its own title in the list, and so has the work on a shared site that nobody signed. Work that
            several people made together, with no word of who made what, is given as shared.
          </p>
          <MarkKey />
        </>
      }
    />
  );
}
