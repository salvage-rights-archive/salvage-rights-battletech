// The house rule that some players' vehicles of the old Solaris7 armories need (data/solaris7-vehicle-gear.ts). The credit comes first. Their gear is no rule: it is under Fan equipment.
import { Link } from "react-router";
import { SOLARIS7_VEHICLE_RULES, SOLARIS7_VEHICLE_RULES_CREDIT } from "../../data/solaris7-vehicle-gear";
import { GEAR_PAGE } from "./archaeology";
import { RuleList } from "./HexapodRules";

export default function Solaris7VehicleRules() {
  return (
    <section className="ft-house-rule" aria-labelledby="ft-armory-vehicle-rules">
      <h2 id="ft-armory-vehicle-rules">Rules for the players&apos; vehicles</h2>
      <p>
        <strong>{SOLARIS7_VEHICLE_RULES_CREDIT}</strong>
      </p>
      <p>
        The pages were posted from 2004 to 2014, and most of the vehicles were built by the BattleTech Master Rules, Revised. Each opens under the book it was designed for, and a note on it says which. The few items that no book has are under <Link to={`${GEAR_PAGE}?maker=Solaris7`}>Fan equipment</Link>, each with how it plays.
      </p>
      <RuleList rules={SOLARIS7_VEHICLE_RULES} />
    </section>
  );
}
