import { useId } from "react";
import { Link } from "react-router";
import { ABOUT_PATH, clampPage, imageAlt, searchWords, useAddressSearch } from "@salvage-rights/shared";
import type { FamilyManifest, ImageCredit } from "@salvage-rights/shared";

function Prompt({ image }: { image: ImageCredit }) {
  if (image.prompt === undefined) return <>Not recorded.</>;
  return (
    <>
      {image.promptPicture !== undefined && `${image.promptPicture} The prompt: `}“{image.prompt}
      {image.promptPartial === true ? "…" : ""}”{image.promptPartial === true ? " Only the start of the prompt was kept." : ""}
    </>
  );
}

function ImageEntry({ image }: { image: ImageCredit }) {
  const generated = image.tool !== undefined;
  return (
    <li className="sr-image">
      {image.src !== undefined && <img className="sr-image__thumb" src={image.src} alt={imageAlt(image)} loading="lazy" />}
      <div className="sr-image__text">
        <h3>{image.title}</h3>
        <dl>
          <dt>Appears</dt>
          <dd>{image.appears}</dd>
          {generated && (
            <>
              <dt>Generated with</dt>
              <dd>{image.tool}</dd>
            </>
          )}
          <dt>Made</dt>
          <dd>
            {image.madeBy}, {image.made}
          </dd>
          {generated && (
            <>
              <dt>Prompt</dt>
              <dd>
                <Prompt image={image} />
              </dd>
            </>
          )}
          {image.note !== undefined && (
            <>
              <dt>Note</dt>
              <dd>{image.note}</dd>
            </>
          )}
        </dl>
      </div>
    </li>
  );
}

const PER_PAGE = 20;

/** Every picture in the app: where it appears, the tool it was made with and its prompt. There are hundreds, so the list has a search and pages. */
export function Images({ families }: { families: FamilyManifest[] }) {
  const id = useId();
  const { params, text, set } = useAddressSearch();
  const words = searchWords(params.get("q") ?? "");
  const all = families.flatMap((family) => (family.images ?? []).map((image) => ({ family, image })));
  const found = all.filter(({ image }) => {
    const about = `${image.title} ${image.appears} ${image.tool ?? ""} ${image.note ?? ""}`.toLowerCase();
    return words.every((word) => about.includes(word));
  });
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const page = clampPage(params.get("p"), pages);
  const here = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const groups = families.flatMap((family) => {
    const images = here.filter((one) => one.family === family).map(({ image }) => image);
    return images.length > 0 ? [{ id: family.id, name: family.name, images }] : [];
  });
  const turn = (to: number) => { set({ p: to === 1 ? "" : String(to) }); };
  return (
    <div className="sr-page">
      <h1>Images</h1>
      <p>
        Some of the pictures in this app were generated with image tools. Here is each one: where it appears, the tool it
        was generated with and, when we have it, the prompt. Where a prompt shows only its start, the rest was not kept.
      </p>
      <p>
        <Link to={ABOUT_PATH}>Back to About</Link>
      </p>
      {all.length > PER_PAGE && (
        <div className="sr-list__controls">
          <div className="sr-list__search">
            <label htmlFor={`${id}q`}>Search by unit, page or tool</label>
            <input id={`${id}q`} type="search" autoComplete="off" value={text} onChange={(event) => { set({ q: event.target.value, p: "" }); }} />
          </div>
        </div>
      )}
      {all.length > 0 && found.length === 0 && <p role="status">No picture matches.</p>}
      {groups.map((group) => (
          <section key={group.id} aria-labelledby={`images-${group.id}`}>
            <h2 id={`images-${group.id}`}>{group.name}</h2>
            <ul className="sr-images">
              {group.images.map((image) => (
                <ImageEntry key={image.id} image={image} />
              ))}
            </ul>
          </section>
      ))}
      {pages > 1 && (
        <nav className="sr-pager" aria-label="Pages of the list">
          <button type="button" className="sr-button sr-button--secondary" aria-label="Previous page" disabled={page === 1} onClick={() => { turn(page - 1); }}>Previous</button>
          <span>{`${String(page)} of ${String(pages)}`}</span>
          <button type="button" className="sr-button sr-button--secondary" aria-label="Next page" disabled={page === pages} onClick={() => { turn(page + 1); }}>Next</button>
        </nav>
      )}
    </div>
  );
}
