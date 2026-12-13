import styles from './ChartGrid.module.css';
import type { ValueGridProps } from './ValueGrid.types';

const variantToStyles = {
	verticalBar: {
		wrap: styles.verticalGrid,
		line: styles.verticalLine,
		label: styles.verticalLabel,
	},
	horizontalBar: {
		wrap: styles.horizontalGrid,
		line: styles.horizontalLine,
		label: styles.horizontalLabel,
	},
} as const;

export function ValueGrid({ variant, orientation, show, gridLines, formatter, unstyled = false }: ValueGridProps) {
	if (!show) return null;
	const s = variantToStyles[variant];
	return (
		<div className={unstyled ? undefined : s.wrap} aria-hidden="true">
			{gridLines.map((line, index) => (
				<div
					key={index}
					className={unstyled ? undefined : s.line}
					style={orientation === 'horizontal' ? { bottom: `${line.position}%` } : { left: `${line.position}%` }}
				>
					<span className={unstyled ? undefined : s.label}>
						{formatter ? formatter(line.value) : Number(line.value).toFixed(1)}
					</span>
				</div>
			))}
		</div>
	);
} 