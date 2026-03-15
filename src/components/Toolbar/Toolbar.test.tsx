import { render, screen, fireEvent } from "@testing-library/react";
import Toolbar from "./Toolbar";

describe("Toolbar", () => {
	let mockOnCreateNote: jest.Mock;

	beforeEach(() => {
		mockOnCreateNote = jest.fn();
	});

	afterEach(() => {
		jest.clearAllMocks();
	});

	describe("Size selection", () => {
		it("should call onCreateNote with small size dimensions", () => {
			render(<Toolbar onCreateNote={mockOnCreateNote} />);

			const sizeSelect = screen.getByLabelText(/size/i);
			const createButton = screen.getByRole("button", { name: /create note/i });

			fireEvent.change(sizeSelect, { target: { value: "small" } });
			fireEvent.click(createButton);

			expect(mockOnCreateNote).toHaveBeenCalledTimes(1);
			expect(mockOnCreateNote).toHaveBeenCalledWith({
				size: { width: 150, height: 150 },
				position: expect.objectContaining({
					x: expect.any(Number),
					y: expect.any(Number),
				}),
				color: "#ffeb3b",
			});
		});

		it("should call onCreateNote with medium size dimensions", () => {
			render(<Toolbar onCreateNote={mockOnCreateNote} />);

			const sizeSelect = screen.getByLabelText(/size/i);
			const createButton = screen.getByRole("button", { name: /create note/i });

			fireEvent.change(sizeSelect, { target: { value: "medium" } });
			fireEvent.click(createButton);

			expect(mockOnCreateNote).toHaveBeenCalledTimes(1);
			expect(mockOnCreateNote).toHaveBeenCalledWith({
				size: { width: 250, height: 250 },
				position: expect.objectContaining({
					x: expect.any(Number),
					y: expect.any(Number),
				}),
				color: "#ffeb3b",
			});
		});

		it("should call onCreateNote with large size dimensions", () => {
			render(<Toolbar onCreateNote={mockOnCreateNote} />);

			const sizeSelect = screen.getByLabelText(/size/i);
			const createButton = screen.getByRole("button", { name: /create note/i });

			fireEvent.change(sizeSelect, { target: { value: "large" } });
			fireEvent.click(createButton);

			expect(mockOnCreateNote).toHaveBeenCalledTimes(1);
			expect(mockOnCreateNote).toHaveBeenCalledWith({
				size: { width: 350, height: 350 },
				position: expect.objectContaining({
					x: expect.any(Number),
					y: expect.any(Number),
				}),
				color: "#ffeb3b",
			});
		});
	});

	describe("Position selection", () => {
		it("should call onCreateNote with top-left position", () => {
			render(<Toolbar onCreateNote={mockOnCreateNote} />);

			const positionSelect = screen.getByLabelText(/position/i);
			const createButton = screen.getByRole("button", { name: /create note/i });

			fireEvent.change(positionSelect, { target: { value: "top-left" } });
			fireEvent.click(createButton);

			expect(mockOnCreateNote).toHaveBeenCalledTimes(1);
			expect(mockOnCreateNote).toHaveBeenCalledWith({
				size: { width: 250, height: 250 },
				position: { x: 20, y: 20 },
				color: "#ffeb3b",
			});
		});
	});
});
