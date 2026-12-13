import { identityKey, stableKeys, mapWithStableKeys } from '@/utils/stableKeys';
import React from 'react';
import styles from './VerticalBarChart.module.css';
import type { VerticalBarChartProps, VerticalBarChartLineSeries, ChartLegendItem } from './VerticalBarChart.types';
import { getBarGeometry, type ChartScale } from '@/utils/scale';
import { classNames } from '@/utils/classNames';

// ==================== GEOMETRY CALCULATION FUNCTIONS ====================

const computeGroupWidth = (
  containerWidth: number,
  totalCategories: number,
  categorySpacing: number
): number => {
  const gaps = Math.max(0, totalCategories - 1) * categorySpacing;
  return totalCategories > 0 ? Math.max(0, (containerWidth - gaps) / totalCategories) : 0;
};

const createValueToY = (
  chartHeight: number,
  dpr: number,
  getValuePercentage: (value: number) => number
) => (value: number): number => {
  const pct = getValuePercentage(value) / 100;
  return (1 - pct) * chartHeight * dpr;
};

const createCategoryCenterX = (
  groupWidth: number,
  categorySpacing: number,
  dpr: number
) => (index: number): number => {
  const xCss = index * (groupWidth + categorySpacing) + groupWidth / 2;
  return xCss * dpr;
};

// ==================== OPTIMIZED LINE RENDERING ====================

