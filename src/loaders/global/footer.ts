import {
  SITE_NAME,
  CONTACT_EMAIL,
  BUILT_BY,
  NAV_LINKS,
  SOCIAL_LINKS,
  RESOURCE_LINKS,
} from "../../constants";

import type { AnchorLink } from "../../types";

interface FooterColumn {
  readonly title: string;
  readonly links: readonly AnchorLink[];
}

interface FooterData {
  readonly siteName: string;
  readonly initial: string;
  readonly builtBy: string;
  readonly year: number;
  readonly wordmarkSize: string;
  readonly columns: readonly FooterColumn[];
}

export function getFooterData(): FooterData {
  return {
    siteName: SITE_NAME,
    initial: SITE_NAME.charAt(0),
    builtBy: BUILT_BY,
    year: new Date().getFullYear(),
    wordmarkSize: `${Math.min(160 / SITE_NAME.length, 24)}cqw`, // Scales the big wordmark to the length of the name
    columns: [
      { title: "Navigation", links: NAV_LINKS },
      {
        title: "Contact",
        links: [{ href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL }],
      },
      { title: "Find us", links: SOCIAL_LINKS },
      { title: "Resources", links: RESOURCE_LINKS },
    ],
  };
}
