export const constrainToViewport = (
	x: number,
	y: number
): { x: number; y: number } => {
	return {
		x: Math.max(0, x),
		y: Math.max(0, y),
	};
};

export const constrainSize = (
	width: number,
	height: number,
	minWidth: number = 150,
	maxWidth: number = 500,
	minHeight: number = 150,
	maxHeight: number = 500
): { width: number; height: number } => {
	return {
		width: Math.min(maxWidth, Math.max(minWidth, width)),
		height: Math.min(maxHeight, Math.max(minHeight, height)),
	};
};
