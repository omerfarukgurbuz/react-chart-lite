export type Point = { x: number; y: number };

export type RadarAxesProps = {
	unstyled?: boolean;
	show: boolean;
	center: number;
	endpoints: Point[];
	strokeColor?: string;
}; 