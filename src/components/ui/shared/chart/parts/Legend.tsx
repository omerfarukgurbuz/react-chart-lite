import styles from './Legend.module.css';
import type { LegendProps } from './Legend.types';

export function Legend({ variant, show, items, lineItems, legendMap, onEnter, onLeave, className = '', unstyled = false }: LegendProps) {
	if (!show) return null;
	return (
		<div className={[!unstyled && styles.legend, className].filter(Boolean).join(' ')} data-variant={variant}>
			{items.map((item, index) => (
				<div key={`${item.id}-${index}`} className={unstyled ? undefined : styles.legendItem} onMouseEnter={() => onEnter?.(item.id)} onMouseLeave={onLeave} onFocus={() => onEnter?.(item.id)} onBlur={onLeave} tabIndex={onEnter ? 0 : undefined}>
					<span className={unstyled ? undefined : styles.legendColor} style={{ backgroundColor: item.color }} aria-hidden="true" />
					<span className={unstyled ? undefined : styles.legendLabel}>{item.label}</span>
				</div>
			))}

			{variant !== 'pie' && variant !== 'radar' && Array.isArray(lineItems) && legendMap && lineItems.map((li, idx) => {
				const l = legendMap.get(li.legendId);
				const color = l?.color || '#888888';
				return (
					<div key={`line-${li.legendId}-${idx}`} className={unstyled ? undefined : styles.legendItem} onMouseEnter={() => onEnter?.(li.legendId)} onMouseLeave={onLeave} onFocus={() => onEnter?.(li.legendId)} onBlur={onLeave} tabIndex={onEnter ? 0 : undefined}>
						<span className={[!unstyled && styles.legendLine, !unstyled && li.dashed ? styles.legendLineDashed : ''].filter(Boolean).join(' ')} style={{ borderColor: color }} aria-hidden="true" />
						<span className={unstyled ? undefined : styles.legendLabel}>{l?.label || li.legendId}</span>
					</div>
				);
			})}
		</div>
	);
}
