import Topbar from "./components/Topbar";
import { Brand } from "./components/Brand";
import "./Frontpage.css";

function About(){
    return <div className="about-page">
        <Topbar></Topbar>
        <div className="about-card">
            <Brand />
            <h1>About Kiroku</h1>
            <p>Kiroku is a simple note-taking app designed to help you capture and organize your thoughts.</p>
        </div>
    </div>
}

export default About;