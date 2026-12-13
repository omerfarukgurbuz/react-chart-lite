import styles from './ChartGrid.module.css';
import type { RadarAxesProps } from './RadarAxes.types';

export function RadarAxes({ show, center, endpoints, strokeColor, unstyled = false }: RadarAxesProps) {
	if (!show) return null;
	return (
		<g>
			{endpoints.map((end, idx) => (
				<line key={`axis-${idx}`} className={unstyled ? undefined : styles.radarLine} x1={center} y1={center} x2={end.x} y2={end.y} stroke={strokeColor ?? (unstyled ? '#BEC1C6' : 'var(--rcl-border-color, #BEC1C6)')} />
			))}
		</g>
	);
} 