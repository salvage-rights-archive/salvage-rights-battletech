// One chassis: its model to choose, the ways to open it, what its maker told of it, and where it came from.
import { MEKTEK_POSTS } from "../../data/mektek-gear";
import { MEX_PAGE } from "../../data/mex-aero";
import { DigestStatus, EntryPage, RIGHTS_REQUEST_URL, imageAlt, useDigest } from "@salvage-rights/shared";
import { useState, type ReactNode } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import { DRAGONS_TEETH, DRAGONS_TEETH_DIGEST } from "../../data/dragons-teeth-ships";
import { SALVAGE_RIGHTS_PUBLISHER } from "../../data/fan-tro";
import { HENDERSON, HENDERSON_DIGEST } from "../../data/henderson";
import { PLEIADES_AERO } from "../../data/pleiades-aero";
import { PLEIADES_DESIGNS, pleiadesDesignId } from "../../data/pleiades-designs";
import { PLEIADES_SUITS } from "../../data/pleiades-suits";
import { STORY_UNITS } from "../../data/sarna-stories";
import { OTHER_STORY_UNITS } from "../../data/story-mechs";
import { TEAM_SAMPLES } from "../../data/team-samples";
import { FAN_UNITS_PAGE, PRINT_PAGE } from "./archaeology";
import { UnitLinks } from "./ChassisList";
import { UNIT_ROWS } from "./fan-lists";
import { techInEntry } from "./mech-facts";
import { UNKNOWN_DESIGNER, choiceWord, designArtBy, designerLine, designerOf, entryName, optionLabel } from "./fan-units";
import type { FanUnit, PleiadesAnySpec } from "./fan-units";
import ModelPicker from "./ModelPicker";
import NotFound from "./NotFound";
import { versionsHref, versionsKey, versionsWords } from "./other-versions";
import { PleiadesDesign, PleiadesSource, WithPosts, pleiadesLine } from "./PleiadesParts";
import RulesUsed, { rulesOfUnit } from "./RulesUsed";
import { TeamUnit } from "./TeamParts";
import { teamIdeaOf } from "./team-ideas";
import { wiringWords } from "./WiringMark";
import { fullDrawing, isOurLook, lookAfter, unitModels, unitShapes, versionOf } from "./unit-drawings";
import "../classic.scss";
import "./fan-tro.scss";

const PLEIADES_SPECS = new Map<string, PleiadesAnySpec>([...PLEIADES_DESIGNS, ...PLEIADES_SUITS, ...PLEIADES_AERO].map((spec) => [pleiadesDesignId(spec), spec]));
const BACK = { to: FAN_UNITS_PAGE, label: "Fan units" };

/** The sites that are gone and whose pages told stories: the digest of each, by its maker. */
const STORIES = new Map([[DRAGONS_TEETH.maker, DRAGONS_TEETH_DIGEST], [HENDERSON.maker, HENDERSON_DIGEST]]);

/** What the pages of a site that is gone tell of its units, by unit id: the words of its maker. */
interface SiteStories {
  readonly units: Readonly<Record<string, Readonly<Partial<Record<"overview" | "capabilities" | "deployment" | "variants", string>>>>>;
}
const PARTS = [["overview", "Its story"], ["capabilities", "Capabilities"], ["deployment", "Deployment"], ["variants", "Variants"]] as const;

