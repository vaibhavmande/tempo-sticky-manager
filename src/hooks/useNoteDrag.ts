import { useRef } from "react";
import { Note } from "@/utils/types";
import { useNotesStore } from "@/store/useNotesStore";
import { constrainToViewport } from "@/utils/boundaryUtils";

export const useNoteDrag = (
	note: Note,
	stickyNoteRef: React.RefObject<HTMLDivElement | null>
) => {
	const dragOffsetRef = useRef({ x: 0, y: 0 });
	const dragging = useRef(false);

	const bringToFront = useNotesStore(state => state.bringToFront);
	const updatePosition = useNotesStore(state => state.updatePosition);

	const onMouseDown = (e: React.MouseEvent) => {
		e.preventDefault();

		bringToFront(note.id);
		dragging.current = true;

		if (stickyNoteRef.current) {
			stickyNoteRef.current.style.cursor = "grabbing";
		}

		dragOffsetRef.current = {
			x: e.clientX - note.position.x,
			y: e.clientY - note.position.y,
		};

		const onMove = (e: MouseEvent) => {
			if (!dragging.current) return;

			const newPosition = constrainToViewport(
				e.clientX - dragOffsetRef.current.x,
				e.clientY - dragOffsetRef.current.y
			);

			updatePosition(note.id, newPosition);
		};

		const onUp = () => {
			dragging.current = false;

			if (stickyNoteRef.current) {
				stickyNoteRef.current.style.cursor = "grab";
			}

			document.removeEventListener("mousemove", onMove);
			document.removeEventListener("mouseup", onUp);
		};

		document.addEventListener("mousemove", onMove);
		document.addEventListener("mouseup", onUp);
	};

	return { onMouseDown };
};
