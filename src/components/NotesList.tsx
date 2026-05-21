import type { NoteType } from "./types";
import NoteItem from "./NoteItems";

type Props = {
    notes :NoteType[],
    deleteNote : (id :number) => void,
    editNote : (note : NoteType) => void

}
export default function NotesList({notes , deleteNote , editNote} : Props) {
    if (notes.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-graphic-container">
                    <div className="empty-orb"></div>
                    <div className="empty-icon-wrapper">
                        <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z" />
                            <path d="M6 8h5" />
                            <path d="M6 12h3" />
                        </svg>
                    </div>
                </div>
                <h3>Your Aether space is clear</h3>
                <p>Anchor your thoughts in the cosmos. Compose your first floating note on the left to begin.</p>
            </div>
        )
    }

    return (
        <div className="notes-container">
            <div className="notes-grid">
                {notes.map((note)=>(
                    <NoteItem key={note.id} note={note} deleteNote={deleteNote} editNote={editNote}/>
                ))}
            </div>
        </div>
    )
}