'use client';

import React, { useState, useRef, useMemo, useCallback, useId } from 'react';
import { useTooltip } from '@/hooks/useTooltip';
import { ChartHeader } from '../shared/chart/parts/ChartHeader';
import { Legend as SharedLegend } from '../shared/chart/parts/Legend';
import styles from './PieChart.module.css';
import type { PieChartProps, ChartLegendItem } from './PieChart.types';
import { polarToCartesian, buildArcPath, roundTo } from '@/utils/geometry';
import { classNames } from '@/utils/classNames';

/**
 * PieChart: interactive pie/donut chart with legend and tooltips
 */
function PieChart({
  data,
  legends,
  title,
  subtitle,
  iconSrc,
  showLegend = true,
  size = 360,
  innerRadiusRatio = 0,
  padAngle = 0,
  showLabels = true,
  labelFormatter,
  className = '',
  id,
  showTooltip = false,
  style,
  unstyled = false,
  classes,
}: PieChartProps) {
  // Derived ids and tooltip
  const reactId = useId();
  const chartId = id ?? reactId;

  const svgWrapRef = useRef<HTMLDivElement | null>(null);
  const tooltip = useTooltip({ enabled: showTooltip });

  // Computed totals and geometry
  const { divisor, scaledTotal } = useMemo(() => {
    let divisor = 0;
    for (const d of data) if (Number.isFinite(d.value)) divisor = Math.max(divisor, d.value);
    const scaledTotal = divisor > 0 ? data.reduce((sum, d) => sum + (Number.isFinite(d.value) && d.value > 0 ? d.value / divisor : 0), 0) : 0;
    return { divisor, scaledTotal };
  }, [data]);

  const viewSize = Number.isFinite(size) && size > 0 ? size : 360;
  const cx = viewSize / 2;
  const cy = viewSize / 2;
  const outerR = viewSize * 0.45; // padding inside box
  const innerR = Math.max(0, Math.min(outerR * (Number.isFinite(innerRadiusRatio) ? innerRadiusRatio : 0), outerR - 1));
  const gap = (Number.isFinite(padAngle) ? Math.max(0, Math.min(10, padAngle)) : 0);

  // Derived slices
  const slices = useMemo(() => {
    let currentAngle = -90; // start at top
    return data.map(d => {
      const fraction = scaledTotal > 0 && Number.isFinite(d.value) && d.value > 0 ? (d.value / divisor) / scaledTotal : 0;
      const angle = fraction * 360;
      const sliceGap = fraction === 1 ? 0 : Math.min(gap, angle / 2);
      const start = currentAngle + sliceGap / 2;
      const end = currentAngle + angle - sliceGap / 2;
      currentAngle += angle;
      const path = buildArcPath(cx, cy, outerR, innerR, start, end);
      return { datum: d, start, end, fraction, path };
    });
  }, [data, divisor, scaledTotal, gap, cx, cy, outerR, innerR]);

  // Legend map for O(1) lookups
  const legendMap = useMemo(() => {
    const m = new Map<string, ChartLegendItem>();
    legends.forEach(l => m.set(l.id, l));
    return m;
  }, [legends]);

  // Hover state for legend interactions
  const [hoveredLegendId, setHoveredLegendId] = useState<string | null>(null);

  // Container class names
  const containerClasses = useMemo(() => (
    unstyled ? classNames(className, classes?.root) : classNames(styles.pie, className, classes?.root)
  ), [unstyled, className, classes?.root]);

  // Tooltip handlers (stable)
  // Unified tooltip handlers using data-tooltip
  const handleEnterOrMove = useCallback((evt: React.MouseEvent<SVGElement>) => {
    const el = evt.currentTarget as Element;
    const content = el.getAttribute('data-tooltip') || '';
    if (content) {
      tooltip.showAtEvent(evt as unknown as React.MouseEvent, content, svgWrapRef.current);
    }
  }, [tooltip]);

  const handleLeave = useCallback(() => {
    tooltip.hide();
  }, [tooltip]);

  const handleFocus = useCallback((evt: React.FocusEvent<SVGElement>) => {
    const el = evt.currentTarget as Element;
    const content = el.getAttribute('data-tooltip') || '';
    if (content) {
      tooltip.showAtElement(el, content, svgWrapRef.current);
    }
  }, [tooltip]);

  const handleBlur = useCallback(() => {
    tooltip.hide();
  }, [tooltip]);

  return (
    <div className={containerClasses} id={chartId} style={style}>
      <ChartHeader
        variant="pie"
        iconSrc={iconSrc}
        title={title}
        subtitle={subtitle}
      />
      <div className={unstyled ? classes?.container : classNames(styles.pie__container, classes?.container)}>
        <div className={unstyled ? classes?.square : classNames(styles.pie__square, classes?.square)} ref={svgWrapRef}>
          <svg
            className={unstyled ? classes?.svg : classNames(styles.pie__svg, classes?.svg)}
            viewBox={`0 0 ${viewSize} ${viewSize}`}
            aria-label="Pie chart"
          >
            <g>
              {slices.map((s, idx) => {
                if (!s.path) return null;
                const legend = legendMap.get(s.datum.legendId);
                const fill = legend?.color || '#999999';
                const label = legend?.label || s.datum.legendId;
                const isDimmed = hoveredLegendId !== null && s.datum.legendId !== hoveredLegendId;
                const percent = Math.round(s.fraction * 100);
                const titleText = `${label}: ${percent}%`;
                return (
                  <path
                    key={idx}
                    d={s.path}
                    fill={fill}
                    aria-label={`${label}: ${(s.fraction * 100).toFixed(1)}%`}
                    className={classNames(
                      !unstyled && isDimmed && styles['pie__slice--dimmed']
                    )}
                    data-tooltip={titleText}
                    tabIndex={0}
                    onMouseEnter={handleEnterOrMove}
                    onMouseMove={handleEnterOrMove}
                    onMouseLeave={handleLeave}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  >
                    {!showTooltip && <title>{titleText}</title>}
                  </path>
                );
              })}
            </g>

            {showLabels && (
              <g>
                {slices.map((s, idx) => {
                  if (!s.path) return null;
                  const legend = legendMap.get(s.datum.legendId);
                  const legendLabel = legend?.label || s.datum.legendId;
                  const mid = (s.start + s.end) / 2;
                  const r = innerR > 0 ? (innerR + outerR) / 2 : outerR * 0.67;
                  const p = polarToCartesian(cx, cy, r, mid);
                  const px = roundTo(p.x);
                  const py = roundTo(p.y);
                  const text = labelFormatter
                    ? labelFormatter(s.fraction, s.datum.value, legendLabel)
                    : `${Math.round(s.fraction * 100)}%`;
                  return (
                    <text
                      key={`lbl-${idx}`}
                      x={px}
                      y={py}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={unstyled ? classes?.label : classNames(styles.pie__label, classes?.label)}
                    >
                      {text}
                    </text>
                  );
                })}
              </g>
            )}
          </svg>
          {showTooltip && tooltip.state.visible && (
            <div
              className={unstyled ? classes?.tooltip : classNames(styles.pie__tooltip, classes?.tooltip)}
              style={{ left: tooltip.state.x, top: tooltip.state.y }}
              role="status"
              aria-live="polite"
            >
              {tooltip.state.content}
            </div>
          )}
        </div>
      </div>
      <SharedLegend
        variant="pie"
        show={showLegend}
        items={legends}
        onEnter={id => setHoveredLegendId(id)}
        onLeave={() => setHoveredLegendId(null)}
      />
    </div>
  );
}

export default React.memo(PieChart);
