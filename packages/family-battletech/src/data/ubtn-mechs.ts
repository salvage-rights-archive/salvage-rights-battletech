// The three 'Mechs of the German fan magazine United BattleTech News (2003), built from its tables. Its makers' site is gone and only Sarna.net keeps the issues, so they are recovered here for
// others (owner's ruling, 29 December 2026), and each asks its maker to tell us if it should go. No article names its designer.
import type { LiveMechRow, LiveMechSite } from "./live-mechs";

export const UBTN_SITE: LiveMechSite = {
  id: "ubtn", maker: "United BattleTech News", gone: true,
  recovered: "It was printed in the German fan magazine United BattleTech News. The magazine has no home of its own any more; Sarna.net has a copy.",
};
const issue = (file: string): string => `https://www.sarna.net/files/media/magazines/${file}.pdf`;
export const UBTN_MECHS: readonly LiveMechRow[] = [
  ["ubtn-cn10-bh", "Centurion", "CN10-BH", 55, UBTN_SITE, issue("ubtn_0"), undefined, "Its table lists no actuators and does not say how the autocannon is split between the right arm and torso. Ours keeps the arms of the Centurion, with nine of its slots in the arm."],
  ["ubtn-kw2-lr235", "Lineholder II", "KW2-LR235", 75, UBTN_SITE, issue("ubtn_1"), undefined, "Its table does not say where its heat sinks are; that is our choice."],
  ["ubtn-jor-4p", "Jolly Roger", "JOR-4P", 65, UBTN_SITE, issue("ubtn_2")],
];
