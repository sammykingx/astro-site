import type { AnchorLink } from "./types";

export const SITE_NAME = "My Site";
export const SITE_LANG = "en";
export const SITE_LOCALE = "en_NG";
export const CONTACT_EMAIL = "hello@example.com";
export const BUILT_BY = "Clarové Systems";

export const NAV_LINKS: readonly AnchorLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const SOCIAL_LINKS: readonly AnchorLink[] = [
  { href: "https://github.com/", label: "GitHub" },
  { href: "https://linkedin.com/", label: "LinkedIn" },
];

export const RESOURCE_LINKS: readonly AnchorLink[] = [
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];
