import { identityKey, mapWithStableKeys } from '@/utils/stableKeys';
import styles from './Legend.module.css';
import type { LegendProps } from './Legend.types';

export function Legend({ variant, show, items, lineItems, legendMap, onEnter, onLeave, className = '', unstyled = false }: LegendProps) {
	if (!show) return null;
	return (
		<div className={[!unstyled && styles.legend, className].filter(Boolean).join(' ')} data-variant={variant}>
			{mapWithStableKeys(items, item => item.id, (item, _index, itemKey) => (
				<div key={`item-${itemKey}`} className={unstyled ? undefined : styles.legendItem} onMouseEnter={() => onEnter?.(item.id)} onMouseLeave={onLeave} onFocus={() => onEnter?.(item.id)} onBlur={onLeave} tabIndex={onEnter ? 0 : undefined}>
					<span className={unstyled ? undefined : styles.legendColor} style={{ backgroundColor: item.color }} aria-hidden="true" />
					<span className={unstyled ? undefined : styles.legendLabel}>{item.label}</span>
				</div>
			))}

			{variant !== 'pie' && variant !== 'radar' && Array.isArray(lineItems) && legendMap && mapWithStableKeys(lineItems, li => identityKey(li.id, li.legendId), (li, _index, lineKey) => {
				const l = legendMap.get(li.legendId);
				const color = l?.color || '#888888';
				return (
					<div key={`line-${lineKey}`} className={unstyled ? undefined : styles.legendItem} onMouseEnter={() => onEnter?.(li.legendId)} onMouseLeave={onLeave} onFocus={() => onEnter?.(li.legendId)} onBlur={onLeave} tabIndex={onEnter ? 0 : undefined}>
						<span className={[!unstyled && styles.legendLine, !unstyled && li.dashed ? styles.legendLineDashed : ''].filter(Boolean).join(' ')} style={{ borderColor: color }} aria-hidden="true" />
						<span className={unstyled ? undefined : styles.legendLabel}>{l?.label || li.legendId}</span>
					</div>
				);
			})}
		</div>
	);
}
