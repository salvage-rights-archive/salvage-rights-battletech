// Whose idea one of the team's own units began as.
import { SALVAGE_RIGHTS_PUBLISHER } from "../../data/fan-tro";
import type { FanTroIdea } from "../../data/fan-tro";
import { teamSampleSpecOf } from "../../data/team-samples";

/** The idea behind a unit of the team's, by its id in the list; undefined for one that is all ours, and for anyone else's. */
export function teamIdeaOf(id: string): FanTroIdea | undefined {
  const unitId = teamSampleSpecOf(id)?.unitId;
  return SALVAGE_RIGHTS_PUBLISHER.units.find((unit) => unit.id === unitId)?.idea;
}
