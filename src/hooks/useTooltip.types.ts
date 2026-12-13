import type React from 'react';

export type TooltipState = {
	visible: boolean;
	x: number;
	y: number;
	content: string;
};

export type TooltipApi = {
	getSnapshot: () => TooltipState;
	getServerSnapshot: () => TooltipState;
	subscribe: (listener: () => void) => () => void;
	showAtEvent: (
		evt: React.MouseEvent,
		content: string,
		bodyEl?: HTMLDivElement | null
	) => void;
	showAtElement: (
		el: Element,
		content: string,
		bodyEl?: HTMLDivElement | null
	) => void;
	hide: () => void;
};
