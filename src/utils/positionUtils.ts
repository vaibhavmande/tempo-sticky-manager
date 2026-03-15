import { Size, Position } from "@/utils/types";

export type SizeOption = "small" | "medium" | "large";
export type PositionOption =
	| "center"
	| "top-left"
	| "top-center"
	| "bottom-center";

export const SIZE_MAP: Record<SizeOption, Size> = {
	small: { width: 150, height: 150 },
	medium: { width: 250, height: 250 },
	large: { width: 350, height: 350 },
};

export const calculatePosition = (
	positionOption: PositionOption,
	size: Size
): Position => {
	const container = document.querySelector(".notes-container") as HTMLElement;
	const containerWidth = container?.clientWidth || window.innerWidth;
	const containerHeight = container?.clientHeight || window.innerHeight;

	const availableWidth = containerWidth;
	const availableHeight = containerHeight;

	switch (positionOption) {
		case "center":
			return {
				x: (availableWidth - size.width) / 2,
				y: (availableHeight - size.height) / 2,
			};
		case "top-left":
			return {
				x: 20,
				y: 20,
			};
		case "top-center":
			return {
				x: (availableWidth - size.width) / 2,
				y: 20,
			};
		case "bottom-center":
			return {
				x: (availableWidth - size.width) / 2,
				y: availableHeight - size.height - 20,
			};
		default:
			return { x: 50, y: 50 };
	}
};
