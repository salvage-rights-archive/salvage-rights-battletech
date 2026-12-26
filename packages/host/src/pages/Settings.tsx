import { Link } from "react-router";
import { STORED_PATH, TableServerBox, hasSharedTable, keepsFanArchive } from "@salvage-rights/shared";
import type { FamilyManifest, Settings, Theme } from "@salvage-rights/shared";
import { SITE_SETTINGS } from "../address";
import { OnThisDevice } from "../components/OnThisDevice";
import { useSettings } from "../settings-context";

const THEMES: { value: Theme; label: string }[] = [
  { value: "device", label: "Follow this device" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

function toggled(ids: string[], id: string, hidden: boolean): string[] {
  const others = ids.filter((item) => item !== id);
  return hidden ? [...others, id] : others;
}

export function SettingsPage({ families }: { families: FamilyManifest[] }) {
  const { settings, update, persistent, saveFailed, loaded } = useSettings();
  const choices = families.map((family) => ({ family, games: family.games.filter((game) => game.ready) })).filter(({ games }) => games.length > 1);
  const change = (patch: Partial<Settings>) => {
    update({ ...settings, ...patch });
  };

  return (
    <div className="sr-page sr-settings">
      <h1>Settings</h1>
      <div role="status" aria-label="Saving">
        {loaded && !persistent && (
          <p className="sr-settings__warning">
            This browser is not letting us save. Your choices last until you close this tab.
          </p>
        )}
        {loaded && persistent && saveFailed && (
          <p className="sr-settings__warning">We could not save that change. It will last until you close this tab.</p>
        )}
      </div>
      {loaded && (
        <>
          <OnThisDevice />

          <fieldset className="sr-settings__group">
            <legend>Theme</legend>
            {THEMES.map((theme) => (
              <label key={theme.value} className="sr-settings__choice">
                <input
                  type="radio"
                  name="theme"
                  checked={settings.theme === theme.value}
                  onChange={() => {
                    change({ theme: theme.value });
                  }}
                />
                {theme.label}
              </label>
            ))}
            <p className="sr-settings__hint">Every Salvage Rights game follows this choice.</p>
          </fieldset>

          {choices.map(({ family, games }) => (
            <fieldset key={family.id} className="sr-settings__group">
              <legend>{`Show these ${family.name} games`}</legend>
              {games.map((game) => {
                const id = `${family.id}/${game.id}`;
                return (
                  <label key={id} className="sr-settings__choice">
                    <input
                      type="checkbox"
                      checked={!settings.hiddenGames.includes(id)}
                      onChange={(event) => {
                        change({ hiddenGames: toggled(settings.hiddenGames, id, !event.target.checked) });
                      }}
                    />
                    {game.shortName}
                  </label>
                );
              })}
              <p className="sr-settings__hint">Hiding a game takes it off the front page. Nothing you built is deleted.</p>
            </fieldset>
          ))}

          {/* Only a build with a shared table has a table server to choose. */}
          {hasSharedTable(families) && <TableServerBox />}

          {/* Only a build that keeps old fan sites reads the Dig Digests. */}
          {keepsFanArchive(families) && (
            <fieldset className="sr-settings__group">
              <legend>Stored copies</legend>
              <p>Armories, author bays and site write-ups you chose to keep on this device.</p>
              <p>
                <Link to={STORED_PATH}>See what is stored and free up space</Link>
              </p>
            </fieldset>
          )}

          <fieldset className="sr-settings__group">
            <legend>Backups</legend>
            <p>
              One backup holds your work from every game, BattleTech included. It is in the{" "}
              <a href={SITE_SETTINGS}>Salvage Rights settings</a>.
            </p>
          </fieldset>
        </>
      )}
    </div>
  );
}
