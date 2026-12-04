import { Link } from "react-router";
import Topbar from "./components/Topbar";
import { Cards, Headphones, Plus, Sparkle } from "./components/Icons";
import { useUser } from "../user";
import "./Frontpage.css";

const features = [
    { icon: <Plus size={20} />, title: "Write freely", text: "A clean, distraction-free page for your notes." },
    { icon: <Headphones size={20} />, title: "Record audio", text: "Capture your thoughts by voice or upload a recording." },
    { icon: <Cards size={20} />, title: "Saved to Google Docs", text: "Every note lives in your own Google Drive." },
];

function Home(){
    const { user } = useUser();

    return <div className="home-page">
        <Topbar />
        <main className="hero">
            <span className="hero-mark"><Sparkle size={28} /></span>
            <p className="eyebrow">
                {user ? `Welcome back, ${user.name.split(" ")[0]}` : "Welcome to Kiroku"}
            </p>
            <h1>Write it down. <em>Remember it.</em></h1>
            <p className="hero-sub">
                Kiroku is a simple place to take notes, record your thoughts, and keep everything in Google Docs.
            </p>
            {user
                ? <Link className="hero-btn" to="/notes">Open your notes</Link>
                : <a className="hero-btn" href="/auth/google">Sign in with Google</a>}

            <div className="feature-row">
                {features.map((f) => (
                    <div className="feature-card" key={f.title}>
                        <span className="panel-icon">{f.icon}</span>
                        <h3>{f.title}</h3>
                        <p>{f.text}</p>
                    </div>
                ))}
            </div>
        </main>
    </div>
}

export default Home;