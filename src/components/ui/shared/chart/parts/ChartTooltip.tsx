import React, { useSyncExternalStore, useLayoutEffect, useRef } from 'react';
import type { TooltipApi } from '@/hooks/useTooltip.types';

/** Only the tooltip subscribes to pointer-position updates. */
export function ChartTooltip({ tooltip, className }: { tooltip: TooltipApi; className?: string }) {
  const state = useSyncExternalStore(tooltip.subscribe, tooltip.getSnapshot, tooltip.getServerSnapshot);
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !el.parentElement) return;
    const bounds = el.parentElement.getBoundingClientRect();
    const { width, height } = el.getBoundingClientRect();
    const left = Math.max(0, Math.min(state.x - width / 2, bounds.width - width));
    const above = state.y - height - 8;
    const top = Math.max(0, Math.min(above >= 0 ? above : state.y + 8, bounds.height - height));
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }, [state]);
  if (!state.visible) return null;
  return <div ref={ref} className={className} style={{ position: 'absolute', left: state.x, top: state.y, transform: 'none', maxWidth: '100%', overflowWrap: 'anywhere', whiteSpace: 'normal', boxSizing: 'border-box' }} role="status" aria-live="polite">{state.content}</div>;
}
