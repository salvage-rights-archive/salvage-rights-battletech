// One piece of fan-made gear: what its maker printed, its figures in our games, and where it came from.
import { DigestStatus, EntryPage } from "@salvage-rights/shared";
import { Link, Navigate, useLocation, useSearchParams } from "react-router";
import { MEKTEK } from "../../data/mektek-gear";
import { HEAVY_METAL_MAKER, SSW_LIST_MAKER } from "../../data/heavy-metal-gear";
import { PLEIADES_PILOT_SUIT } from "../../data/pleiades-mechworks";
import { SITE_GEAR_NOTES } from "../../data/site-gear";
import type { GearNote, TableGear } from "../../data/site-gear";
import { siteRules } from "../../data/site-rules";
import { PagePart, PageTabs } from "../frame/PageTabs";
import { GEAR_PAGE, RULES_PAGE, SOLARIS7_HOME, creatorHref, gearHref, siteHref } from "./archaeology";
import { EquipmentBody, EquipmentEntry } from "./ArchaeologyEntries";
import { AMMO_WEAPONS, GEAR, GEAR_ROWS, PILOT_SUIT, PLEIADES, SOLARIS7, isEquipmentPage, useWeaponPages, tableGear, tableMaker, weaponIdOf, weaponRow } from "./fan-lists";
import type { Gear } from "./fan-lists";
import NotFound from "./NotFound";
import { RolePlayingFigures, rolePlayingItem } from "./personnel";
import { PleiadesItem, PleiadesSource, WithPosts } from "./PleiadesParts";
import { PostFluff } from "./PostText";
import RulesUsed, { siteRulesUsed } from "./RulesUsed";
import { POSTED_AGAIN, WeaponBody } from "./Solaris7Weapons";
import "../classic.scss";
import "./fan-tro.scss";

const BACK = { to: GEAR_PAGE, label: "Fan equipment" };
const RULES_BACK = { to: RULES_PAGE, label: "Fan rules" };

function WeaponPage({ id }: { id: number }) {
  const { data, problem, retry } = useWeaponPages();
  if (data === undefined) {
    return (
      <EntryPage back={BACK} title="Solaris7 weapon" line="A page of the old Solaris7 site.">
        <DigestStatus what="the page" problem={problem} retry={retry} />
      </EntryPage>
    );
  }
  const page = data.find((one) => one.id === id);
  if (page === undefined) return <NotFound back={BACK} what="item" />;
  const { name, meta } = weaponRow(page);
  const personal = rolePlayingItem(`solaris7-page-${String(id)}`);
  return (
    <EntryPage back={isEquipmentPage(page) ? BACK : RULES_BACK} title={name} by={<Link to={SOLARIS7_HOME}>From the old Solaris7 site</Link>} line={meta}>
      {personal === undefined ? (
        <WeaponBody page={page} pages={data} />
      ) : (
        <PageTabs label="Figures for">
          <PagePart id="role-playing" name="Role-playing">
            <RolePlayingFigures item={personal} />
          </PagePart>
          <PagePart id="board-game" name="Board game">
            <p>The unit builders do not offer it. These are the figures its Solaris7 page prints.</p>
            <WeaponBody page={page} pages={data} />
          </PagePart>
        </PageTabs>
      )}
    </EntryPage>
  );
}

function PilotSuitPage() {
  return (
    <EntryPage
      back={BACK}
      title="Pilot Suit Interface"
      by={<Link to={creatorHref("pleiades")}>{`By ${PLEIADES}`}</Link>}
      line="A cockpit: the Classic editor offers it with the other cockpits."
      source={<PleiadesSource name="Pilot Suit Interface" book={PLEIADES_PILOT_SUIT} />}
    >
      <WithPosts>
        {(posts) => {
          const fluff = posts.posts[PLEIADES_PILOT_SUIT];
          return fluff === undefined ? null : <PostFluff name="Pilot Suit and Cockpit" fluff={fluff} />;
        }}
      </WithPosts>
    </EntryPage>
  );
}

function HowItPlays({ note }: { note: Pick<GearNote, "text" | "ours"> | undefined }) {
  if (note === undefined) return null;
  return (
    <section aria-label="How it plays">
      <h2>How it plays</h2>
      <p>{note.text}</p>
      {note.ours !== undefined && <p className="ft-rules__ours">{`Our part: ${note.ours}`}</p>}
    </section>
  );
}

/** An item that no builder offers. */
function TableItemPage({ item }: { item: TableGear }) {
  const maker = tableMaker(item);
  return (
    <EntryPage
      back={BACK}
      title={item.name}
      by={item.by === undefined ? `From ${maker}` : `By ${item.by}, from ${maker}`}
      line={`${item.kind}, ${item.figure.charAt(0).toLowerCase()}${item.figure.slice(1)}`}
      source={
        <p className="ft-links">
          <Link className="bt-button bt-button--secondary" to={siteHref(item.site)}>
            {"The site's page"}
          </Link>
          <a className="bt-button bt-button--secondary" href={item.page} target="_blank" rel="noreferrer">
            Where its figures are from
          </a>
        </p>
      }
    >
      <HowItPlays note={item} />
      <p>The unit builders do not offer it: use it at the table. The wording is ours. It is not OFFICIAL.</p>
      <RulesUsed rules={siteRulesUsed(item.site)} />
    </EntryPage>
  );
}

