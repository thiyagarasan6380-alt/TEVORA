import { useState, useEffect } from "react";
import ProjectViewCard from "../components/ProjectViewCard";
import API_BASE_URL from "../api";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(`${API_BASE_URL}/projects`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to load projects");
                return res.json();
            })
            .then(data => setProjects(Array.isArray(data) ? data : []))
            .catch(err => {
                console.error(err);
                setError("Unable to load projects. Please try again.");
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen bg-[#FAF6EE] px-4 py-10">
            <div className="max-w-3xl mx-auto">

                <div className="text-center mb-10">
                    <div className="flex justify-center gap-2 mb-6">
                        <span className="bg-[#EC0033] text-white text-sm font-bold tracking-widest px-4 py-1.5 rounded-md">
                            TEVORA
                        </span>
                        <span className="border-2 border-[#141010] text-[#141010] text-sm font-bold tracking-widest px-4 py-1.5 rounded-md">
                            2026
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-[#141010] tracking-tight">
                        All Projects
                    </h1>
                    <div className="w-20 h-2 bg-[#141010] mx-auto mt-4"></div>
                </div>

                {loading ? (

                    <p className="text-center text-[#141010]/60 bg-white p-6 rounded-xl border-2 border-[#141010]">
                        Loading projects...
                    </p>

                ) : error ? (

                    <p className="text-center text-[#EC0033] font-semibold bg-white p-6 rounded-xl border-2 border-[#EC0033]">
                        {error}
                    </p>

                ) : projects.length === 0 ? (

                    <p className="text-center text-[#141010]/60 bg-white p-6 rounded-xl border-2 border-dashed border-[#141010]">
                        No Projects Found
                    </p>

                ) : (

                    <div className="flex flex-col gap-6">
                        {projects.map((project, index) => (
                            <ProjectViewCard
                                key={project.id ?? index}
                                project={project}
                            />
                        ))}
                    </div>

                )}

            </div>
        </div>
    );
}

export default Projects;