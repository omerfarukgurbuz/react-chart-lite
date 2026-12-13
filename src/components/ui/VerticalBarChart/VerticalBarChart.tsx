'use client';

/**
 * Client component for interactive vertical bar chart.
 */
import React, { useRef, useEffect, useId, useState, useMemo } from 'react';
import { ChartHeader } from '../shared/chart/parts/ChartHeader';
import { Legend as SharedLegend } from '../shared/chart/parts/Legend';
import { ValueGrid } from '../shared/chart/parts/ValueGrid';
import { CategoryGrid } from '../shared/chart/parts/CategoryGrid';
import styles from './VerticalBarChart.module.css';
import type {
  VerticalBarChartProps,
  VerticalBarChartLineSeries,
  ChartLegendItem,
} from './VerticalBarChart.types';
import { useBarChartCore } from '../shared/bar/useBarChartCore';
import { renderBars, renderLineLayer, renderXLabels } from './VerticalBarChart.render';
import { ChartTooltip } from '../shared/chart/parts/ChartTooltip';
import { useChartTooltipHandlers } from '@/hooks/useChartTooltipHandlers';
import { classNames } from '@/utils/classNames';

// ==================== UTILITY FUNCTIONS ====================

/** classNames moved to '@/utils/classNames' */

/** Shallow object comparison */
const shallowEqual = (obj1: unknown, obj2: unknown): boolean => {
  if (Object.is(obj1, obj2)) return true;
  if (!obj1 || !obj2) return false;
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false;
  if (Array.isArray(obj1) !== Array.isArray(obj2)) return false;

  const a = obj1 as Record<string, unknown>;
  const b = obj2 as Record<string, unknown>;

  const keys1 = Object.keys(a);
  const keys2 = Object.keys(b);
  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    if (!Object.prototype.hasOwnProperty.call(b, key) || !Object.is(a[key], b[key])) {
      return false;
    }
  }
  return true;
};

// ==================== SCALE CALCULATION FUNCTIONS ====================
// Height/position now derive from shared getValuePercentage from useBarChartCore

// ==================== MAIN COMPONENT ====================

