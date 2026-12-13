import styles from './ChartGrid.module.css';
import type { CategoryGridProps } from './CategoryGrid.types';
import { classNames } from '@/utils/classNames';

export function CategoryGrid({ show, categoryCount, categorySpacing, showBaselineAxis, showLeftAxis, unstyled = false }: CategoryGridProps) {
	if (!show) return null;
	return (
		<div
			className={unstyled ? undefined : classNames(
				styles.categoryGrid,
				showBaselineAxis && styles.categoryBaseline,
				showLeftAxis && styles.categoryLeftAxis
			)}
			aria-hidden="true"
			style={{ gap: `${categorySpacing}px` }}
		>
			{Array.from({ length: categoryCount }).map((_, index) => (
				<div key={index} className={unstyled ? undefined : styles.categoryColumn}>
					<div className={unstyled ? undefined : styles.categoryLine} />
				</div>
			))}
		</div>
	);
} 
