import type { ImageMetadata } from "astro";
import type { AnchorLink } from "../../types";


export interface HeroEditorialCampaignProps {
  readonly wordmark: string;
  readonly tagline: string;
  readonly headline: string;
  readonly description: string;
  readonly image: ImageMetadata; // transparent PNG or WebP
  readonly imageAlt: string;
  readonly cta: AnchorLink;
  readonly ctaNote?: string;
  readonly badge?: { readonly title: string; readonly subtitle: string };
}

interface Leaf {
  readonly x: number;
  readonly y: number;
  readonly angle: number;
}

interface HeroEditorialCampaignData extends HeroEditorialCampaignProps {
  readonly wordmarkSize: string;
  readonly leaves: readonly Leaf[];
}

// Points along a curve, forming one side of the badge laurel
const LEAVES: readonly Leaf[] = Array.from({ length: 7 }, (_, i) => {
  const t = (i / 6) * 2 - 1;
  return { x: 6 + 10 * t * t, y: 30 + 26 * t, angle: -40 * t };
});

export function getHeroEditorialCampaignData(
  props: HeroEditorialCampaignProps,
): HeroEditorialCampaignData {
  return {
    ...props,
    wordmarkSize: `${Math.min(115 / props.wordmark.length, 30)}cqw`,
    leaves: LEAVES,
  };
}
