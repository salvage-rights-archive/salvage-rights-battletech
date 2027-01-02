import { useState } from "react";
import { addToDevice, removeFromDevice, useAppSize, usePwa } from "../pwa";
import { DownloadBar } from "./DownloadBar";
import { addProblem, spaceWords, useFreeSpace } from "../space";

/** The part of Settings that keeps BattleTech on this device for use without a connection, or takes it off again. */
export function OnThisDevice() {
  const { copy, online, progress } = usePwa();
  const size = useAppSize(copy);
  const free = useFreeSpace(copy);
  const [failed, setFailed] = useState<"add" | "remove">();

  const run = (what: "add" | "remove") => {
    setFailed(undefined);
    void (what === "add" ? addToDevice() : removeFromDevice()).then((worked) => {
      if (!worked) setFailed(what);
    });
  };

  return (
    <fieldset className="sr-settings__group">
      <legend>BattleTech on this device</legend>
      <div role="status" aria-label="BattleTech on this device">
        {copy === "unavailable" && <p>This browser cannot keep the app, so BattleTech needs a connection here.</p>}
        {copy === "none" && <p>BattleTech is not on this device yet. It opens from the site, and needs a connection.{size !== undefined && ` ${spaceWords(size, free)}`}</p>}
        {copy === "adding" && <p>Adding BattleTech to this device…</p>}
        {copy === "kept" && <p>BattleTech is on this device and works without a connection.</p>}
      </div>
      {copy === "adding" && progress !== undefined && <p><DownloadBar label="Downloading BattleTech" {...progress} /></p>}
      {(copy === "none" || copy === "adding") && (
        <button type="button" className="sr-settings__button" disabled={copy === "adding"} onClick={() => { run("add"); }}>
          Add BattleTech
        </button>
      )}
      {copy === "kept" && (
        <button type="button" className="sr-settings__button" onClick={() => { run("remove"); }}>
          Remove BattleTech
        </button>
      )}
      {failed === "add" && <p role="alert">{addProblem("BattleTech", size, free, online)}</p>}
      {failed === "remove" && <p role="alert">This browser did not let us remove BattleTech.</p>}
      <p className="sr-settings__hint">
        Removing BattleTech deletes the downloaded app only. Your saved &rsquo;Mechs and other work stay in this browser, and are here again when you
        open BattleTech.
      </p>
    </fieldset>
  );
}