function VerticalBarChart({
  data,
  legends,
  scale,
  title,
  subtitle,
  iconSrc,
  showLegend = true,
  barSpacing = 2,
  categorySpacing: requestedCategorySpacing = 8,
  showGrid = true,
  showValueGrid = true,
  showCategoryGrid = false,
  gridLineVariant = 'dashed',
  showValues = false,
  animated = true,
  animationDuration = 500,
  chartHeight: requestedChartHeight = 368,
  className = '',
  id,
  onBarClick,
  showLine = false,
  lineSeries = [],
  lineWidth = 2,
  showLinePoints = true,
  linePointRadius = 4,
  showBaselineAxis,
  showLeftAxis,
  showTooltip = false,
  unstyled = false,
  style,
  classes,
}: VerticalBarChartProps) {
  // ==================== HOOKS & STATE ====================
  const chartHeight = Number.isFinite(requestedChartHeight) && requestedChartHeight > 0 ? requestedChartHeight : 368;
  
  // Resolve standardized axis props
  const showBaselineAxisResolved = (showBaselineAxis ?? true);
  const showLeftAxisResolved = (showLeftAxis ?? true);

  const reactId = useId();
  const chartId = id ?? reactId;
  const columnsRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const requestedGap = Number.isFinite(requestedCategorySpacing) ? Math.max(0, requestedCategorySpacing) : 8;
  const categorySpacing = containerWidth > 0 && data.length > 1 ? Math.min(requestedGap, containerWidth / data.length / 2) : requestedGap;
  const additionalScaleValues = useMemo(() => (
    showLine ? lineSeries.flatMap(series => series.values.slice(0, data.length)) : []
  ), [showLine, lineSeries, data.length]);
  const { legendMap, calculatedScale, gridLines, tooltip, hoveredLegendId, onLegendEnter, onLegendLeave, barLegends, getValuePercentage } = useBarChartCore({
    data,
    legends,
    scale,
    showTooltip,
    filterBarLegends: true,
    valueMinBase: 0,
    intervals: 5,
    additionalScaleValues,
  });

  const gridVariantClass = useMemo(() => (
    gridLineVariant === 'solid'
      ? styles['chart--grid-solid']
      : gridLineVariant === 'dotted'
      ? styles['chart--grid-dotted']
      : styles['chart--grid-dashed']
  ), [gridLineVariant]);

  const containerClasses = useMemo(() => (
    classNames(
      styles.chart,
      animated && styles['chart--animated'],
      gridVariantClass,
      className,
      classes?.root
    )
  ), [animated, gridVariantClass, className, classes?.root]);

  /** Observe container width to drive line layer layout */
  useEffect(() => {
    const columnsEl = columnsRef.current;
    if (!columnsEl) return;

    const updateWidth = () => {
      setContainerWidth(columnsEl.clientWidth);
    };

    // Initial measurement
    updateWidth();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }
    const ro = new ResizeObserver(updateWidth);
    ro.observe(columnsEl);
    
    return () => {
      ro.disconnect();
    };
  }, []);

  const { onMove: handleEnterOrMove, onFocus: handleFocus, onLeave: handleLeave, onBlur: handleBlur } = useChartTooltipHandlers(tooltip, columnsRef);

  return (
    <div className={unstyled ? classNames(className, classes?.root) : containerClasses} id={chartId} style={style}>
      <ChartHeader unstyled={unstyled} variant="vertical" iconSrc={iconSrc} title={title} subtitle={subtitle} />

      <div className={unstyled ? classes?.container : classNames(styles.chart__container, classes?.container)}>
        <div className={unstyled ? classes?.body : classNames(styles.chart__body, classes?.body)}>
          <ValueGrid unstyled={unstyled} variant="verticalBar" orientation="horizontal" show={showGrid && showValueGrid} gridLines={gridLines} formatter={calculatedScale.formatter} />
          <CategoryGrid unstyled={unstyled} show={showGrid && showCategoryGrid} categoryCount={data.length} categorySpacing={categorySpacing} showBaselineAxis={showBaselineAxisResolved} showLeftAxis={showLeftAxisResolved} />

          <div
            ref={columnsRef}
            className={unstyled ? classes?.columns : classNames(styles.chart__columns, classes?.columns)}
            style={{ gap: `${categorySpacing}px`, height: `${chartHeight}px` }}
          >
            {renderBars(
              data,
              barSpacing,
              calculatedScale,
              showValues,
              animated,
              animationDuration,
              legendMap,
              onBarClick,
              hoveredLegendId,
              showTooltip,
              handleEnterOrMove,
              handleLeave,
              handleFocus,
              handleBlur,
              unstyled,
              classes
            )}
            {renderLineLayer(
              showLine,
              lineSeries,
              containerWidth,
              chartHeight,
              data,
              categorySpacing,
              getValuePercentage,
              lineWidth,
              showLinePoints,
              linePointRadius,
              legendMap,
              hoveredLegendId,
              showTooltip,
              handleEnterOrMove,
              handleLeave,
              handleFocus,
              handleBlur,
              unstyled,
              classes
            )}
            {showTooltip && <ChartTooltip tooltip={tooltip} className={unstyled ? classes?.tooltip : classNames(styles.chart__tooltip, classes?.tooltip)} />}
          </div>
        </div>

        {renderXLabels(data, categorySpacing, unstyled, classes)}
      </div>

      <SharedLegend unstyled={unstyled}
        variant="vertical"
        show={showLegend}
        items={barLegends}
        lineItems={showLine ? lineSeries : undefined}
        legendMap={legendMap as unknown as Map<string, ChartLegendItem>}
        onEnter={(id) => onLegendEnter(id)}
        onLeave={() => onLegendLeave()}
      />
    </div>
  );
}

// ==================== PERFORMANCE UTILITIES ====================

/**
 * Utility to check if chart data has actually changed
 */
