import type { LegendVariant } from './Legend.types';

export type ChartHeaderProps = {
	unstyled?: boolean;
	variant: LegendVariant;
	iconSrc?: string;
	title?: string;
	subtitle?: string;
	className?: string;
}; 