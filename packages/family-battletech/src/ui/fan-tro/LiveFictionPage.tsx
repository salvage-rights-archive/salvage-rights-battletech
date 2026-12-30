// Fan fiction, anthologies, and comics: works on sites that are still online, each linked where it lives (we keep none of their text: owner ruling
// 2026-12-20, a live site should get the readers), and the stories of the old Solaris7 site. The list opens by title and can go by author.
import { DigestStatus, ListPage, filterOptions, missingSiteUrl } from "@salvage-rights/shared";
import { useMemo } from "react";
import { Link } from "react-router";
import type { LiveFictionWork } from "../../data/live-fiction";
import { CREATORS_PAGE, FAN_TRO_HOME } from "./archaeology";
import { storiesOf } from "./chapters";
import { FICTION_KINDS, FICTION_STORIES, FICTION_SORTS, READING, WITH_UNIT, forumStories, solaris7Stories, useWiki, useWritings, wikiRows } from "./fiction";
import { useForum } from "./forum";
import { translated } from "./translate";
import "../classic.scss";
import "./fan-tro.scss";

/** One work, linked on its site. */
export function LiveWork({ work: [title, credit, kind, url], language }: { work: LiveFictionWork; language: string | undefined }) {
  const english = language === undefined ? undefined : translated(url);
  return (
    <li>
      <a href={url} target="_blank" rel="noreferrer">
        {title}
      </a>
      <span className="ft-entry__meta">{[kind, language === undefined ? "" : `in ${language}`, credit].filter((part) => part !== "").join(" · ")}</span>
      {english !== undefined && (
        <a href={english} target="_blank" rel="noreferrer" aria-label={`Read in English (Google Translate): ${title}`}>
          Read in English (Google Translate)
        </a>
      )}
    </li>
  );
}

function MissingStory({ sought }: { sought: string }) {
  return (
    <p>
      {sought === "" ? "Do you know a story or a site we are missing? " : `Is “${sought}” missing here? `}
      <a href={missingSiteUrl(sought)} target="_blank" rel="noreferrer">
        Ask us to add it
      </a>
      . The form is on GitHub, needs a free account there, and is public.
    </p>
  );
}

export default function LiveFictionPage() {
  const writings = useWritings();
  const wiki = useWiki();
  const forum = useForum();
  const rows = useMemo(
    // Which of the forum's stories the wiki has too is known only when both are here.
    () => [...FICTION_STORIES, ...solaris7Stories(writings.data ?? []), ...storiesOf(wikiRows(wiki.data ?? {}, forum.data)), ...(wiki.data === undefined ? [] : storiesOf(forumStories(forum.data ?? {}, wiki.data)))].map((story) => story.row),
    [writings.data, wiki.data, forum.data],
  );
  const loading = writings.data === undefined || wiki.data === undefined || forum.data === undefined;
  return (
    <ListPage
      back={{ to: FAN_TRO_HOME, label: "Fan TROs" }}
      title="Fan fiction"
      line="Stories, novels and comics by BattleTech fans, each opened where it is kept. None is OFFICIAL."
      searchLabel="Search by title, author, kind or site"
      noun={["work", "works"]}
      rows={rows}
      filters={[
        { id: "kind", label: "Kind", all: "Every kind", options: filterOptions(rows, "kind", FICTION_KINDS) },
        { id: "read", label: "Where to read", all: "Anywhere", options: filterOptions(rows, "read", READING) },
        { id: "site", label: "Site", all: "All sites", options: filterOptions(rows, "site") },
        { id: "unit", label: "Units", all: "Any story", options: filterOptions(rows, "unit", [WITH_UNIT]) },
      ]}
      sorts={FICTION_SORTS}
      status={
        loading ? (
          <>
            {writings.data === undefined && <DigestStatus what="the old Solaris7 site's stories" problem={writings.problem} retry={writings.retry} />}
            {wiki.data === undefined && <DigestStatus what="the Fanon Wiki's stories" problem={wiki.problem} retry={wiki.retry} />}
            {forum.data === undefined && <DigestStatus what="the BattleTech forums' stories" problem={forum.problem} retry={forum.retry} />}
          </>
        ) : undefined
      }
      whenNone={(sought) => (loading ? undefined : <MissingStory sought={sought} />)}
      about={
        <>
          <p>
            A work on a site that is still online is read there: we keep none of its text in the app. Where it is not in English,
            Translate opens the same page through Google Translate, which gets the sense but not the style; it cannot open PDFs this way, and a few sites refuse it. Where a site is gone, its stories open at the Internet
            Archive, those of the old Solaris7 too; some have adult language. A story of which only the title was saved is not on this list: its title is on its writer&apos;s page.
          </p>
          <p>A story posted in chapters is one entry, which opens a page with its chapters. A search finds it by a chapter&apos;s title too.</p>
          <p>Some stories end in the record sheet of a new unit. Those say so, and Unit opens it, built and ready to play, or on Mordel where it already was.</p>
          <p>
            Everything someone wrote, here and elsewhere, is on their page in <Link to={CREATORS_PAGE}>By creator</Link>.
          </p>
          <MissingStory sought="" />
        </>
      }
    />
  );
}
