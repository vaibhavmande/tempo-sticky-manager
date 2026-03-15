import React, { useState } from "react";
import { Note } from "@/utils/types";
import {
	calculatePosition,
	SIZE_MAP,
	SizeOption,
	PositionOption,
} from "@/utils/positionUtils";
import "./Toolbar.css";

interface ToolbarProps {
	onCreateNote: (note: Omit<Note, "id">) => void;
}

const Toolbar = ({ onCreateNote }: ToolbarProps) => {
	const [selectedSize, setSelectedSize] = useState<SizeOption>("medium");
	const [selectedPosition, setSelectedPosition] =
		useState<PositionOption>("center");

	const handleCreateNote = () => {
		const size = SIZE_MAP[selectedSize];
		const position = calculatePosition(selectedPosition, size);

		const noteData = {
			position,
			size,
			color: "#ffeb3b",
		};
		onCreateNote(noteData);
	};

	const handleSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setSelectedSize(e.target.value as SizeOption);
	};

	const handlePositionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setSelectedPosition(e.target.value as PositionOption);
	};

	return (
		<form
			className="toolbar"
			onSubmit={e => {
				e.preventDefault();
				handleCreateNote();
			}}
		>
			<h2>Create New Note</h2>
			<div className="toolbar-controls">
				<div className="control-group">
					<label htmlFor="size-select">Size:</label>
					<select
						id="size-select"
						value={selectedSize}
						onChange={handleSizeChange}
						className="select-input"
					>
						<option value="small">Small (150x150)</option>
						<option value="medium">Medium (250x250)</option>
						<option value="large">Large (350x350)</option>
					</select>
				</div>

				<div className="control-group">
					<label htmlFor="position-select">Position:</label>
					<select
						id="position-select"
						value={selectedPosition}
						onChange={handlePositionChange}
						className="select-input"
					>
						<option value="center">Center</option>
						<option value="top-left">Top Left</option>
						<option value="top-center">Top Center</option>
						<option value="bottom-center">Bottom Center</option>
					</select>
				</div>

				<button type="submit" className="create-button">
					Create Note
				</button>
			</div>
		</form>
	);
};

export default Toolbar;
