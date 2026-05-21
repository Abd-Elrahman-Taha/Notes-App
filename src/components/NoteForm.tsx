import type { NoteType } from "./types";
import { useState , useEffect } from "react";

type Props = {
    addNote : (note : NoteType) => void,
    edit : NoteType | null ,
    saveEdit : (note : NoteType) => void
}
export default function NotesList({addNote , edit , saveEdit} : Props) {

    const [title , setTitle] = useState("");
    const [content , setContent] = useState("");

    useEffect(
        ()=>{
            if(edit !==null){
            setTitle(edit.title)
            setContent(edit.content)
            }else{
                setTitle("")
                setContent("")
            }
        },[edit]
    );
    function handleSumbit(e : React.FormEvent) {
        e.preventDefault();
        if(edit !== null){
            saveEdit({id : edit.id , title , content})
        }else{
            addNote({id : Date.now() , title , content})
        }
        setTitle("")
        setContent("")
    }

    return (
        <div className="note-form-container">
            <h2 className="note-form-title">
                {edit !== null ? (
                    <>
                        <svg className="note-form-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                        Edit Note
                    </>
                ) : (
                    <>
                        <svg className="note-form-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 5v14" />
                            <path d="M5 12h14" />
                        </svg>
                        New Note
                    </>
                )}
            </h2>
            
            <form onSubmit={handleSumbit}>
                <div className="form-group">
                    <input 
                        type="text"
                        className="form-input"
                        placeholder="Title..."
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <textarea
                        className="form-textarea"
                        placeholder="Write something brilliant..."
                        value={content}
                        onChange={(e)=>setContent(e.target.value)}
                        required
                    />
                </div>
                
                <button type="submit" className="submit-btn">
                    {edit !== null ? (
                        <>
                            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                                <polyline points="17 21 17 13 7 13 7 21" />
                                <polyline points="7 3 7 8 15 8" />
                            </svg>
                            Save Changes
                        </>
                    ) : (
                        <>
                            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Create Note
                        </>
                    )}
                </button>
            </form>
        </div>
    )
}