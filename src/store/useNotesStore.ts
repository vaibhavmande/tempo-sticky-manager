import { create } from "zustand";
import { Note, Position, Size } from "@/utils/types";

interface NotesState {
	notes: Note[];
	nextZIndex: number;
	addNote: (noteData: Omit<Note, "id">) => void;
	updateNote: (noteId: string, updates: Partial<Note>) => void;
	bringToFront: (noteId: string) => void;
	updatePosition: (noteId: string, position: Position) => void;
	updateSize: (noteId: string, size: Size) => void;
}

const generateId = () => `note-${Date.now()}`;

export const useNotesStore = create<NotesState>((set, get) => ({
	notes: [],
	nextZIndex: 1,

	addNote: noteData => {
		const { nextZIndex } = get();
		const newNote: Note = {
			...noteData,
			id: generateId(),

			zIndex: nextZIndex,
		};
		set(state => ({
			notes: [...state.notes, newNote],
			nextZIndex: state.nextZIndex + 1,
		}));
	},

	updateNote: (noteId, updates) => {
		set(state => ({
			notes: state.notes.map(note =>
				note.id === noteId ? { ...note, ...updates } : note
			),
		}));
	},

	bringToFront: noteId => {
		const { nextZIndex } = get();
		set(state => ({
			notes: state.notes.map(note =>
				note.id === noteId ? { ...note, zIndex: nextZIndex } : note
			),
			nextZIndex: state.nextZIndex + 1,
		}));
	},

	updatePosition: (noteId, position) => {
		set(state => ({
			notes: state.notes.map(note =>
				note.id === noteId ? { ...note, position } : note
			),
		}));
	},

	updateSize: (noteId, size) => {
		set(state => ({
			notes: state.notes.map(note =>
				note.id === noteId ? { ...note, size } : note
			),
		}));
	},
}));
