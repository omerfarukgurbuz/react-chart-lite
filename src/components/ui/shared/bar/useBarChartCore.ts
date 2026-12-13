import React from 'react';
import { calculateNiceScale, getGridLines, normalizeScale, valuePercentage } from '@/utils/scale';
import { useTooltip } from '@/hooks/useTooltip';
import type { ChartScale } from '@/utils/scale';
import type { BarLike, LegendLike, UseBarChartCoreParams, UseBarChartCoreReturn } from './useBarChartCore.types';

export function useBarChartCore<B extends BarLike = BarLike>(params: UseBarChartCoreParams<B>): UseBarChartCoreReturn {
  const { data, legends, scale, showTooltip = false, filterBarLegends = false, valueMinBase = 0, intervals = 5, additionalScaleValues } = params;

  // Legend map for O(1) lookups
  const legendMap = React.useMemo(() => {
    const map = new Map<string, LegendLike>();
    legends.forEach(l => map.set(l.id, l));
    return map;
  }, [legends]);

  // Scale and grid lines
  const calculatedScale: ChartScale = React.useMemo(() => {
    if (scale) {
      // Return a stable clone only when scale changes
      return normalizeScale(scale);
    }
    const values = data.flatMap(item => item.bars.map(b => b.value));
    if (additionalScaleValues) {
      for (const value of additionalScaleValues) values.push(value);
    }
    return calculateNiceScale(values, undefined, { minBase: valueMinBase, intervals });
  }, [scale, data, valueMinBase, intervals, additionalScaleValues]);

  const gridLines = React.useMemo(() => getGridLines(calculatedScale), [calculatedScale]);

  const getValuePercentage = React.useCallback((value: number) => {
    return valuePercentage(value, calculatedScale);
  }, [calculatedScale]);

  // Tooltip
  const bodyRef = React.useRef<HTMLDivElement | null>(null);
  const tooltip = useTooltip({ enabled: showTooltip });

  // Legend hover state
  const [hoveredLegendId, setHoveredLegendId] = React.useState<string | null>(null);
  const onLegendEnter = React.useCallback((id: string) => setHoveredLegendId(id), []);
  const onLegendLeave = React.useCallback(() => setHoveredLegendId(null), []);

  // Compute bar legends when requested
  const barLegends = React.useMemo(() => {
    if (!filterBarLegends) return Array.from(legends);
    const barIds = new Set<string>();
    data.forEach(item => item.bars.forEach(b => barIds.add(b.legendId)));
    return legends.filter(l => barIds.has(l.id));
  }, [filterBarLegends, legends, data]);

  return {
    legendMap,
    calculatedScale,
    gridLines,
    getValuePercentage,
    barLegends,
    tooltip,
    bodyRef,
    hoveredLegendId,
    onLegendEnter,
    onLegendLeave,
  };
} 
