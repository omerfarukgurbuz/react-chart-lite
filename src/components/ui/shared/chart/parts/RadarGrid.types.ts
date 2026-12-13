export type Point = { x: number; y: number };

export type RadarGridProps = {
	unstyled?: boolean;
	show: boolean;
	gridLevels: Array<Point[]>;
	strokeColor?: string;
}; 