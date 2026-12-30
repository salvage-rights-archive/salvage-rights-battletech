// The team's write-up of the tank bunker (data/tank-bunker.ts). The credit comes first: the idea is a player's, and we only formalize it.
import { TANK_BUNKER_AS_RULES, TANK_BUNKER_CLASSIC_RULES, TANK_BUNKER_CREDIT, TANK_BUNKER_FLUFF, TANK_BUNKER_TOPIC } from "../../data/tank-bunker";
import { RuleList } from "./HexapodRules";

export default function TankBunkerRules({ top = false }: { top?: boolean }) {
  const Title = top ? "h2" : "h4";
  const Part = top ? "h3" : "h5";
  return (
    <section className="ft-house-rule" aria-label="Tank bunker rules as the team wrote them out">
      <Title>The tank bunker, in our words</Title>
      <p>
        <strong>{TANK_BUNKER_CREDIT}</strong>{" "}
        <a href={TANK_BUNKER_TOPIC} target="_blank" rel="noreferrer">
          The topic on the BattleTech forums
        </a>
      </p>
      <Part>In the app</Part>
      <ul>
        <li>Classic map board: switch on Tank bunkers among the optional rules, place the vehicle, and press Dig in on its line before it acts in the first turn.</li>
        <li>Alpha Strike table: tick Tank bunkers, then choose the works on the vehicle&apos;s own part of the page before the first turn.</li>
        <li>Aces: choose Tank bunker beside the vehicle when you set up a game, on either side.</li>
        <li>To keep the card for forces, campaigns and printing, open the vehicle on its Alpha Strike page and press Save as a tank bunker.</li>
      </ul>
      {TANK_BUNKER_FLUFF.map((part) => (
        <div key={part.heading}>
          <Part>{part.heading}</Part>
          <p>{part.text}</p>
        </div>
      ))}
      <Part>Classic BattleTech</Part>
      <RuleList rules={TANK_BUNKER_CLASSIC_RULES} />
      <Part>Alpha Strike and Aces</Part>
      <RuleList rules={TANK_BUNKER_AS_RULES} />
    </section>
  );
}
