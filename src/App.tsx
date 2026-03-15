import StickyNote from "@/components/StickyNote/StickyNote";
import Toolbar from "@/components/Toolbar/Toolbar";
import ScreenResolutionCheck from "@/components/ScreenResolutionCheck/ScreenResolutionCheck";
import { useNotesStore } from "@/store/useNotesStore";

const App = () => {
	const notes = useNotesStore(state => state.notes);
	const addNote = useNotesStore(state => state.addNote);

	return (
		<ScreenResolutionCheck>
			<div className="app">
				<Toolbar onCreateNote={addNote} />
				<div className="notes-container">
					{notes.map(note => (
						<StickyNote key={note.id} note={note} />
					))}
				</div>
			</div>
		</ScreenResolutionCheck>
	);
};

export default App;
