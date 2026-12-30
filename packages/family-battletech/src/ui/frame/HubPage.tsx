// An area's own page: a heading, one line, and a panel for each group of links.
import { useId } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { battletechImage } from "../../artwork/images";
import type { NavItem } from "./areas";

export interface HubSection {
  readonly name: string;
  readonly line?: string;
  /** The id of a picture beside the links on a wide screen. It is decoration: the heading says what the panel is. */
  readonly picture?: string;
  readonly links: readonly HubLink[];
}
/** A link of a panel, with the id of a small picture beside its name, or none. */
export interface HubLink extends NavItem {
  /** The address is on another site, and opens in a new tab. */
  readonly outside?: boolean;
  /** A few words after the link. */
  readonly note?: string;
  readonly picture?: string | undefined;
}

function Section({ name, line, picture, links }: HubSection) {
  const id = useId();
  return (
    <section className={picture === undefined ? "bt-hub__section" : "bt-hub__section bt-hub__section--picture"} aria-labelledby={id}>
      {picture !== undefined && <img src={battletechImage(picture).src} alt="" width={104} height={104} />}
      <div>
        <h2 id={id}>{name}</h2>
        {line !== undefined && <p>{line}</p>}
        <ul className={links.some((link) => link.picture !== undefined) ? "bt-hub__pictured" : undefined}>
          {links.map((link) => (
            <li key={link.name}>
              {link.outside === true ? (
                <a href={link.to} target="_blank" rel="noreferrer">
                  {link.name}
                </a>
              ) : (
                <Link to={link.to}>
                  {link.picture !== undefined && <img src={battletechImage(link.picture).src} alt="" width={72} height={54} loading="lazy" />}
                  {link.name}
                </Link>
              )}
              {link.note !== undefined && <span className="bt-hub__note">{` ${link.note}`}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HubPage({ title, line, sections }: { title: string; line: ReactNode; sections: readonly HubSection[] }) {
  return (
    <div className="sr-page bt-hub">
      <h1>{title}</h1>
      <p className="bt-hub__line">{line}</p>
      <div className="bt-hub__sections">
        {sections.map((section) => (
          <Section key={section.name} {...section} />
        ))}
      </div>
    </div>
  );
}
