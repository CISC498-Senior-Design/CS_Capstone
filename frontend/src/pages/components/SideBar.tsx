import { useEffect, useMemo, useRef, useState } from "react";
import { api, type NoteSummary } from "../../apihelper";
import { Brand } from "./Brand";
import { Plus, Search, Trash } from "./Icons";

interface SidebarProps{
    notes : NoteSummary[];  
    onCreated: () => Promise<void>;
    selectedId: string | null;
    onSelect: (id: string) => void;  
}

const dotColors = ["#e8836b", "#4fa88a", "#7a62c8", "#d9a441"];

function dotColor(id: string) {
    let sum = 0;
    for (const ch of id) sum += ch.charCodeAt(0);
    return dotColors[sum % dotColors.length];
}

// "Today", "Yesterday", "Mon", or "Mar 4"
function friendlyDate(iso: string) {
    const date = new Date(iso);
    if (isNaN(date.getTime())) return "";
    const days = Math.floor((Date.now() - date.getTime()) / 86400000);
    if (days <= 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return date.toLocaleDateString(undefined, { weekday: "short" });
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function Sidebar({notes, onCreated, selectedId, onSelect}:SidebarProps){
    const [creating, setCreating] = useState(false);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [query, setQuery] = useState("");
    const searchRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                searchRef.current?.focus();
            }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    const visibleNotes = useMemo(
        () => notes.filter((n) => n.name.toLowerCase().includes(query.trim().toLowerCase())),
        [notes, query]
    );

    async function handleNewNote() {
        setCreating(true);
        try {
        const created = await api.createNote(); //creates a real Google Doc
        await onCreated(); //refresh the list
        onSelect(created.id); // makes the selected note created in editor 
        } catch {
        alert("Couldn't create the note. Please try again.");
        } finally {
        setCreating(false);
        }
        
    }

    async function handleDelete(note: NoteSummary) {
        const ok = window.confirm(`Delete "${note.name || "Untitled note"}"? It will move to your Google Drive trash.`);
        if (!ok) return;
        setDeletingId(note.id);
        try {
            await api.deleteNote(note.id);
            if (note.id === selectedId) onSelect(""); // nothing selected anymore
            await onCreated(); //refresh the list
        } catch {
            alert("Couldn't delete the note. Please try again.");
        } finally {
            setDeletingId(null);
        }
    }

    return <aside className="sidebar">
        <Brand />
        <button className="note-button" onClick={handleNewNote} disabled={creating}>
            <Plus size={18} />
            {creating ? "Creating…" : "New note"}
        </button>

        <label className="search-box">
            <Search />
            <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes"
            />
            <kbd>⌘K</kbd>
        </label>

        <p className="sidebar-label">Your library</p>
        <ul className="note-list">
            {visibleNotes.map((note) => (
                <li key={note.id} className="note-row">
                    <button
                    className={note.id === selectedId ? "note-item active" : "note-item"}
                    onClick={() => onSelect(note.id)}
                    >
                        <span className="note-item-title">{note.name || "Untitled note"}</span>
                        <span className="note-item-meta">
                            <span className="note-dot" style={{ background: dotColor(note.id) }} />
                            {friendlyDate(note.modifiedTime)}
                        </span>
                    </button>
                    <button
                        className="note-delete"
                        aria-label={`Delete ${note.name || "Untitled note"}`}
                        title="Delete note"
                        onClick={() => handleDelete(note)}
                        disabled={deletingId === note.id}
                    >
                        <Trash />
                    </button>
                </li>
            ))}
            {visibleNotes.length === 0 && (
                <li className="note-empty">
                    {notes.length === 0 ? "No notes yet. Create your first one!" : "No notes match your search."}
                </li>
            )}
        </ul>
    </aside>
}