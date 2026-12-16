import { SITE_URL } from "./constants";

/** Absolute URL for a site path. */
export const abs = (path: string): string => new URL(path, `${SITE_URL}/`).href;

/** Canonical URL for a site path: no trailing slash, no query or hash. */
export const pageUrl = (path: string): string => {
  const url = new URL(path, `${SITE_URL}/`);
  url.hash = "";
  url.search = "";
  url.pathname = url.pathname.replace(/\/+$/, "") || "/";
  return url.href;
};
