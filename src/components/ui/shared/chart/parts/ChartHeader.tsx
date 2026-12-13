import styles from './ChartHeader.module.css';
import type { ChartHeaderProps } from './ChartHeader.types';

export function ChartHeader({ variant, iconSrc, title, subtitle, className = '', unstyled = false }: ChartHeaderProps) {
	// variant is kept for API consistency; styles are shared
	if (!iconSrc && !title && !subtitle) return null;
	return (
		<div className={[!unstyled && styles.header, className].filter(Boolean).join(' ')} data-variant={variant}>
			{iconSrc && (
				<div className={unstyled ? undefined : styles.icon} aria-hidden="true">
					<img src={iconSrc} alt="" width={44} height={44} loading="lazy" decoding="async" />
				</div>
			)}
			<div className={unstyled ? undefined : styles.titles}>
				{title && <h3 className={unstyled ? undefined : styles.title}>{title}</h3>}
				{subtitle && <p className={unstyled ? undefined : styles.subtitle}>{subtitle}</p>}
			</div>
		</div>
	);
}
