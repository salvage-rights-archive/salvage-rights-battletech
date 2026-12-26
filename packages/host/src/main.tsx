import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router";
import { App } from "./App";
import { APP_BASE, SITE_BASE } from "./address";
import { startPwa } from "./pwa";
import { restoredPath } from "./restore-path";
import { startupProblems } from "./startup";
import "./styles/tokens.scss";
import "./styles/shell.scss";
import "./styles/pages.scss";
import { editionId, families } from "virtual:families";

// The 404.html at the root of the site leaves the address the visitor asked for here before sending them to this app.
const REDIRECT_KEY = "sr-redirect";
try {
  const stored = sessionStorage.getItem(REDIRECT_KEY);
  sessionStorage.removeItem(REDIRECT_KEY);
  const wanted = restoredPath(stored, APP_BASE);
  if (wanted !== null) history.replaceState(null, "", wanted);
} catch {
  // Session storage is unavailable: the visitor lands on the start page.
}

const container = document.getElementById("root");
if (!container) throw new Error("index.html has no #root");

const problems = startupProblems(families);
if (problems.length > 0) {
  console.error("This build has a problem:", problems);
  createRoot(container).render(
    <main className="sr-content">
      <div className="sr-page">
        <h1>This build has a problem</h1>
        <ul>
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      </div>
    </main>,
  );
} else {
  // A data router, so a page can ask to hold a navigation (the editor does, while it has unsaved changes).
  const router = createBrowserRouter([{ path: "*", element: <App families={families} editionId={editionId} /> }], {
    basename: SITE_BASE,
  });
  createRoot(container).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
  // The offline worker belongs to built sites only; the dev server runs without one.
  if (import.meta.env.PROD) startPwa();
}
