import { SITE_NAME, NAV_LINKS } from "../../constants";

import type { AnchorLink } from "../../types";

interface HeaderLink extends AnchorLink {
  readonly isCurrent: boolean;
}

interface HeaderData {
  readonly siteName: string;
  readonly links: readonly HeaderLink[];
}

const trim = (path: string): string => path.replace(/\/$/, "") || "/";

export function getHeaderData(pathname: string): HeaderData {
  const current = trim(pathname);

  return {
    siteName: SITE_NAME,
    links: NAV_LINKS.map((link) => ({
      ...link,
      isCurrent: trim(link.href) === current,
    })),
  };
}
