// What the Fan TROs tell of the team's own units: their figures, notes and sections.
import type { FanTroIdea, FanTroUnit } from "../../data/fan-tro";
import type { ReactNode } from "react";
import { PagePart, PageTabs } from "../frame/PageTabs";
import { Fields } from "./ArchaeologyEntries";
import "./fan-tro.scss";

function Idea({ idea }: { idea: FanTroIdea }) {
  return (
    <section className="ft-unit__section">
      <h2>Whose idea it was, and how we used it</h2>
      <p>{`This is our own version of the ${idea.original} by ${idea.designer}. The idea is theirs; the finished unit is ours, not the original.`}</p>
      <p>
        <strong>Why we built it:</strong> {idea.why}
      </p>
      <p>
        <strong>What we kept:</strong> {idea.kept}
      </p>
      <p>
        <strong>What is ours:</strong> {idea.ours}
      </p>
      <p>If this began as your design and you still have the sheet, tell us. We will gladly put the real one in its place.</p>
    </section>
  );
}

export function TeamUnit({ unit, print, rules }: { unit: FanTroUnit; print?: ReactNode; rules?: ReactNode }) {
  return (
    <div className="ft-unit__told">
      <p>{unit.summary}</p>
      <PageTabs label="About this unit">
        <PagePart id="figures" name="Figures">
          <Fields fields={unit.fields} />
          {unit.notes !== undefined && (
            <ul className="ft-notes">
              {unit.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
        </PagePart>
        {unit.sections !== undefined && (
          <PagePart id="story" name="Story">
            {unit.sections.map((section) => (
              <section key={section.heading} className="ft-unit__section">
                <h2>{section.heading}</h2>
                <p>{section.text}</p>
              </section>
            ))}
          </PagePart>
        )}
        {print !== undefined && print !== false && (
          <PagePart id="print" name="3D print">
            {print}
          </PagePart>
        )}
        {rules !== undefined && unit.classId !== undefined && (
          <PagePart id="rules" name="Rules">
            {rules}
          </PagePart>
        )}
        {unit.idea !== undefined && (
          <PagePart id="idea" name="Whose idea">
            <Idea idea={unit.idea} />
          </PagePart>
        )}
      </PageTabs>
    </div>
  );
}
