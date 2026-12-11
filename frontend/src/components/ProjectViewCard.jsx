import { Link } from "react-router-dom";

function ProjectViewCard({ project }) {

    const skills =
        typeof project.skillName === "string"
            ? project.skillName.split(",").map(skill => skill.trim()).filter(Boolean)
            : project.skillName || [];

    return (
        <Link to={`/project/${project.id}`} className="block">
            <div className="bg-white border-2 border-[#141010] rounded-xl p-5 hover:-translate-y-1 hover:shadow-[6px_6px_0_#EC0033] transition">

                <div className="flex justify-between items-center gap-3">

                    <h2 className="text-xl font-extrabold text-[#141010]">
                        🚀 {project.projectName}
                    </h2>

                    <span
                        className={
                            project.status === "Open"
                                ? "border-2 border-[#141010] text-[#141010] px-3 py-1 rounded-md text-xs font-bold tracking-wider whitespace-nowrap"
                                : "bg-[#EC0033] text-white border-2 border-[#EC0033] px-3 py-1 rounded-md text-xs font-bold tracking-wider whitespace-nowrap"
                        }
                    >
                        {project.status}
                    </span>

                </div>

                <div className="w-12 h-1.5 bg-[#EC0033] mt-2"></div>

                <p className="text-[#141010]/70 mt-3 leading-relaxed">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">

                    {skills.map((skill, i) => (
                        <span
                            key={i}
                            className="bg-[#FAF6EE] border-2 border-[#141010] text-[#141010] px-3 py-1 rounded-md text-sm font-medium"
                        >
                            {skill}
                        </span>
                    ))}

                </div>

                <p className="mt-4 text-[#141010] font-bold">
                    👥 <span className="text-[#EC0033]">{project.teamMembers?.length || 0}</span> Team Members
                </p>

            </div>
        </Link>
    );
}

export default ProjectViewCard;