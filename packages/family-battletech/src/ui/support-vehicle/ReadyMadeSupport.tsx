// The official Support Vehicles the app holds itself, on the Classic home under Add: mordel.net lists none. Each opens as a preview in the editor and is kept only when Save is pressed there.
import { Link } from "react-router";
import { SUPPORT_READY_MADE, VEHICLE_ANNEX } from "../../data/support-ready-made";
import { svEditorHref, svSheetHref } from "./routes";

export function ReadyMadeSupport() {
  return (
    <div className="bt-ready">
      <h3>Ready-made units</h3>
      <ul className="bt-list">
        {SUPPORT_READY_MADE.map(({ id, chassis, model, tons, year, page, note }) => {
          const name = `${chassis} ${model}`.trim();
          return (
            <li key={id} className="bt-row">
              <span className="bt-row__text">
                <strong>{name}</strong>, {tons} tons, {year}, OFFICIAL, {VEHICLE_ANNEX}, p. {page}
              </span>
              <span className="bt-row__actions">
                <Link className="bt-button bt-button--secondary" aria-label={`Open ${name}`} to={svEditorHref(id)}>
                  Open
                </Link>
                <Link className="bt-button bt-button--secondary" aria-label={`${name}: Record sheet`} to={svSheetHref(id)}>
                  Record sheet
                </Link>
              </span>
              {note !== undefined && <p className="bt-hint">{note}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
