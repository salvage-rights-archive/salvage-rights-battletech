// One story of the Fan fiction list that was posted in parts: its chapters in their order, each opened where it is kept.
import { AlsoLink, DigestStatus, EntryPage } from "@salvage-rights/shared";
import type { ListRow } from "@salvage-rights/shared";
import { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import { LIVE_FICTION_PAGE } from "./archaeology";
import { FICTION_STORIES, TITLE_ONLY, forumStories, solaris7Stories, useWiki, useWritings, wikiRows } from "./fiction";
import { storiesOf } from "./chapters";
import { COPY_WORDS, useForum } from "./forum";
import NotFound from "./NotFound";
import "../classic.scss";
import "./fan-tro.scss";

/** A run longer than this gets small boxes, so that it fits on a phone. */
const LONG_RUN = 20;
const BACK = { to: LIVE_FICTION_PAGE, label: "Fan fiction" };

function Chapter({ row: { name, meta, href, to, also } }: { row: ListRow }) {
  const copy = COPY_WORDS.exec(meta)?.[0];
  return (
    <li>
      {to !== undefined ? (
        <Link to={to}>{name}</Link>
      ) : href !== undefined ? (
        <a href={href} target="_blank" rel="noreferrer">
          {name}
        </a>
      ) : (
        <span className="ft-issues__none">
          {name}
          <span className="ft-entry__meta">{TITLE_ONLY}</span>
        </span>
      )}
      {copy !== undefined && <span className="ft-entry__meta">{copy}</span>}
      {also !== undefined && <AlsoLink also={also} />}
    </li>
  );
}

export default function StoryPage() {
  const id = useSearchParams()[0].get("id");
  const writings = useWritings();
  const wiki = useWiki();
  const forum = useForum();
  const stories = useMemo(
    () => [...FICTION_STORIES, ...solaris7Stories(writings.data ?? []), ...storiesOf(wikiRows(wiki.data ?? {}, forum.data)), ...(wiki.data === undefined ? [] : storiesOf(forumStories(forum.data ?? {}, wiki.data)))],
    [writings.data, wiki.data, forum.data],
  );
  const story = stories.find((one) => one.row.id === id && one.chapters.length > 0);
  if (story === undefined) {
    const waiting = [writings, wiki, forum].find((one) => one.data === undefined);
    return waiting === undefined ? <NotFound back={BACK} what="story" /> : <DigestStatus what="the story" problem={waiting.problem} retry={waiting.retry} />;
  }
  const { row, chapters } = story;
  return (
    <EntryPage back={BACK} title={row.name} line={row.meta} source={<p>Each part is read where it is kept. The work belongs to its writers.</p>}>
      <ol className={chapters.length > LONG_RUN ? "ft-issues ft-issues--long" : "ft-issues"} aria-label="Chapters">
        {chapters.map((one) => (
          <Chapter key={one.id} row={one} />
        ))}
      </ol>
    </EntryPage>
  );
}
