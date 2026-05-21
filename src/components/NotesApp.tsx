import type { NoteType } from "./types";
import { useState, useEffect } from "react";
import "../App.css";
import NotesList from "./NotesList";
import NoteForm from "./NoteForm";

export default function Notes () {
    const [notes, setNotes] = useState<NoteType[]>(() => {
        const savedNotes = localStorage.getItem("notes");
        return savedNotes ? JSON.parse(savedNotes) : [];
    });
    const [edit, setEdit] = useState<NoteType | null>(null);
    const [theme, setTheme] = useState<"light" | "dark">(() => {
        const savedTheme = localStorage.getItem("theme");
        return (savedTheme as "light" | "dark") || "dark";
    });
    
    // Save notes to localStorage
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    // Apply and persist theme
    useEffect(() => {
        localStorage.setItem("theme", theme);
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);
    
    // ADD
    function addNote(note: NoteType){
        const newNote: NoteType = {
            id: Date.now(),
            title: note.title,
            content: note.content
        };
        setNotes([...notes, newNote]);
    }

    // Delete
    function deleteNote(id: number){
        setNotes(notes.filter((n) => n.id !== id));
    }

    // Edit
    function editNote(note: NoteType){
        setEdit(note);
    }

    // SAVEDIT
    function saveEdit(note: NoteType){
        setNotes(notes.map((n) => n.id === note.id ? note : n));
        setEdit(null);
    }
    
    return (
        <div className="app-container">
            {/* Ambient Background Glows */}
            <div className="ambient-glow glow-1"></div>
            <div className="ambient-glow glow-2"></div>
            
            <div className="glass-canvas">
                <header className="app-header">
                    <div className="brand">
                        <div className="logo-wrapper">
                            <svg className="brand-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                                <polyline points="2 17 12 22 22 17" />
                                <polyline points="2 12 12 17 22 12" />
                            </svg>
                        </div>
                        <div className="brand-text">
                            <h1>Notes</h1>
                            <p className="brand-tagline">Your comfortable note-taking companion</p>
                        </div>
                    </div>
                    
                    <button 
                        className="theme-toggle" 
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        aria-label="Toggle Theme"
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} Mode`}
                    >
                        {theme === "dark" ? (
                            <svg className="toggle-icon sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 2v2" />
                                <path d="M12 20v2" />
                                <path d="M4.93 4.93l1.41 1.41" />
                                <path d="M17.66 17.66l1.41 1.41" />
                                <path d="M2 12h2" />
                                <path d="M20 12h2" />
                                <path d="M6.34 17.66l-1.41 1.41" />
                                <path d="M19.07 4.93l-1.41 1.41" />
                            </svg>
                        ) : (
                            <svg className="toggle-icon moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                            </svg>
                        )}
                    </button>
                </header>
                
                <main className="app-main-content">
                    <NoteForm addNote={addNote} edit={edit} saveEdit={saveEdit} />
                    <NotesList notes={notes} deleteNote={deleteNote} editNote={editNote} />
                </main>
            </div>
        </div>
    );
}