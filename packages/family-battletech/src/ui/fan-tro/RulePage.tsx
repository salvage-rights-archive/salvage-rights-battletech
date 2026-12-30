// One set of fan rules. A unit class of the team's own also has its fluff and the units built under it.
import { EntryPage } from "@salvage-rights/shared";
import type { ComponentType } from "react";
import { Link, Navigate, useSearchParams } from "react-router";
import { SALVAGE_RIGHTS_PUBLISHER } from "../../data/fan-tro";
import type { FanTroClass } from "../../data/fan-tro";
import { ORION, ORION_SITE_ID } from "../../data/orion-gear";
import { teamSamplesForUnit } from "../../data/team-samples";
import { RULES_AREA_PAGE } from "../frame/areas";
import { FAN_UNITS_PAGE, GEAR_PAGE, RULES_PAGE, SOLARIS7_HOME, creatorHref, scenarioHref, siteHref, unitHref } from "./archaeology";
import { rulePageOf, siteRules } from "../../data/site-rules";
import ExtendableTurretRules from "./ExtendableTurretRules";
import { TEAM } from "./fan-lists";
import HexapodRules from "./HexapodRules";
import { HOUSE_CAMPAIGNS, HOUSE_RULES } from "./house-rules";
import NotFound from "./NotFound";
import SiteRulesText from "./SiteRulesText";
import Solaris7MechRules from "./Solaris7MechRules";
import Solaris7VehicleRules from "./Solaris7VehicleRules";
import TankBunkerRules from "./TankBunkerRules";
import "../classic.scss";
import "./fan-tro.scss";

const BACK = { to: RULES_PAGE, label: "Fan rules" };
const AIDS_BACK = { to: RULES_AREA_PAGE, label: "Play aids" };
const WRITE_UPS: Readonly<Record<(typeof HOUSE_RULES)[number]["id"], ComponentType<{ top?: boolean }>>> = {
  hexapod: HexapodRules,
  "extendable-turret": ExtendableTurretRules,
  "solaris7-mechs": Solaris7MechRules,
  "solaris7-vehicles": Solaris7VehicleRules,
  "tank-bunker": TankBunkerRules,
};

function ClassPage({ type }: { type: FanTroClass }) {
  const parts = [
    { title: "Fluff", paragraphs: type.fluff },
    { title: "Rules", paragraphs: type.rules },
  ];
  return (
    <EntryPage back={BACK} title={type.name} by={<Link to={creatorHref("team")}>{`By the ${TEAM}`}</Link>} line={type.short} source={<p>{SALVAGE_RIGHTS_PUBLISHER.licence}</p>}>
      <p>{type.summary}</p>
      {parts.map(({ title, paragraphs }) => (
        <section key={title} aria-label={`${type.name} ${title.toLowerCase()}`}>
          <h2>{title}</h2>
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </section>
      ))}
      <h2>Units</h2>
      <p className="ft-links">
        {SALVAGE_RIGHTS_PUBLISHER.units
          .filter((unit) => unit.classId === type.id)
          .map((unit) => (
            <Link key={unit.id} className="bt-button bt-button--secondary" to={unitHref(teamSamplesForUnit(unit.id)[0]?.id ?? unit.id)}>
              {unit.name}
            </Link>
          ))}
      </p>
      {type.others !== undefined && (
        <section aria-label={`Other makers' ${type.name} rules`}>
          <h2>{`Other makers' ${type.name} rules`}</h2>
          <p>These are links only. Our units and builders use the rules above, not these.</p>
          <ul>
            {type.others.map(({ name, by, line, url, note }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noreferrer">
                  {name}
                </a>{" "}
                {`by ${by}. ${line}`}
                {note !== undefined && <p>{note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </EntryPage>
  );
}

export default function RulePage() {
  const [params] = useSearchParams();
  const id = params.get("id");
  // Rebuilt designs were listed here once. They are units: an old link goes to the team's units.
  if (id === "rebuilt-designs") return <Navigate to={`${FAN_UNITS_PAGE}?maker=${encodeURIComponent(TEAM)}`} replace />;
  // So was this book, whose missiles and sights are equipment.
  if (id === ORION_SITE_ID) return <Navigate to={`${GEAR_PAGE}?maker=${encodeURIComponent(ORION)}`} replace />;
  const type = SALVAGE_RIGHTS_PUBLISHER.classes.find((one) => one.id === id);
  if (type !== undefined) return <ClassPage type={type} />;
  const site = siteRules(id);
  // A campaign or a tournament was listed here once: its page is under Fan scenarios.
  const game = site?.game === undefined ? HOUSE_CAMPAIGNS.find((one) => one.id === id)?.id : rulePageOf(site);
  if (game !== undefined) return <Navigate to={scenarioHref(game)} replace />;
  if (site !== undefined)
    return (
      <EntryPage back={site.tool ? AIDS_BACK : BACK} title={site.name} by={<Link to={siteHref(site.id)}>{`From ${site.maker}`}</Link>} line={site.line}>
        <SiteRulesText site={site} />
      </EntryPage>
    );
  const rule = HOUSE_RULES.find((one) => one.id === id);
  if (rule === undefined) return <NotFound back={BACK} what="rule" />;
  const WriteUp = WRITE_UPS[rule.id];
  return (
    <EntryPage back={BACK} title={rule.name} by={rule.site === undefined ? <Link to={SOLARIS7_HOME}>From the players of Solaris7</Link> : <Link to={siteHref(rule.site)}>From the BattleTech forums</Link>} line={rule.line}>
      <WriteUp top />
    </EntryPage>
  );
}
