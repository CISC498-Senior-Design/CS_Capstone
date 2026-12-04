import Topbar from "./components/Topbar";
import { Sidebar } from "./components/SideBar";
import { Editor } from "./components/Editor";
import "./Frontpage.css"
import { useCallback, useEffect, useState } from "react";
import { api, type NoteSummary } from "../apihelper";
import { useUser } from "../user";
import { Brand } from "./components/Brand";
import { Sparkle } from "./components/Icons";

function FrontPage(){
    const [notes, setNotes] = useState<NoteSummary[]>([]);
    const {user} = useUser();
    const [selectedId, setSelectedId] = useState<string>(""); //the selected note

    const refreshNotes = useCallback(async () => {
        setNotes(await api.listNotes());
    }, []);

    useEffect(() => {
        if (user) refreshNotes();
        else setNotes([]);
    }, [user, refreshNotes]);


    return (
        <div className="frontpage">
            <Topbar showRecord></Topbar>
            {user ? <Sidebar notes={notes} 
                onCreated={refreshNotes} 
                selectedId={selectedId}
                onSelect={setSelectedId}                
            ></Sidebar>
            : <aside className="sidebar">
                <Brand />
                <p className="note-empty">Sign in to see your notes.</p>
            </aside>}
            {!user ? <div className="editor">
                <div className="empty-state">
                    <span className="panel-icon"><Sparkle size={22} /></span>
                    <h2>Sign in to start writing</h2>
                    <p>Use the button in the top right to sign in with Google.</p>
                </div>
            </div>
            : selectedId ? <Editor 
                noteId={selectedId} onSaved={refreshNotes} key={selectedId} 
            ></Editor>
            : <div className="editor">
                <div className="empty-state">
                    <span className="panel-icon"><Sparkle size={22} /></span>
                    <h2>Pick a note to start</h2>
                    <p>Choose one from your list, or create a new note.</p>
                </div>
            </div>}
        </div>
    )
}

export default FrontPage;