import { useState } from "react";
import { NavLink } from "react-router";
import { AudioModal } from "./ModalAudioDragIn";
import AuthButton from "./AuthButton";
import { Headphones } from "./Icons";
import "./Components.css";

function Topbar({ showRecord = false }: { showRecord?: boolean }){
    const [audioOpen, setAudioOpen] = useState(false);
    return (
    <div className="topbar">
         <nav className="topnav">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/notes">Notes</NavLink>
            <NavLink to="/about">About</NavLink>
        </nav>
        <div className="topbar-actions">
            {showRecord && (
                <button className="record-btn" onClick={() => {setAudioOpen(true)}}>
                    <Headphones /> Record
                </button>
            )}
            <AuthButton></AuthButton>
   </div>
        <AudioModal
            open={audioOpen}
            onClose={() => setAudioOpen(false)}
            onStartRecording={() => {
            setAudioOpen(false);
            }}
        />
    </div>)
}

export default Topbar;