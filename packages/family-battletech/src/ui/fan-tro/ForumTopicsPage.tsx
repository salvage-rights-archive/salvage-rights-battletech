// The fan topics of the official BattleTech forums: a list of links, so that they can be found.
import { DigestStatus, ListPage, filterOptions } from "@salvage-rights/shared";
import { useMemo } from "react";
import { FORUM_ID, FORUM_KINDS, forumRows, useForum } from "./forum";
import { siteHref } from "./archaeology";
import "../classic.scss";
import "./fan-tro.scss";

export default function ForumTopicsPage() {
  const { data, problem, retry } = useForum();
  const rows = useMemo(() => forumRows(data ?? {}), [data]);
  return (
    <ListPage
      back={{ to: siteHref(FORUM_ID), label: "The forums" }}
      title="On the BattleTech forums"
      line="Fan units, stories, gear and rules on the official BattleTech forums. Each title opens its topic there."
      searchLabel="Search by title, name or kind"
      noun={["topic", "topics"]}
      rows={rows}
      filters={[
        { id: "kind", label: "Show", all: "Every kind", options: filterOptions(rows, "kind", FORUM_KINDS) },
        { id: "by", label: "Started by", all: "Everyone", options: filterOptions(rows, "by") },
      ]}
      status={data === undefined ? <DigestStatus what="the list of topics" problem={problem} retry={retry} /> : undefined}
      about={
        <>
          <p>
            We do not collect anything from the forums, because their terms forbid it. This list was made from copies of the forums at the Internet Archive, and each entry gives the date of its
            copy. A few topics have none: we opened those ourselves in a browser, and they give that day. We keep only the title, the name that started the topic and the links.
          </p>
          <p>The list is not complete. The kinds were sorted by title and board, so some may be wrong. A topic whose number we do not know opens its archived copy.</p>
        </>
      }
    />
  );
}
