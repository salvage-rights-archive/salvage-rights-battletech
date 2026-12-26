import { Link } from "react-router";
import { HOME_PATH } from "@salvage-rights/shared";

export function NotFound() {
  return (
    <div className="sr-page">
      <h1>Nothing here</h1>
      <p>
        <Link className="sr-action" to={HOME_PATH}>
          Back to the BattleTech front page
        </Link>
      </p>
    </div>
  );
}
