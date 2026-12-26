import { NavLink } from "react-router";
import { ABOUT_PATH, SETTINGS_PATH } from "@salvage-rights/shared";
import { SITE_BASE } from "../address";

export function Header() {
  return (
    <header className="sr-header">
      {/* Salvage Rights is another app on this site, so these two are ordinary links and not the router's. */}
      <a className="sr-header__name" href={SITE_BASE} aria-label="Salvage Rights, back to all games">
        SALVAGE RIGHTS
      </a>
      <nav aria-label="Site" className="sr-header__nav">
        <a href={SITE_BASE}>All games</a>
        <NavLink to={ABOUT_PATH}>About</NavLink>
        <NavLink to={SETTINGS_PATH}>Settings</NavLink>
      </nav>
    </header>
  );
}