export const renderLineLayer = (
  showLine: boolean,
  lineSeries: ReadonlyArray<VerticalBarChartLineSeries>,
  containerWidth: number,
  chartHeight: number,
  data: VerticalBarChartProps['data'],
  categorySpacing: number,
  getValuePercentage: (value: number) => number,
  lineWidth: number,
  showLinePoints: boolean,
  linePointRadius: number,
  legendMap: Map<string, ChartLegendItem>,
  hoveredLegendId: string | null,
  showTooltip: boolean,
  onEnterOrMove: (evt: React.MouseEvent<SVGElement>) => void,
  onLeave: () => void,
  onFocus: (evt: React.FocusEvent<SVGElement>) => void,
  onBlur: () => void,
  unstyled: boolean,
  classes: VerticalBarChartProps['classes']
): React.ReactElement | null => {
  if (!showLine || lineSeries.length === 0 || containerWidth <= 0 || data.length === 0) return null;

  return (
    <svg
      className={unstyled ? classes?.lineLayer : classNames(styles.chart__lineLayer, classes?.lineLayer)}
      width={containerWidth}
      height={chartHeight}
      viewBox={`0 0 ${containerWidth} ${chartHeight}`}
      aria-label="Line series"
    >
      {mapWithStableKeys(lineSeries, series => identityKey(series.id, series.legendId), (series, _index, seriesKey) => {
        const totalCategories = data.length;
        const groupWidth = computeGroupWidth(containerWidth, totalCategories, categorySpacing);
        const valueToY = createValueToY(chartHeight, 1, getValuePercentage);
        const categoryCenterX = createCategoryCenterX(groupWidth, categorySpacing, 1);

        const points = Array.from({ length: totalCategories }, (_, idx) => {
          const value = series.values[idx];
          return Number.isFinite(value) ? { x: categoryCenterX(idx), y: valueToY(value) } : null;
        });
        const pointKeys = stableKeys(data, item => identityKey(item.id, item.category));
        const d = points.map((p, i) => p ? `${i > 0 && points[i - 1] ? 'L' : 'M'} ${p.x} ${p.y}` : '').filter(Boolean).join(' ');

        const legend = legendMap.get(series.legendId);
        const strokeColor = legend?.color || '#888888';
        const isDimmed = hoveredLegendId !== null && series.legendId !== hoveredLegendId;

        return (
          <g key={seriesKey}>
            <path
              d={d}
              stroke={strokeColor}
              strokeWidth={Math.max(1, lineWidth)}
              fill="none"
              strokeDasharray={series.dashed ? '6 4' : undefined}
              className={!unstyled && isDimmed ? styles['chart__line--dimmed'] : undefined}
              aria-hidden="true"
            />
            {showLinePoints && points.map((p, idx) => {
              if (!p) return null;
              const categoryLabel = data[idx]?.category ?? `${idx + 1}`;
              const legendLabel = legend?.label || series.legendId;
              const valueAtPoint = series.values[idx];
              const titleText = `${categoryLabel} - ${legendLabel}: ${valueAtPoint}`;

              return (
                <circle
                  key={pointKeys[idx]}
                  cx={p.x}
                  cy={p.y}
                  r={Math.max(1, linePointRadius)}
                  fill={strokeColor}
                  className={!unstyled && isDimmed ? styles['chart__dot--dimmed'] : undefined}
                  data-tooltip={titleText}
                  aria-label={titleText}
                  tabIndex={0}
                  onMouseEnter={onEnterOrMove}
                  onMouseMove={onEnterOrMove}
                  onMouseLeave={onLeave}
                  onFocus={onFocus}
                  onBlur={onBlur}
                >
                  {!showTooltip && <title>{titleText}</title>}
                </circle>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

export const renderBars = (
  data: VerticalBarChartProps['data'],
  barSpacing: number,
  scale: ChartScale,
  showValues: boolean,
  animated: boolean,
  animationDuration: number,
  legendMap: Map<string, ChartLegendItem>,
  onBarClick: VerticalBarChartProps['onBarClick'] | undefined,
  hoveredLegendId: string | null,
  showTooltip: boolean,
  onEnterOrMove: (evt: React.MouseEvent<HTMLButtonElement>) => void,
  onLeave: () => void,
  onFocus: (evt: React.FocusEvent<HTMLButtonElement>) => void,
  onBlur: () => void,
  unstyled: boolean,
  classes: VerticalBarChartProps['classes']
): React.ReactElement[] => (
  mapWithStableKeys(data, item => identityKey(item.id, item.category), (item, categoryIndex, categoryKey) => (
    <div
      key={categoryKey}
      className={unstyled ? classes?.group : classNames(styles.chart__group, classes?.group)}
      style={{ gap: `${barSpacing}px` }}
      aria-label={item.category}
    >
      {mapWithStableKeys(item.bars, bar => identityKey(bar.id, bar.legendId), (bar, barIndex, barKey) => {
        const { length: height, offset } = getBarGeometry(bar.value, scale);
        const legend = (legendMap as Map<string, ChartLegendItem>).get(bar.legendId);
        const color = legend?.color || '#999999';

        const baseStyle: React.CSSProperties & {
          ['--bar-height']?: string;
        } = {
          backgroundColor: color,
          bottom: `${offset}%`,
          position: 'relative',
          minHeight: 0,
          padding: 0,
          animationDuration: animated ? `${animationDuration}ms` : '0ms',
          animationDelay: animated
            ? `${Math.min(300, categoryIndex * 100 + barIndex * 50)}ms`
            : '0ms',
        };

        const barStyle = animated && !unstyled
          ? { ...baseStyle, ['--bar-height']: `${height}%` }
          : { ...baseStyle, height: `${height}%` };

        const ariaLabel = legend ? `${item.category} - ${legend.label}: ${bar.value}` : `${item.category}: ${bar.value}`;
        const titleText = bar.tooltip || ariaLabel;
        const isDimmed = hoveredLegendId !== null && bar.legendId !== hoveredLegendId;

        return (
          <button
            key={barKey}
            className={
              unstyled
                ? classNames(classes?.bar)
                : classNames(styles.chart__bar, isDimmed ? styles['chart__bar--dimmed'] : undefined, classes?.bar)
            }
            style={barStyle}
            onClick={() => onBarClick?.(bar, categoryIndex, barIndex)}
            aria-label={ariaLabel}
            title={showTooltip ? undefined : titleText}
            data-tooltip={titleText}
            type="button"
            onMouseEnter={onEnterOrMove}
            onMouseMove={onEnterOrMove}
            onMouseLeave={onLeave}
            onFocus={onFocus}
            onBlur={onBlur}
          >
            {showValues && (
              <span className={unstyled ? classes?.barValue : classNames(styles['chart__bar-value'], classes?.barValue)}>{bar.value}</span>
            )}
          </button>
        );
      })}
    </div>
  ))
);

export const renderXLabels = (
  data: VerticalBarChartProps['data'],
  categorySpacing: number,
  unstyled: boolean,
  classes: VerticalBarChartProps['classes']
): React.ReactElement => (
  <div
    className={unstyled ? classes?.xLabels : classNames(styles.chart__xLabels, classes?.xLabels)}
    style={{ gap: `${categorySpacing}px` }}
  >
    {mapWithStableKeys(data, item => identityKey(item.id, item.category), (item, _index, categoryKey) => (
      <div key={categoryKey} className={unstyled ? classes?.xLabel : classNames(styles.chart__xLabel, classes?.xLabel)}>
        {item.category}
      </div>
    ))}
  </div>
);

