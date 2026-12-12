import { Routes, Route } from "react-router-dom";

import { useState } from "react";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Login from "./pages/Login";
import CreateProject from "./pages/CreateProject";
import Sidebar from "./components/Sidebar";
import ProjectDetails from "./pages/ProjectDetails";
import MyApplications from "./pages/MyApplication";
import Applications from "./pages/Applications";
import TeamMembers from "./pages/TeamMembers";


function App() {

    const [user, setUser] = useState(() => localStorage.getItem("user"));
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex h-[100dvh] overflow-hidden bg-[radial-gradient(#14101020_1px,transparent_1px)] [background-size:20px_20px]">

            <Sidebar
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
                user={user}
                setUser={setUser}
            />

            <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden fixed top-4 left-4 z-30 bg-[#EC0033] text-white border-2 border-[#141010] w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#141010] transition"
            >
                ☰
            </button>

            <div className="flex-1 min-w-0 overflow-y-auto p-4 pt-16 md:pt-4">

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/login" element={<Login setUser={setUser} />} />
                    <Route path="/CreateProject" element={<CreateProject />} />
                    <Route
                        path="/MyApplication"
                        element={<MyApplications />}
                    />
                    <Route path="/project/:id" element={<ProjectDetails />} />
                    <Route path="/applications" element={<Applications />} />
                    <Route path="/team" element={<TeamMembers />} />
                </Routes>

            </div>

        </div>
    );
}

export default App;