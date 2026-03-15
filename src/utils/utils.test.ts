import { constrainToViewport, constrainSize } from "./boundaryUtils";
import { SIZE_MAP, SizeOption } from "./positionUtils";
import { MIN_WIDTH, MIN_HEIGHT } from "./screenUtils";

describe("boundaryUtils", () => {
	describe("constrainToViewport", () => {
		it("should clamp negative x coordinate to 0", () => {
			const result = constrainToViewport(-50, 100);
			expect(result.x).toBe(0);
			expect(result.y).toBe(100);
		});

		it("should clamp negative y coordinate to 0", () => {
			const result = constrainToViewport(100, -50);
			expect(result.x).toBe(100);
			expect(result.y).toBe(0);
		});

		it("should clamp both negative coordinates to 0", () => {
			const result = constrainToViewport(-100, -200);
			expect(result.x).toBe(0);
			expect(result.y).toBe(0);
		});

		it("should pass through positive coordinates unchanged", () => {
			const result = constrainToViewport(150, 250);
			expect(result.x).toBe(150);
			expect(result.y).toBe(250);
		});

		it("should handle zero coordinates", () => {
			const result = constrainToViewport(0, 0);
			expect(result.x).toBe(0);
			expect(result.y).toBe(0);
		});
	});

	describe("constrainSize", () => {
		it("should constrain width below minimum to minimum", () => {
			const result = constrainSize(100, 200);
			expect(result.width).toBe(150);
			expect(result.height).toBe(200);
		});

		it("should constrain height below minimum to minimum", () => {
			const result = constrainSize(200, 100);
			expect(result.width).toBe(200);
			expect(result.height).toBe(150);
		});

		it("should constrain width above maximum to maximum", () => {
			const result = constrainSize(600, 200);
			expect(result.width).toBe(500);
			expect(result.height).toBe(200);
		});

		it("should constrain height above maximum to maximum", () => {
			const result = constrainSize(200, 600);
			expect(result.width).toBe(200);
			expect(result.height).toBe(500);
		});

		it("should pass through values within bounds", () => {
			const result = constrainSize(300, 400);
			expect(result.width).toBe(300);
			expect(result.height).toBe(400);
		});

		it("should use custom min/max values when provided", () => {
			const result = constrainSize(50, 50, 100, 200, 100, 200);
			expect(result.width).toBe(100);
			expect(result.height).toBe(100);
		});

		it("should constrain to custom max values", () => {
			const result = constrainSize(300, 300, 100, 200, 100, 200);
			expect(result.width).toBe(200);
			expect(result.height).toBe(200);
		});

		it("should handle edge case at exact minimum", () => {
			const result = constrainSize(150, 150);
			expect(result.width).toBe(150);
			expect(result.height).toBe(150);
		});

		it("should handle edge case at exact maximum", () => {
			const result = constrainSize(500, 500);
			expect(result.width).toBe(500);
			expect(result.height).toBe(500);
		});
	});
});

describe("positionUtils", () => {
	describe("SIZE_MAP", () => {
		it("should have correct dimensions for small size", () => {
			expect(SIZE_MAP.small).toEqual({ width: 150, height: 150 });
		});

		it("should have correct dimensions for medium size", () => {
			expect(SIZE_MAP.medium).toEqual({ width: 250, height: 250 });
		});

		it("should have correct dimensions for large size", () => {
			expect(SIZE_MAP.large).toEqual({ width: 350, height: 350 });
		});

		it("should contain all size options", () => {
			const sizeOptions: SizeOption[] = ["small", "medium", "large"];
			sizeOptions.forEach(option => {
				expect(SIZE_MAP[option]).toBeDefined();
				expect(SIZE_MAP[option].width).toBeGreaterThan(0);
				expect(SIZE_MAP[option].height).toBeGreaterThan(0);
			});
		});
	});
});

describe("screenUtils", () => {
	describe("constants", () => {
		it("should have MIN_WIDTH set to 1024", () => {
			expect(MIN_WIDTH).toBe(1024);
		});

		it("should have MIN_HEIGHT set to 768", () => {
			expect(MIN_HEIGHT).toBe(768);
		});
	});
});
