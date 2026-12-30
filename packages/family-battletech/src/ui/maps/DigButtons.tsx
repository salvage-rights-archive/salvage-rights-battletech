// The buttons that dig an old tank in as a bunker, or out again, before it acts in the first turn (maps/bunker.ts).
import { bunkerProblem, canBeBunker, type BunkerWorks } from "../../maps/bunker";
import { hexAt, type MapFile } from "../../maps/format";
import { bunkersOn } from "../../maps/options/tank-bunker";
import { rulesForUnit, type PlayRules } from "../../maps/play-options";
import type { BoardUnit } from "../../maps/units";

const CHOICES: readonly (readonly [BunkerWorks | null, string])[] = [["hasty", "Dig in, hasty"], ["deliberate", "Dig in, deliberate"], [null, "Dig out"]];

export default function DigButtons({ held, turn, map, rules, onDig }: { held: BoardUnit; turn: number; map: MapFile; rules: PlayRules; onDig: (works: BunkerWorks | null) => void }) {
  if (!canBeBunker(held) || !bunkersOn(rulesForUnit(rules, held))) return null;
  const ground = hexAt(map, held.column, held.row)?.terrain ?? null;
  return CHOICES.filter(([works]) => bunkerProblem(held, works, turn, ground) === null).map(([works, label]) => (
    <span key={label}>
      <button type="button" className="bt-button bt-button--secondary" aria-label={`${label}: ${held.name}`} onClick={() => { onDig(works); }}>
        {label}
      </button>{" "}
    </span>
  ));
}
