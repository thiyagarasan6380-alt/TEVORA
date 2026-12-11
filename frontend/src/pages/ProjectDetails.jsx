import { useParams, Link } from "react-router-dom";

function ProjectDetails() {

    const { id } = useParams();

    const projects =
        JSON.parse(localStorage.getItem("projects")) || [];

    const project = projects.find(
        (p) => p.id === Number(id)
    );

    if (!project) {
        return (
            <div className="min-h-screen bg-[#FAF6EE] flex justify-center items-center px-4 py-10">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-[#141010] tracking-tight">
                        Project Not Found
                    </h1>
                    <div className="w-20 h-2 bg-[#141010] mx-auto mt-4"></div>

                    <Link
                        to="/projects"
                        className="inline-block mt-8 bg-[#EC0033] text-white font-semibold px-6 py-3 rounded-lg border-2 border-[#EC0033] hover:bg-[#141010] hover:border-[#141010] transition"
                    >
                        Back to Projects
                    </Link>
                </div>
            </div>
        );
    }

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
                        Project Details
                    </h1>
                    <div className="w-20 h-2 bg-[#141010] mx-auto mt-4"></div>
                </div>

                <div className="bg-white border-2 border-[#141010] shadow-[8px_8px_0_#EC0033] rounded-2xl p-6 md:p-8">

                    <h2 className="text-2xl md:text-3xl font-extrabold text-[#141010]">
                        🚀 {project.projectName}
                    </h2>

                    <div className="w-16 h-1.5 bg-[#EC0033] mt-3"></div>

                    <p className="mt-6 text-[#141010]/70 leading-relaxed">
                        {project.description}
                    </p>

                </div>

                <div className="text-center mt-8">
                    <Link
                        to="/projects"
                        className="inline-block border-2 border-[#141010] text-[#141010] font-semibold px-6 py-3 rounded-lg hover:bg-[#141010] hover:text-white transition"
                    >
                        Back to Projects
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default ProjectDetails;