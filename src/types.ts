export interface AnchorLink {
  readonly href: string;
  readonly label: string;
  readonly ariaLabel?: string; // Optional override for screen readers (e.g., "Visit our GitHub profile")
  readonly external?: boolean; // Optional flag for target="_blank" and rel="noopener noreferrer"
}
