import type { NoteType } from "./types";

type props = {
    note : NoteType,
    deleteNote : (id:number )=>void,
    editNote : (note : NoteType) => void
}
export default function NotesItem({note , deleteNote , editNote} : props) {
    return (
        <div className="note-card">
            <div className="note-card-body">
                <h3 className="note-card-title">{note.title}</h3>
                <p className="note-card-content">{note.content}</p>
            </div>
            
            <div className="note-card-footer">
                <button 
                    onClick={() => editNote(note)} 
                    className="action-btn edit-btn"
                    title="Edit Note"
                    aria-label="Edit Note"
                >
                    <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                </button>
                
                <button 
                    onClick={() => deleteNote(note.id)} 
                    className="action-btn delete-btn"
                    title="Delete Note"
                    aria-label="Delete Note"
                >
                    <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                </button>
            </div>
        </div>
    )
}