function SiteStory({ id, by, digest }: { id: string; by: string; digest: string }) {
  const { data, problem, retry } = useDigest<SiteStories>(digest);
  if (data === undefined) return <DigestStatus what="its story" problem={problem} retry={retry} />;
  const story = data.units[id];
  if (story === undefined) return null;
  return (
    <>
      {PARTS.map(([part, title]) =>
        story[part] === undefined ? null : (
          <section key={part}>
            <h2>{title}</h2>
            {story[part].split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ),
      )}
      <p className="ft-entry__meta">{`Written by ${by}, word for word.`}</p>
    </>
  );
}

/** A name with the full stop of its sentence; one that ends in a stop of its own (User B.) takes no second. */
const sentence = (name: string): string => (name.endsWith(".") ? name : `${name}.`);

function Files({ files }: { files: readonly { size: string; url: string }[] }) {
  return (
    <p className="ft-links">
      {files.map(({ size, url }) => (
        <a key={url} className="bt-button bt-button--secondary" href={url} download>
          {`${size} (${url.endsWith(".zip") ? "STL in a zip" : "STL"})`}
        </a>
      ))}
    </p>
  );
}

interface Told {
  readonly line?: string;
  readonly content?: ReactNode;
  readonly source: ReactNode;
}

/** What the page of a unit holds beyond its links, by who made it. */
function told(unit: FanUnit, models: readonly FanUnit[], name: string): Told {
  // An Omni's base has no spec of its own: its first configuration tells of the chassis.
  const first = unit.omni === undefined ? unit : (models.find((one) => one.omni === unit.omni && one.base !== true) ?? unit);
  const base = unit.base === true;
  const spec = PLEIADES_SPECS.get(base ? first.id : unit.id);
  if (spec !== undefined) {
    const whole = unit.omni === undefined ? undefined : name;
    return {
      ...(base ? {} : { line: pleiadesLine(spec) }),
      content: <WithPosts>{(posts) => <PleiadesDesign spec={spec} first={PLEIADES_SPECS.get(first.id) ?? spec} base={base} whole={whole} posts={posts} />}</WithPosts>,
      source: <PleiadesSource name={whole ?? spec.name} book={spec.book} />,
    };
  }
  const sample = TEAM_SAMPLES.find((one) => one.id === unit.id);
  const own = SALVAGE_RIGHTS_PUBLISHER.units.find((one) => one.id === sample?.unitId);
  if (own !== undefined) {
    return {
      line: own.line,
      source: (
        <>
          <p>{SALVAGE_RIGHTS_PUBLISHER.licence}</p>
          {own.idea !== undefined && (
            <p className="ft-links">
              <a className="bt-button bt-button--secondary" href={own.idea.url} target="_blank" rel="noreferrer">
                {`The original ${own.idea.original} (archived)`}
              </a>
            </p>
          )}
        </>
      ),
    };
  }
  const held = [...STORY_UNITS, ...OTHER_STORY_UNITS].find((one) => one.story === unit.origin);
  if (held !== undefined) {
    const zipped = held.story.endsWith(".zip");
    return {
      source: (
        <>
          {unit.rebuilt !== undefined && <p>{unit.rebuilt}</p>}
          <p>{`${zipped ? "Its record sheet is inside a fan fiction story, in a zip on Sarna.net: read it there." : "It comes from inside a fan fiction story: read that at its own place."}${unit.rebuilt === undefined ? " We built it from that sheet." : ""}`}</p>
          <p>{held.first}</p>
          <p className="ft-links">
            <a className="bt-button bt-button--secondary" href={held.story} target="_blank" rel="noreferrer">
              {zipped ? "The story (zip)" : "The story"}
            </a>
            <Link className="bt-button bt-button--secondary" to={unit.about}>
              {`${unit.maker}: all its work`}
            </Link>
          </p>
        </>
      ),
    };
  }
  if (unit.origin !== undefined && unit.mordel !== undefined) {
    const saved = unit.origin.includes("web.archive.org/");
    return {
      source: (
        <>
          <p>
            {`${unit.origin === MEX_PAGE ? "We found it in meX's library of 1995, a program for BattleTech designs that Sarna.net keeps." : saved ? "Its site is gone from the web; the Internet Archive has a copy of its page." : "Its maker posted it on this site."} Mordel.net has it now: our team entered it there for its maker, so its sheet and card come from there.${unit.configurations === undefined ? "" : ` The import brings its ${String(unit.configurations)} configurations along.`} If you made it and would like it taken down, please `}
            <a href={RIGHTS_REQUEST_URL} target="_blank" rel="noreferrer">
              let us know
            </a>
            .
          </p>
          <p className="ft-links">
            <a className="bt-button bt-button--secondary" href={unit.origin} target="_blank" rel="noreferrer">
              {unit.origin === MEX_PAGE ? "The library it is in (.gz)" : saved ? "Saved copy of its page" : "Original page"}
            </a>
            <Link className="bt-button bt-button--secondary" to={unit.about}>
              {`${unit.maker}: all its work`}
            </Link>
          </p>
        </>
      ),
    };
  }
  if (unit.origin !== undefined) {
    const stories = STORIES.get(unit.maker);
    return {
      ...(stories === undefined ? {} : { content: <SiteStory id={unit.id} by={unit.by ?? unit.maker} digest={stories} /> }),
      source: (
        <>
          {unit.rebuilt !== undefined && <p>{unit.rebuilt}</p>}
          {unit.recovered !== undefined && (
            <p>
              {`${unit.recovered} We recovered it from there and built it from the figures posted. If you made it and would like it taken down, please `}
              <a href={RIGHTS_REQUEST_URL} target="_blank" rel="noreferrer">
                let us know
              </a>
              .
            </p>
          )}
          {unit.recovered === undefined && <p>{unit.gone === true ? "Its site is gone from the web. We built it from the figures its page printed; the Internet Archive has a copy." : `Its page is still online, with its story and pictures: read those there.${unit.rebuilt === undefined ? " We built it from the figures printed there." : ""}`}</p>}
          <p className="ft-links">
            <a className="bt-button bt-button--secondary" href={unit.origin} target="_blank" rel="noreferrer">
              {MEKTEK_POSTS.includes(unit.origin) ? "Its maker's post about the issue" : unit.recovered !== undefined ? `The issue it is in (.${unit.origin.split(".").pop() ?? ""})` : unit.gone === true ? "Saved copy of its page" : "Original page"}
            </a>
            <Link className="bt-button bt-button--secondary" to={unit.about}>
              {`${unit.maker}: all its work`}
            </Link>
          </p>
        </>
      ),
    };
  }
  return {
    source: (
      <>
        <p>Dug out of a site that is gone. Its maker&apos;s page has what was saved, the original address and the archived copy.</p>
        {unit.also !== undefined && <p>{`The same design is in the ${unit.also.maker}, which is still online.`}</p>}
        <p className="ft-links">
          <Link className="bt-button bt-button--secondary" to={unit.about}>
            {unit.by === undefined ? unit.maker : `${unit.by}: everything saved`}
          </Link>
          {unit.also !== undefined && (
            <a className="bt-button bt-button--secondary" href={unit.also.page} target="_blank" rel="noreferrer">
              {`Its page in the ${unit.also.maker}`}
            </a>
          )}
        </p>
      </>
    ),
  };
}

export default function UnitPage() {
  const [params, setParams] = useSearchParams();
  const { state } = useLocation() as { state: unknown };
  const [shown, setShown] = useState("");
  const id = params.get("id");
  const group = UNIT_ROWS.find((row) => row.group.models.some((unit) => unit.id === id))?.group;
  const unit = group?.models.find((one) => one.id === id);
  if (group === undefined || unit === undefined) return <NotFound back={BACK} what="unit" />;
  const designer = designerOf(unit);
  const designers = designerLine(unit, group);
  const art = designArtBy(unit.id);
  const name = entryName(group);
  const versions = versionsKey(group);
  const shapes = unitShapes(unit.id);
  const shape = shapes.find((one) => one.name === shown) ?? shapes[0];
  const drawing = shape?.drawing;
  const sample = TEAM_SAMPLES.find((one) => one.id === unit.id);
  // A unit of the team's that is listed once for each mode shows the print files of all its modes, this one's first.
  const otherModes = sample === undefined ? [] : TEAM_SAMPLES.filter((one) => one !== sample && one.unitId === sample.unitId && one.model === sample.model);
  const models = [...unitModels(unit.id), ...otherModes.flatMap((one) => unitModels(one.id).map((model) => ({ ...model, variant: one.mode, shape: true as const })))];
  const firstShape = sample?.mode === "" || sample === undefined ? shapes[0]?.name : sample.mode;
  const idea = teamIdeaOf(unit.id);
  const own = SALVAGE_RIGHTS_PUBLISHER.units.find((one) => one.id === sample?.unitId);
  const byShape = models.some((one) => one.shape === true);
  const { line = `${group.type}, ${group.mass}`, content, source } = told(unit, group.models, name);
  const tech = techInEntry(unit.id, group);
  const rules = <RulesUsed rules={rulesOfUnit(unit)} />;
  // Beside a drawing there is room for the rules; under a story they stay last.
  const rulesBeside = drawing !== undefined && content === undefined && own === undefined;
  const print = models.length > 0 && (
    <section aria-label="Print it in 3D">
      <h2>Print it in 3D</h2>
      {models.length === 1 ? (
        <Files files={models[0]?.files ?? []} />
      ) : (
        <ul className="ft-shapes">
          {models.map(({ variant, files }) => (
            <li key={files[0]?.url}>
              <h3>{variant ?? (byShape ? firstShape : unit.name)}</h3>
              <Files files={files} />
            </li>
          ))}
        </ul>
      )}
      <p className="ft-entry__meta">
        {models[0]?.kit !== undefined && `These are only the parts that differ, to put on an official ${models[0].kit} miniature. We cut them to our own model of it, not to a measured miniature, so scale them if yours has another size. `}
        {models.length > 1 && (byShape ? "One file for each shape of the same unit. " : "The second one changes only the look, so it has no sheet of its own. ")}
        {idea !== undefined && `From an idea by ${sentence(idea.designer)} `}
        {designer !== undefined && designer !== UNKNOWN_DESIGNER && `Idea and original design: ${sentence(designer)} `}
        {art !== undefined && `Original design art: ${art}. `}
        {sample === undefined ? "New model" : "Unit design and model"}: Salvage Rights Archive Team. Not test-printed yet. Print the mini in resin, and add supports under the arms, the guns and other parts that hang free. <Link to={PRINT_PAGE}>All 3D print files</Link>
      </p>
    </section>
  );
  return (
    <EntryPage
      back={BACK}
      title={name}
      by={
        <>
          {designer === UNKNOWN_DESIGNER ? "Found at " : "By "}
          <Link to={unit.about}>{unit.maker}</Link>
          {unit.also !== undefined && (
            <>
              {" and "}
              <Link to={unit.also.about}>{unit.also.maker}</Link>
            </>
          )}
          {designers !== undefined && `. ${designers}`}
          {art !== undefined && `. Original design art: ${art}`}
        </>
      }
      line={tech === undefined ? line : `${line}, ${tech}`}
      actions={
        <>
          {group.models.length > 1 && (
            <ModelPicker
              chassis={group.chassis}
              word={choiceWord(group)}
              options={group.models.map((one) => ({ id: one.id, label: optionLabel(one, group) }))}
              value={unit.id}
              onChange={(next) => {
                setParams({ id: next }, { replace: true, state });
              }}
            />
          )}
          <UnitLinks unit={unit} />
        </>
      }
      source={source}
    >
      <p className="ft-entry__meta">{wiringWords(unit.wiring)}</p>
      {versions !== undefined && (
        <p>
          <Link to={versionsHref(unit.id)}>{versionsWords(versions)}</Link>
        </p>
      )}
      <div className={drawing === undefined ? undefined : own === undefined ? "ft-media" : "ft-media ft-media--team"}>
        {drawing !== undefined && (
          <figure className="ft-drawing">
            <img src={drawing.src} alt={imageAlt(drawing)} width={400} height={400} />
            <figcaption>
              {shapes.length > 1 && (
                <div role="group" aria-label="Shape shown" className="ft-choices ft-choices--minor">
                  {shapes.map((one) => (
                    <button key={one.name} type="button" aria-pressed={one === shape} onClick={() => { setShown(one.name); }}>
                      {one.name}
                    </button>
                  ))}
                </div>
              )}
              <p>
                {sample !== undefined && `Unit design: ${unit.maker}${idea === undefined ? "" : `, from an idea by ${idea.designer}`.replace(/\.$/, "")}. `}
                {designer !== undefined && designer !== UNKNOWN_DESIGNER && `${isOurLook(unit.id) ? "Unit design" : "Idea and original design"}: ${sentence(designer)} `}
                {isOurLook(unit.id) && (versionOf(unit.id) !== undefined ? `A fan version of the official ${versionOf(unit.id) ?? ""}, on our own model of it. ` : lookAfter(unit.id) === undefined
                  ? "This unit had no picture. The look is our own idea, worked out from its tonnage, its movement and its weapons. "
                  : `Our look follows ${lookAfter(unit.id) ?? ""}. `)}
                {art !== undefined && `Original design art: ${art}. `}
                {`New drawing: ${drawing.madeBy}, made from our own 3D model of the unit in our own pose${sample === undefined && (!isOurLook(unit.id) || lookAfter(unit.id) !== undefined || versionOf(unit.id) !== undefined) ? ", not from the original picture" : ""}. Inked with ${drawing.tool ?? "no AI tool"}.`}
{" "}
                <a href={fullDrawing(drawing)} target="_blank" rel="noopener noreferrer">Full-size drawing</a>
              </p>
              {drawing.prompt !== undefined && (
                <details>
                  <summary>How we made it, and the prompt used</summary>
                  {drawing.promptPicture !== undefined && <p>{drawing.promptPicture}</p>}
                  <p>{drawing.prompt}</p>
                </details>
              )}
            </figcaption>
          </figure>
        )}
        {own === undefined ? print : <TeamUnit unit={own} print={print} rules={rules} />}
        {rulesBeside && rules}
      </div>
      {content}
      {!rulesBeside && own === undefined && rules}
    </EntryPage>
  );
}
