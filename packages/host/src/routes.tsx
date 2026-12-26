import { Navigate, Route, Routes } from "react-router";
import { ABOUT_PATH, APP_ID, APP_PATH, HOME_PATH, HOST_A_TABLE_PATH, RIGHTS_PATH, SETTINGS_PATH, STORED_PATH, hasSharedTable, keepsFanArchive } from "@salvage-rights/shared";
import type { FamilyManifest } from "@salvage-rights/shared";
import { About } from "./pages/About";
import { FamilyRoutePage } from "./pages/FamilyRoutePage";
import { HostATable } from "./pages/HostATable";
import { Images } from "./pages/Images";
import { NotFound } from "./pages/NotFound";
import { Rights } from "./pages/Rights";
import { SettingsPage } from "./pages/Settings";
import { Stored } from "./pages/Stored";

export function AppRoutes({ families, editionId }: { families: FamilyManifest[]; editionId: string }) {
  return (
    <Routes>
      <Route path={APP_PATH} element={<Navigate to={HOME_PATH} replace />} />
      <Route path={ABOUT_PATH} element={<About families={families} editionId={editionId} />} />
      <Route path={`${ABOUT_PATH}/images`} element={<Images families={families} />} />
      {/* Only a build with a shared table has a table server to talk about; elsewhere this address is the not-found page. */}
      {hasSharedTable(families) && <Route path={HOST_A_TABLE_PATH} element={<HostATable />} />}
      {/* Only a build that keeps old fan sites holds other people's names and work. */}
      {keepsFanArchive(families) && <Route path={RIGHTS_PATH} element={<Rights />} />}
      {keepsFanArchive(families) && <Route path={STORED_PATH} element={<Stored />} />}
      <Route path={SETTINGS_PATH} element={<SettingsPage families={families} />} />
      {/* The dev build has a small test family beside BattleTech. Its pages are under BattleTech's folder too: nothing outside it is ours. */}
      {families.map((family) => (
        <Route key={family.id} path={family.id === APP_ID ? `${APP_PATH}/*` : `${APP_PATH}/${family.id}/*`} element={<FamilyRoutePage family={family} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