/** The ammunition of a weapon, on the weapon's page: it has no row of its own on the list. */
function Ammunition({ of: { row: weapon } }: { of: Gear }) {
  const rounds = GEAR.filter(({ row }) => AMMO_WEAPONS.get(row.id) === weapon.id);
  if (rounds.length === 0) return null;
  return (
    <section aria-label="Ammunition">
      <h2>Ammunition</h2>
      {rounds.map(({ row }) => (
        <EquipmentEntry key={row.id} row={row} />
      ))}
    </section>
  );
}

export default function GearItemPage() {
  const [params] = useSearchParams();
  const { state } = useLocation() as { state: unknown };
  const id = params.get("id");
  const weapon = weaponIdOf(id);
  // An old link to a second posting opens the first, which has both.
  const first = weapon === undefined ? undefined : POSTED_AGAIN.get(weapon);
  if (first !== undefined) return <Navigate to={gearHref(`solaris7-page-${String(first)}`)} replace state={state} />;
  if (weapon !== undefined) return <WeaponPage id={weapon} />;
  if (id === PILOT_SUIT) return <PilotSuitPage />;
  const table = tableGear(id);
  if (table !== undefined) return <TableItemPage item={table} />;
  const gear = GEAR.find((one) => one.row.id === id);
  if (gear === undefined) return <NotFound back={BACK} what="item" />;
  // An old link to plain ammunition opens its weapon.
  const weaponOfAmmo = AMMO_WEAPONS.get(gear.row.id);
  if (weaponOfAmmo !== undefined) return <Navigate to={gearHref(weaponOfAmmo)} replace state={state} />;
  const { row, maker, site, page: own, note } = gear;
  const line = GEAR_ROWS.find((one) => one.id === row.id)?.meta ?? "";
  // Its site is still online: the item links its own page there.
  const rules = siteRules(site);
  const page = SITE_GEAR_NOTES.find((one) => one.ids.includes(row.id))?.page ?? rules?.pages[0]?.[1];
  if (own !== undefined) {
    return (
      <EntryPage
        back={BACK}
        title={row.name}
        by={`From ${maker}`}
        line={line}
        source={
          <p className="ft-links">
            {site !== undefined && (
              <Link className="bt-button bt-button--secondary" to={siteHref(site)}>
                {"The site's page"}
              </Link>
            )}
            <a className="bt-button bt-button--secondary" href={own} target="_blank" rel="noreferrer">
              {maker === MEKTEK ? "Its maker's post about the issue" : "Where its figures are from"}
            </a>
          </p>
        }
      >
        <EquipmentBody row={row} />
        <HowItPlays note={note} />
        <Ammunition of={gear} />
        <RulesUsed rules={siteRulesUsed(site)} />
      </EntryPage>
    );
  }
  if (maker === SOLARIS7) {
    return (
      <EntryPage back={BACK} title={row.name} by={<Link to={SOLARIS7_HOME}>From the old Solaris7 site</Link>} line={line} source={<p>{row.credit}</p>}>
        <EquipmentBody row={row} />
        <HowItPlays note={note} />
        <Ammunition of={gear} />
      </EntryPage>
    );
  }
  if (maker === SSW_LIST_MAKER) {
    return (
      <EntryPage back={BACK} title={row.name} by="From a list for Solaris Skunk Werks" line={line} source={<p>{row.credit}</p>}>
        <EquipmentBody row={row} />
        <Ammunition of={gear} />
        <RulesUsed rules={siteRulesUsed(site)} />
      </EntryPage>
    );
  }
  if (maker === HEAVY_METAL_MAKER) {
    return (
      <EntryPage back={BACK} title={row.name} by="From players' design files" line={line} source={<p>Its figures are from design files of Heavy Metal Pro and Heavy Metal Vehicle, two unit builders of the 1990s and 2000s. The files do not name who made it.</p>}>
        <EquipmentBody row={row} />
        <Ammunition of={gear} />
        <RulesUsed rules={siteRulesUsed(site)} />
      </EntryPage>
    );
  }
  if (site === undefined) {
    return (
      <EntryPage back={BACK} title={row.name} by={<Link to={creatorHref("pleiades")}>{`By ${maker}`}</Link>} line={line} source={<PleiadesSource name={row.name} book={row.cite.book} />}>
        <WithPosts>
          {(posts) => (
            <PleiadesItem row={row} posts={posts}>
              <Ammunition of={gear} />
            </PleiadesItem>
          )}
        </WithPosts>
      </EntryPage>
    );
  }
  return (
    <EntryPage
      back={BACK}
      title={row.name}
      by={`From ${maker}`}
      line={line}
      source={
        <p className="ft-links">
          <Link className="bt-button bt-button--secondary" to={siteHref(site)}>
            {rules === undefined ? "The site's page, with its address and archived copy" : "The site's page"}
          </Link>
          {rules !== undefined && (
            <a className="bt-button bt-button--secondary" href={page} target="_blank" rel="noreferrer">
              Original page
            </a>
          )}
        </p>
      }
    >
      <EquipmentBody row={row} />
      <HowItPlays note={note} />
      <Ammunition of={gear} />
      <RulesUsed rules={siteRulesUsed(site)} />
    </EntryPage>
  );
}
