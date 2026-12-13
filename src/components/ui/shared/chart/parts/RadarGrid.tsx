import styles from './ChartGrid.module.css';
import type { RadarGridProps } from './RadarGrid.types';

export function RadarGrid({ show, gridLevels, strokeColor, unstyled = false }: RadarGridProps) {
	if (!show) return null;
	return (
		<g className={unstyled ? undefined : styles.radarGrid}>
			{gridLevels.map((points, idx) => (
				<polygon key={idx} className={unstyled ? undefined : styles.radarLine} points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={strokeColor ?? (unstyled ? '#BEC1C6' : 'var(--rcl-border-color, #BEC1C6)')} />
			))}
		</g>
	);
} 