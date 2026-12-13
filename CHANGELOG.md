# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.1.0] - 2026-12-13

### Added
- Optional stable datum and series IDs to preserve element identity during data reordering.
- Real Chromium demo regression tests at desktop and mobile viewport sizes, and a packed-package Next.js App Router consumer check.

### Fixed
- Draw signed bars relative to zero and validate numeric domains and grid intervals.
- Preserve small positive pie slices with adaptive padding and avoid overflow when calculating slice proportions.
- Skip missing or non-finite line and radar points rather than displaying invented zero values.
- Align vertical bar, line, grid and category label layouts; clamp tooltips within plot bounds.
- Restore keyboard focus indicators and legend keyboard interaction; apply unstyled mode consistently to shared chart parts.

### Changed
- Isolate tooltip updates from the chart render tree and coalesce pointer updates with animation frames.
- Bound staggered animation delays and respect reduced-motion preferences.
- Extract vertical rendering helpers, shared tooltip handlers and independent shared grid styles.

## [2.0.1] - 2026-12-13

### Documentation
- Redesign the README, split out the API reference, and add reproducible browser screenshots.
- Fix grid border-side styling in plain CSS environments and increase the vertical tick label width.

### Fixed
- Include visible line-series values in automatic vertical bar chart scales and hide inactive line legends.
- Do not render invisible pie slices or their labels and focus targets.
- Ignore non-finite values when inferring chart scales and prevent non-finite geometry in bar and radar charts.
- Keep unstyled bars sized when built-in animation styles are absent; remove duplicate horizontal bar spacing.
- Reset tooltips when disabled and allow keyboard focus on visible line points.
- Preserve a zero upper bound for non-flat negative-baseline scales and handle missing ResizeObserver.

### Changed
- Make build cleanup cross-platform and validate npm package contents.
- Run type checks, unit tests (including tooltip tests), build and packaging checks in CI for React 18/19.
- Improve contributor onboarding, issue forms, security guidance and release checks.
- Configure Dependabot for dependency and GitHub Actions update proposals.

## [2.0.0] - 2025-09-29

### Changed
- Release version bumped to 2.0.0 to mark a new stable line. No API changes from the latest 1.x.

### Added
- Initial release of react-chart-lite
- HorizontalBarChart component with full customization support
- VerticalBarChart component with optional line series overlay
- PieChart component with donut variant support
- RadarChart component for multi-dimensional data visualization
- CSS Modules based styling with zero external CSS framework dependencies
- Full TypeScript support with comprehensive type definitions
- Theme customization via CSS custom properties
- Accessibility features including ARIA labels and keyboard navigation
- SSR/CSR compatibility for Next.js and other frameworks
- Tooltip support with smart positioning
- Legend component with interactive hover effects
- Grid system with customizable line styles (solid, dashed, dotted)
- Animation support with configurable duration
- Responsive design that adapts to container size
- `unstyled` prop for complete style customization
- `classes` prop for granular style overrides
- Auto-scaling when scale not provided
- Value formatting support for different data types
- Click handlers for interactive charts
- Comprehensive documentation for each component
- Example application using Vite + React 19

### Features by Component

#### HorizontalBarChart
- Multiple series support
- Customizable bar height and spacing
- Optional value labels on bars
- Horizontal and vertical grid lines
- Category-based grouping

#### VerticalBarChart
- Multiple bar series
- Optional line series overlay
- Mixed chart types (bar + line)
- Customizable chart height
- Line points with configurable radius

#### PieChart
- Full pie and donut modes
- Customizable inner radius ratio
- Pad angle for slice separation
- Label formatter for custom text
- Percentage calculations

#### RadarChart
- Multiple data series
- Customizable axes count
- Fill opacity per series
- Grid rings with intervals
- Axis labels positioning

### Technical Features
- React 18 and 19 compatibility
- Tree-shakeable exports
- Minimal bundle size
- No runtime dependencies beyond React
- CSS Modules for style isolation
- Build system using TypeScript + tsc-alias
- Automatic CSS copying in build process

## [1.0.0] - 2024-XX-XX

### Added
- First stable release
- Production-ready components
- Complete documentation
- MIT License
