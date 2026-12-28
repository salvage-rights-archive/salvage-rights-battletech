// The house rules that some players' 'Mechs of the old Solaris7 armories need (data/solaris7-mech-gear.ts). The credit comes first. Their gear is no rule: it is under Fan equipment.
import { Link } from "react-router";
import { SOLARIS7_MECH_RULES, SOLARIS7_MECH_RULES_CREDIT } from "../../data/solaris7-mech-gear";
import { GEAR_PAGE } from "./archaeology";
import { RuleList } from "./HexapodRules";

export default function Solaris7MechRules() {
  return (
    <section className="ft-house-rule" aria-labelledby="ft-armory-mech-rules">
      <h2 id="ft-armory-mech-rules">Rules for the players&apos; &apos;Mechs</h2>
      <p>
        <strong>{SOLARIS7_MECH_RULES_CREDIT}</strong>
      </p>
      <p>
        Most of the &apos;Mechs need none of this. Each opens under the book it was designed for, and a note on it says which book, and what it keeps under the first rule below. The Land-Air &apos;Mechs were built by the BattleTech Master Rules, Revised, which has no rules for their body, so they take those of the BattleTech Compendium. The current rules do have Land-Air &apos;Mechs, but bar XL engines, Clan parts, and any armor or structure that takes up slots on them.
      </p>
      <p>
        The weapons, ammunition and gear made for these &apos;Mechs are under <Link to={`${GEAR_PAGE}?maker=Solaris7`}>Fan equipment</Link>, each with how it plays.
      </p>
      <RuleList rules={SOLARIS7_MECH_RULES} />
    </section>
  );
}
