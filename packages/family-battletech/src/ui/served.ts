// A link to a sheet, card or editor page of a design that Mordel serves now (data/solaris7-mordel.ts, data/site-posted.ts) opens our import of it: the app has no sheet of it any more.
import { createElement } from "react";
import type { ComponentType } from "react";
import { Navigate, useSearchParams } from "react-router";

type Page = { default: ComponentType };

/** A page's loader that sends such a link on. The list is read only for a link that names a design. */
export const orServed = (load: () => Promise<Page>) => async (): Promise<Page> => {
  const page = await load();
  const { mordelRefImport, mordelRefOf } = await import("../data/solaris7-mordel");
  return {
    default: function OrServed() {
      const [params] = useSearchParams();
      const served = mordelRefOf(params.get("c") ?? "") ?? mordelRefOf(params.get("id") ?? "");
      return served === undefined ? createElement(page.default) : createElement(Navigate, { to: mordelRefImport(served), replace: true });
    },
  };
};
