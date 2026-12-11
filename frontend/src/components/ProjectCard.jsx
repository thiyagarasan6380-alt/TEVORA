import { useState, useEffect } from "react";
import API_BASE_URL from "../api";

function ProjectCard({
    project,
    index,
    Delete,
    Update,
    changeStatus,
    applyProject,
    acceptApplicant,
    applications
}) {
    const currentStudentId = Number(localStorage.getItem("studentId"));
    const isOwner = currentStudentId === Number(project.ownerId);

    const [userNames, setUserNames] = useState({});
    const [teamMembers, setTeamMembers] = useState([]);

    // Fetch applicant names
    useEffect(() => {
        const studentIds = [
            ...new Set(
                applications.map(app => Number(app.studentId))
            )
        ];

        Promise.all(
            studentIds.map(async id => {
                try {
                    const response = await fetch(
                        `${API_BASE_URL}/users/id/${id}`
                    );

                    if (!response.ok) {
                        return { id, username: `Student ${id}` };
                    }

                    const user = await response.json();

                    return {
                        id,
                        username: user.username || user.name || `Student ${id}`
                    };
                } catch (error) {
                    console.error("Unable to fetch student:", error);
                    return { id, username: `Student ${id}` };
                }
            })
        ).then(users => {
            const names = {};

            users.forEach(user => {
                names[user.id] = user.username;
            });

            setUserNames(names);
        });
    }, [applications]);

    useEffect(() => {
        const fetchTeamMembers = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/teams/project/${project.id}/members`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch team members");
                }

                const data = await response.json();
                setTeamMembers(data);
            } catch (error) {
                console.error("Error fetching team members:", error);
                setTeamMembers([]);
            }
        };

        fetchTeamMembers();
    }, [project.id]);

    const skills =
        typeof project.skillName === "string"
            ? project.skillName.split(",")
            : project.skillName || [];

    // Match applications with this project
    const projectApplications = applications.filter(
        app => Number(app.projectId) === Number(project.id)
    );

    // Handle uppercase and lowercase status values
    const pendingApplications = projectApplications.filter(
        app => app.status?.toUpperCase() === "PENDING"
    );

    return (
        <div className="bg-white border-2 border-[#141010] rounded-2xl hover:shadow-[8px_8px_0_#EC0033] transition p-6 md:p-8 max-w-3xl w-full mx-auto">

            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">

                <div className="flex-1">
                    <h2 className="text-2xl font-extrabold text-[#141010]">
                        🚀 {project.projectName}
                    </h2>
                    <div className="w-12 h-1.5 bg-[#EC0033] mt-2"></div>

                    <p className="text-sm text-[#141010]/60 mt-3">
                        Created by: 👤 {project.ownerName}
                    </p>

                    <p className="text-sm text-[#141010]/60 mt-1">
                        {project.createdAt}
                    </p>

                    <p className="text-[#141010]/70 mt-3 max-w-lg leading-relaxed">
                        {project.description}
                    </p>
                </div>

                <span
                    className={
                        project.status?.toUpperCase() === "OPEN"
                            ? "border-2 border-[#141010] text-[#141010] px-3 py-1 rounded-md text-xs font-bold tracking-wider whitespace-nowrap"
                            : "bg-[#EC0033] text-white border-2 border-[#EC0033] px-3 py-1 rounded-md text-xs font-bold tracking-wider whitespace-nowrap"
                    }
                >
                    {project.status}
                </span>

            </div>

            <div className="mt-6">

                <p className="text-[#141010] text-sm font-bold tracking-widest uppercase mb-3">
                    Required Skills
                </p>

                <div className="flex flex-wrap gap-2">

                    {skills.length === 0 ? (
                        <p className="text-[#141010]/50 text-sm">
                            No Skills Added
                        </p>
                    ) : (
                        skills.map((skill, i) => (
                            <span
                                key={i}
                                className="bg-[#FAF6EE] border-2 border-[#141010] text-[#141010] px-3 py-1 rounded-md text-sm font-medium"
                            >
                                {skill}
                            </span>
                        ))
                    )}

                </div>

            </div>

            <div className="mt-6 border-t-2 border-[#141010] pt-5 flex flex-wrap gap-x-8 gap-y-2">

                <p className="text-[#141010] font-bold">
                    👥 <span className="text-[#EC0033]">{pendingApplications.length}</span> Applicants
                </p>

                <p className="text-[#141010] font-bold">
                    👨‍💻 <span className="text-[#EC0033]">{teamMembers.length}</span> Team Members
                </p>

            </div>

            <div className="mt-6">

                <h3 className="text-[#141010] text-sm font-bold tracking-widest uppercase mb-3">
                    Applicants
                </h3>

                {pendingApplications.length === 0 ? (
                    <p className="text-[#141010]/50 text-sm">
                        No applicants yet
                    </p>
                ) : (
                    pendingApplications.map(application => (
                        <div
                            key={application.id}
                            className="flex justify-between items-center gap-3 bg-[#FAF6EE] border-2 border-[#141010] rounded-lg p-3 mb-2"
                        >
                            <span className="text-[#141010] font-medium">
                                👤 {userNames[application.studentId] || `Student ${application.studentId}`}
                            </span>

                            {isOwner && (
                                <button
                                    onClick={() => acceptApplicant(application.id)}
                                    className="bg-[#EC0033] text-white px-4 py-1.5 rounded-lg text-sm font-semibold border-2 border-[#EC0033] hover:bg-[#141010] hover:border-[#141010] transition"
                                >
                                    Accept
                                </button>
                            )}
                        </div>
                    ))
                )}

            </div>

            <div className="mt-6">

                <p className="text-[#141010] text-sm font-bold tracking-widest uppercase mb-3">
                    Team Members
                </p>

                {teamMembers.length === 0 ? (
                    <p className="text-[#141010]/50 text-sm">
                        No team members yet
                    </p>
                ) : (
                    teamMembers.map(member => (
                        <p key={member.id} className="text-[#141010] font-medium mb-1">
                            👨‍💻 {member.studentName}
                        </p>
                    ))
                )}

            </div>

            <div className={!isOwner ? "mt-8" : ""}>

                {!isOwner && (
                    <button
                        onClick={() => applyProject(project.id)}
                        className="w-full bg-[#EC0033] text-white py-3 rounded-lg font-bold tracking-wide border-2 border-[#EC0033] hover:bg-[#141010] hover:border-[#141010] transition"
                    >
                        Apply
                    </button>
                )}

            </div>

            <div className={isOwner ? "flex gap-3 mt-8" : ""}>

                {isOwner && (
                    <>
                        <button
                            onClick={() => Update(index)}
                            className="flex-1 border-2 border-[#141010] text-[#141010] py-2.5 rounded-lg font-semibold hover:bg-[#141010] hover:text-white transition"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => changeStatus(index)}
                            className="flex-1 border-2 border-[#141010] text-[#141010] py-2.5 rounded-lg font-semibold hover:bg-[#141010] hover:text-white transition"
                        >
                            Status
                        </button>

                        <button
                            onClick={() => Delete(index)}
                            className="flex-1 bg-[#EC0033] text-white py-2.5 rounded-lg font-semibold border-2 border-[#EC0033] hover:bg-[#141010] hover:border-[#141010] transition"
                        >
                            Delete
                        </button>
                    </>
                )}

            </div>

        </div>
    );
}

export default ProjectCard;