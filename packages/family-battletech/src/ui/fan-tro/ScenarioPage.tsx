// One battle from a fan site, in our words (data/site-scenarios.ts), with the link to its page. A campaign's or a tournament's own rules open here too.
import { EntryPage } from "@salvage-rights/shared";
import { Link, useSearchParams } from "react-router";
import { ARCHAEOLOGY_LEADS } from "../../data/archaeology-leads";
import { siteRules } from "../../data/site-rules";
import { SITE_SCENARIOS } from "../../data/site-scenarios";
import { SCENARIOS_PAGE, SOLARIS7_HOME, siteHref, unitHref } from "./archaeology";
import { RuleList } from "./HexapodRules";
import { readWords } from "./forum";
import { HOUSE_CAMPAIGNS } from "./house-rules";
import NotFound from "./NotFound";
import SiteRulesText from "./SiteRulesText";
import { ArmouryRpgRules, StablesRpgRules } from "./Solaris7CampaignRules";
import { translated } from "./translate";
import "../classic.scss";
import "./fan-tro.scss";

const BACK = { to: SCENARIOS_PAGE, label: "Fan scenarios" };
const WRITE_UPS = { "armoury-rpg": ArmouryRpgRules, "stables-rpg": StablesRpgRules };

export default function ScenarioPage() {
  const [params] = useSearchParams();
  const id = params.get("id");
  const game = siteRules(id);
  if (game?.game !== undefined)
    return (
      <EntryPage back={BACK} title={game.name} by={<Link to={siteHref(game.id)}>{`From ${game.maker}`}</Link>} line={game.line}>
        <SiteRulesText site={game} />
      </EntryPage>
    );
  const campaign = HOUSE_CAMPAIGNS.find((one) => one.id === id);
  if (campaign !== undefined) {
    const WriteUp = WRITE_UPS[campaign.id];
    return (
      <EntryPage back={BACK} title={campaign.name} by={<Link to={SOLARIS7_HOME}>From the players of Solaris7</Link>} line={campaign.line}>
        <WriteUp />
      </EntryPage>
    );
  }
  const scenario = SITE_SCENARIOS.find((one) => one.id === id);
  if (scenario === undefined) return <NotFound back={BACK} what="scenario" />;
  const { site, maker, name, line, url, language, pages, units, parts, ours, readOn, force } = scenario;
  const gone = ARCHAEOLOGY_LEADS.find((lead) => lead.id === site)?.offline === true;
  const english = language === undefined ? undefined : translated(url);
  return (
    <EntryPage
      back={BACK}
      title={name}
      by={<Link to={siteHref(site)}>{`From ${maker}`}</Link>}
      line={line}
      source={
        <>
          <p>{readOn !== undefined ? `This is from a topic on the forum of battletech.com, ${readWords(readOn)}. The wording here is ours, and the topic has the rest.` : gone ? "The site is no longer online. The wording here is ours, and the link opens a saved copy of its page." : "The site is still online, so the wording here is ours. Its page has the story and any pictures."}</p>
          <p className="ft-links">
            <a className="bt-button bt-button--secondary" href={url} target="_blank" rel="noreferrer">
              {gone ? "Saved copy of the page" : readOn !== undefined ? "The topic on the forum" : language === undefined ? "Original page" : `Original page, in ${language}`}
            </a>
            {english !== undefined && (
              <a className="bt-button bt-button--secondary" href={english} target="_blank" rel="noreferrer">
                In English, by Google
              </a>
            )}
          </p>
          {pages !== undefined && (
            <p className="ft-links">
              {pages.map(([title, address]) => (
                <a key={address} className="bt-button bt-button--secondary" href={address} target="_blank" rel="noreferrer">
                  {`${title}: its page`}
                </a>
              ))}
            </p>
          )}
        </>
      }
    >
      <section className="ft-house-rule" aria-labelledby="ft-scenario">
        <h2 id="ft-scenario">{force === true ? "The force" : "The battle"}</h2>
        <RuleList rules={parts.map(([title, text]) => ({ letter: "", title, text }))} />
        {units !== undefined && (
          <p>
            {"Its machines, ready to play: "}
            {units.map(([title, unit], i) => (
              <span key={unit}>
                {i > 0 && ", "}
                <Link to={unitHref(unit)}>{title}</Link>
              </span>
            ))}
            .
          </p>
        )}
        {ours !== undefined && <p>{`Our note: ${ours}`}</p>}
      </section>
    </EntryPage>
  );
}