export const hasChartDataChanged = (
  prevData: VerticalBarChartProps['data'],
  newData: VerticalBarChartProps['data']
): boolean => {
  if (prevData === newData) return false;
  if (prevData.length !== newData.length) return true;

  for (let i = 0; i < prevData.length; i++) {
    const prevItem = prevData[i];
    const newItem = newData[i];

    if (prevItem === newItem) continue;
    if (prevItem.id !== newItem.id || prevItem.category !== newItem.category) return true;
    if (prevItem.bars.length !== newItem.bars.length) return true;

    for (let j = 0; j < prevItem.bars.length; j++) {
      const prevBar = prevItem.bars[j];
      const newBar = newItem.bars[j];

      if (
        prevBar.id !== newBar.id ||
        !Object.is(prevBar.value, newBar.value) ||
        prevBar.label !== newBar.label ||
        prevBar.legendId !== newBar.legendId ||
        prevBar.tooltip !== newBar.tooltip
      ) {
        return true;
      }
    }
  }

  return false;
};

const SHALLOW_COMPARED_PROPS = new Set<keyof VerticalBarChartProps>([
  'scale',
  'lineSeries',
  'legends',
  'style',
  'classes',
]);

/**
 * Memory-efficient props comparison
 */
export const shouldChartRerender = (
  prevProps: Partial<VerticalBarChartProps>,
  newProps: Partial<VerticalBarChartProps>
): boolean => {
  if (prevProps === newProps) return false;

  const keys = new Set<string>([
    ...Object.keys(prevProps),
    ...Object.keys(newProps),
  ]);

  for (const key of keys) {
    if (key === 'data') {
      if (hasChartDataChanged(prevProps.data || [], newProps.data || [])) {
        return true;
      }
      continue;
    }

    const propKey = key as keyof VerticalBarChartProps;
    if (SHALLOW_COMPARED_PROPS.has(propKey)) {
      if (!shallowEqual(prevProps[propKey], newProps[propKey])) {
        return true;
      }
      continue;
    }

    if (!Object.is(prevProps[propKey], newProps[propKey])) {
      return true;
    }
  }

  return false;
};

export default React.memo(VerticalBarChart, (prev, next) => !shouldChartRerender(prev, next));

// ==================== OPTIONAL UTILITIES  ====================

/** Performance monitoring hook for development */
export const useChartPerformanceMonitor = (enabled: boolean = false) => {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    let rafId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let fps = 0;

    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();

      if (currentTime >= lastTime + 1000) {
        fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        frameCount = 0;
        lastTime = currentTime;

        const perfMemory = (performance as unknown as { memory?: { usedJSHeapSize: number; totalJSHeapSize: number } }).memory;
        console.log('Chart Performance:', {
          fps,
          memoryUsage: perfMemory
            ? {
                used: Math.round(perfMemory.usedJSHeapSize / 1048576),
                total: Math.round(perfMemory.totalJSHeapSize / 1048576)
              }
            : 'Not available'
        });
      }

      rafId = requestAnimationFrame(measureFPS);
    };

    rafId = requestAnimationFrame(measureFPS);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);
};

/**
 * Virtual scrolling hook for large datasets (no memoization)
 */
export const useVirtualizedChart = (
  data: VerticalBarChartProps['data'],
  containerWidth: number,
  itemWidth: number,
  overscan: number = 5
) => {
  const [scrollLeft, setScrollLeft] = useState(0);
  const [range, setRange] = useState(() => ({
    startIndex: 0,
    endIndex: data.length,
    visibleData: data,
  }));
  
  useEffect(() => {
    const startIndex = Math.max(0, Math.floor(scrollLeft / itemWidth) - overscan);
    const endIndex = Math.min(
      data.length,
      Math.ceil((scrollLeft + containerWidth) / itemWidth) + overscan
    );
    setRange({
      startIndex,
      endIndex,
      visibleData: data.slice(startIndex, endIndex)
    });
  }, [data, scrollLeft, containerWidth, itemWidth, overscan]);
  
  return {
    ...range,
    onScroll: (e: React.UIEvent<HTMLDivElement>) => {
      setScrollLeft(e.currentTarget.scrollLeft);
    }
  };
};

// ==================== EXPORT TYPES FOR EXTERNAL USE ====================

export type { VerticalBarChartProps, VerticalBarChartLineSeries };
