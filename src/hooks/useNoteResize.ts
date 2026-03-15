import { useRef } from "react";
import { Note } from "@/utils/types";
import { useNotesStore } from "@/store/useNotesStore";
import { constrainSize } from "@/utils/boundaryUtils";

export const useNoteResize = (note: Note) => {
	const resizing = useRef(false);

	const bringToFront = useNotesStore(state => state.bringToFront);
	const updateSize = useNotesStore(state => state.updateSize);

	const onResizeMouseDown = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();

		bringToFront(note.id);
		resizing.current = true;

		const startX = e.clientX;
		const startY = e.clientY;
		const startWidth = note.size.width;
		const startHeight = note.size.height;

		const onMove = (e: MouseEvent) => {
			if (!resizing.current) return;

			const deltaX = e.clientX - startX;
			const deltaY = e.clientY - startY;

			const newSize = constrainSize(startWidth + deltaX, startHeight + deltaY);

			updateSize(note.id, newSize);
		};

		const onUp = () => {
			resizing.current = false;
			document.removeEventListener("mousemove", onMove);
			document.removeEventListener("mouseup", onUp);
		};

		document.addEventListener("mousemove", onMove);
		document.addEventListener("mouseup", onUp);
	};

	return { onResizeMouseDown };
};
