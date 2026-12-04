import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Home from "./pages/Home.tsx";
import FrontPage from "./pages/Frontpage.tsx"
import About from "./pages/About.tsx";
import UserProvider from "./user.tsx";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: { message: string }) => setMessage(data.message))
      .catch(() => setMessage("Couldn't reach the server"));
  }, []);

  return <UserProvider>
    <div className="api-status">{message}</div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<FrontPage />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </UserProvider>;
}

export default App;