import type { ImageMetadata } from "astro";
import type { AnchorLink } from "../../types";

export interface HeroEditorialCutoutProps {
	readonly wordmark: string;
	readonly tagline: string;
	readonly image: ImageMetadata; // transparent PNG or WebP
	readonly imageAlt: string;
	readonly cta?: AnchorLink;
}

interface HeroEditorialCutoutData extends HeroEditorialCutoutProps {
	readonly wordmarkSize: string;
}

export function getHeroEditorialCutoutData(
	props: HeroEditorialCutoutProps,
): HeroEditorialCutoutData {
	// Fits one word across the panel; capped for very short names
	const size = Math.min(135 / props.wordmark.length, 30);

	return { ...props, wordmarkSize: `${size}cqw` };
}
