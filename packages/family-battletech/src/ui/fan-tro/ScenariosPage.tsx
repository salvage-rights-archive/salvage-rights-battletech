// Battles, campaigns and tournaments to play from fan sites, each with who wrote it: ours in our words, those of the old Solaris7 as links.
import { ListPage, filterOptions } from "@salvage-rights/shared";
import { FAN_TRO_HOME } from "./archaeology";
import { BATTLE, CAMPAIGN, FORCE, SCENARIO_ROWS, TOURNAMENT } from "./fan-lists";

const FILTERS = [
  { id: "kind", label: "Show", all: "Everything", options: filterOptions(SCENARIO_ROWS, "kind", [BATTLE, CAMPAIGN, TOURNAMENT, FORCE]) },
  { id: "maker", label: "From", all: "Everyone", options: filterOptions(SCENARIO_ROWS, "maker") },
];

export default function ScenariosPage() {
  return (
    <ListPage
      back={{ to: FAN_TRO_HOME, label: "Fan TROs" }}
      title="Fan scenarios and campaigns"
      line="Battles to set up at the table and campaigns and tournaments to run, and forces to lead or to fight, each with who wrote it and a link to its page. None of them is OFFICIAL."
      searchLabel="Search by name or maker"
      noun={["scenario or campaign", "scenarios and campaigns"]}
      rows={SCENARIO_ROWS}
      filters={FILTERS}
    />
  );
}
