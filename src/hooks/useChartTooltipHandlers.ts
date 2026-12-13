import React from 'react';
import type { TooltipApi } from './useTooltip.types';

export function useChartTooltipHandlers(tooltip: TooltipApi, containerRef: { readonly current: HTMLDivElement | null }) {
  const onMove = React.useCallback((event: React.MouseEvent<Element>) => {
    const content = event.currentTarget.getAttribute('data-tooltip');
    if (content) tooltip.showAtEvent(event, content, containerRef.current);
  }, [tooltip, containerRef]);
  const onFocus = React.useCallback((event: React.FocusEvent<Element>) => {
    const content = event.currentTarget.getAttribute('data-tooltip');
    if (content) tooltip.showAtElement(event.currentTarget, content, containerRef.current);
  }, [tooltip, containerRef]);
  return { onMove, onFocus, onLeave: tooltip.hide, onBlur: tooltip.hide };
}
