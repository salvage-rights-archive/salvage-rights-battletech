// One creator: for the two whose work we have in full, who they are, their terms, and their units, gear and rules; for everyone else, what we count, where it is from,
// and a link to each work that has a page.
import { DigestStatus, EntryPage, useDigest } from "@salvage-rights/shared";
import type { ReactNode } from "react";
import { Link, useSearchParams } from "react-router";
import { SALVAGE_RIGHTS_PUBLISHER } from "../../data/fan-tro";
import { peopleOf } from "../../data/people";
import { SOLARIS7_COMMANDS_DIGEST } from "../../data/solaris7-commands";
import type { Solaris7Command } from "../../data/solaris7-commands";
import { SOLARIS7_WRITINGS_DIGEST } from "../../data/solaris7-writings";
import type { Solaris7Writing } from "../../data/solaris7-writings";
import { CREATORS_PAGE, FAN_UNITS_PAGE, GEAR_PAGE, RULES_PAGE } from "./archaeology";
import { WORK_KINDS, creatorByName, creatorMeta, writesOnSolaris7 } from "./creators";
import type { Creator, CreatorWork } from "./creators";
import { PLEIADES, TEAM, count, designerNamed } from "./fan-lists";
import NotFound from "./NotFound";
import { PLEIADES_RIGHTS } from "./PleiadesParts";
import { authorHref, plainName } from "./solaris7-authors";
import "../classic.scss";
import "./fan-tro.scss";

const BACK = { to: CREATORS_PAGE, label: "By creator" };
const listOf = (page: string, maker: string): string => `${page}?maker=${encodeURIComponent(maker)}`;
const CREATORS = {
  pleiades: {
    about:
      "Homebrew equipment and ready-made designs from the r/NormalBattletech posts by u/PleiadesMechworks. The Classic BattleTech home offers the same designs as ready-made units under the two current editions.",
    rights: PLEIADES_RIGHTS,
    links: [
      { name: "Units", to: listOf(FAN_UNITS_PAGE, PLEIADES) },
      { name: "Equipment", to: listOf(GEAR_PAGE, PLEIADES) },
    ],
  },
  team: {
    about: SALVAGE_RIGHTS_PUBLISHER.intro,
    rights: SALVAGE_RIGHTS_PUBLISHER.licence,
    links: [
      { name: "Units", to: listOf(FAN_UNITS_PAGE, TEAM) },
      { name: "Rules", to: listOf(RULES_PAGE, TEAM) },
    ],
  },
} as const;

function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="ft-entry">
      <summary>
        <span className="ft-entry__name">{title}</span>
      </summary>
      <div className="ft-entry__body">{children}</div>
    </details>
  );
}
function Works({ works }: { works: readonly CreatorWork[] }) {
  return (
    <ul>
      {works.map(({ title, to, href }, i) => (
        <li key={i}>
          {to !== undefined ? (
            <Link to={to}>{title}</Link>
          ) : (
            <a href={href} target="_blank" rel="noreferrer">
              {title}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
/** What a player wrote on the old Solaris7 and the commands they listed there. */
function OldSolaris7({ name }: { name: string }) {
  const writings = useDigest<readonly Solaris7Writing[]>(SOLARIS7_WRITINGS_DIGEST);
  const commands = useDigest<readonly Solaris7Command[]>(SOLARIS7_COMMANDS_DIGEST);
  if (writings.data === undefined || commands.data === undefined) {
    const { problem, retry } = writings.data === undefined ? writings : commands;
    return <DigestStatus what="the works on the old Solaris7" problem={problem} retry={retry} />;
  }
  const same = (one: string): boolean => (plainName(one) || one) === (plainName(name) || name);
  const works = writings.data.filter((work) => peopleOf(work.author).some(same));
  const theirs = commands.data.filter((command) => peopleOf(command.player).some(same));
  return (
    <>
      {works.length > 0 && (
        <Fold title={`Stories and articles on the old Solaris7 (${String(works.length)})`}>
          <ul>
            {works.map((work, i) => (
              <li key={i}>
                {work.read === undefined ? work.title : <a href={work.read} target="_blank" rel="noreferrer">{work.title}</a>}{" "}
                <span className="ft-entry__meta">{[...(work.kind === undefined ? [] : [work.kind]), ...(work.posted === undefined ? [] : [work.posted]), ...(work.read === undefined ? ["only the title was saved"] : [])].join(" · ")}</span>
              </li>
            ))}
          </ul>
        </Fold>
      )}
      {theirs.length > 0 && (
        <Fold title={`Commands on the old Solaris7 (${String(theirs.length)})`}>
          <ul>
            {theirs.map((command, i) => (
              <li key={i}>
                {command.name} <span className="ft-entry__meta">{`${command.faction} · ${command.posted}`}</span>
              </li>
            ))}
          </ul>
        </Fold>
      )}
    </>
  );
}

function Maker({ who }: { who: Creator }) {
  const { name, author, sites, works, layouts } = who;
  const designer = designerNamed(name);
  const places = sites.length + (author !== undefined || writesOnSolaris7(who) ? 1 : 0);
  return (
    <EntryPage
      back={BACK}
      title={name}
      line={creatorMeta(who)}
      actions={
        <>
          {layouts > 0 && designer !== undefined && (
            <Link className="bt-button" to={`${FAN_UNITS_PAGE}?creator=${encodeURIComponent(designer)}`}>
              Units in the app
            </Link>
          )}
          {author !== undefined && (
            <Link className="bt-button" to={authorHref(author.name)}>
              Designs on Solaris7
            </Link>
          )}
        </>
      }
      source={places > 1 && !who.group ? <p>These works are together because the name is the same. On different sites it can be two people.</p> : undefined}
    >
      {sites.length > 0 && (
        <section aria-labelledby="ft-creator-sites">
          <h2 id="ft-creator-sites">Sites</h2>
          <ul>
            {sites.map(({ id, title, to, href, works: held, shared }) => (
              <li key={id}>
                {to !== undefined ? <Link to={to}>{title}</Link> : <a href={href} target="_blank" rel="noreferrer">{title}</a>} <span className="ft-entry__meta">{`${count(held, "work", "works")}${shared ? ", made with others" : ""}`}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {WORK_KINDS.map((kind) => {
        const those = works.filter((work) => work.kind === kind);
        return those.length === 0 ? null : (
          <Fold key={kind} title={`${kind} (${String(those.length)})`}>
            <Works works={those} />
          </Fold>
        );
      })}
      {writesOnSolaris7(who) && <OldSolaris7 name={name} />}
    </EntryPage>
  );
}

export default function CreatorPage() {
  const [params] = useSearchParams();
  const id = params.get("id");
  const name = params.get("name");
  if (name !== null) {
    const who = creatorByName(name);
    return who === undefined ? <NotFound back={BACK} what="creator" /> : <Maker who={who} />;
  }
  if (id !== "pleiades" && id !== "team") return <NotFound back={BACK} what="creator" />;
  const { about, rights, links } = CREATORS[id];
  const who = creatorByName(id === "team" ? TEAM : PLEIADES);
  return (
    <EntryPage
      back={BACK}
      title={who?.name ?? id}
      line={who === undefined ? "" : creatorMeta(who)}
      actions={links.map(({ name, to }) => (
        <Link key={name} className="bt-button" to={to}>
          {name}
        </Link>
      ))}
      source={<p>{rights}</p>}
    >
      <p>{about}</p>
    </EntryPage>
  );
}
