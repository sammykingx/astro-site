export interface AnchorLink {
  readonly href: string;
  readonly label: string;
  readonly ariaLabel?: string; // Optional override for screen readers (e.g., "Visit our GitHub profile")
  readonly external?: boolean; // Optional flag for target="_blank" and rel="noopener noreferrer"
}

/**
 * Site-wide defaults used as fallbacks when a page or section does not
 * provide its own metadata or contact value.
 */
export interface SiteConfig {
  readonly name: string; // Brand or site name used in titles and metadata.
  readonly description: string; // meta description
  readonly lang: string; // HTML `<html lang>` value
  readonly locale: string; // Open Graph locale
  readonly themeColor: string; // Browser address-bar / theme-color meta hex value (e.g. `"#28166d"`)
  readonly ogImage?: ImageMetadata;
  readonly appleTouchIcon?: ImageMetadata;
}
