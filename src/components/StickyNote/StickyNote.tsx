import React, { useRef } from "react";
import { Note } from "@/utils/types";
import { useNoteDrag } from "@/hooks/useNoteDrag";
import { useNoteResize } from "@/hooks/useNoteResize";
import "./StickyNote.css";

interface StickyNoteProps {
	note: Note;
}

const StickyNote = ({ note }: StickyNoteProps) => {
	const stickyNoteRef = useRef<HTMLDivElement>(null);
	const { onMouseDown } = useNoteDrag(note, stickyNoteRef);
	const { onResizeMouseDown } = useNoteResize(note);

	const noteStyle: React.CSSProperties = {
		position: "absolute",
		left: `${note.position.x}px`,
		top: `${note.position.y}px`,
		width: `${note.size.width}px`,
		height: `${note.size.height}px`,
		backgroundColor: note.color || "#ffeb3b",
		zIndex: note.zIndex || 1,
		cursor: "grab",
	};

	return (
		<div
			ref={stickyNoteRef}
			className="sticky-note"
			style={noteStyle}
			onMouseDown={onMouseDown}
		>
			<div className="resize-handle" onMouseDown={onResizeMouseDown}></div>
		</div>
	);
};

export default React.memo(StickyNote, (prevProps, nextProps) => {
	return (
		prevProps.note.id === nextProps.note.id &&
		prevProps.note.position.x === nextProps.note.position.x &&
		prevProps.note.position.y === nextProps.note.position.y &&
		prevProps.note.size.width === nextProps.note.size.width &&
		prevProps.note.size.height === nextProps.note.size.height &&
		prevProps.note.color === nextProps.note.color &&
		prevProps.note.zIndex === nextProps.note.zIndex
	);
});
