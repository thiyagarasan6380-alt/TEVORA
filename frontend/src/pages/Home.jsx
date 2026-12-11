import API_BASE_URL from "../api";

import { Link } from "react-router-dom";
import {useEffect,useState} from "react";
function Home() {

  const [teamMembers, setTeamMembers] = useState([]);

  const [projects,setProjects]=useState([]);
  const [applications,setApplications]=useState([]);
  useEffect(() => {
    const fetchData = async () => {
        try {
            const [projectResponse, applicationResponse] = await Promise.all([
                fetch(`${API_BASE_URL}/projects`),
                fetch(`${API_BASE_URL}/applications`)
            ]);

            const projectData = await projectResponse.json();
            const applicationData = await applicationResponse.json();

            setProjects(projectData);
            setApplications(applicationData);

            // Fetch actual team members for every project
            const teamData = await Promise.all(
                projectData.map(async (project) => {
                    try {
                        const response = await fetch(
                            `${API_BASE_URL}/teams/project/${project.id}/members`
                        );

                        if (!response.ok) return [];

                        return await response.json();
                    } catch {
                        return [];
                    }
                })
            );

            setTeamMembers(teamData.flat());

        } catch (error) {
            console.error("Error fetching home data:", error);
        }
    };

    fetchData();
}, []);

const totalProject = projects.length;

const totalApplicant = applications.length;

const totalTeamMembers = teamMembers.length;

const openProjects = projects.filter(
    project => project.status?.toUpperCase() === "OPEN"
).length;


const currentStudentId = Number(localStorage.getItem("studentId"));

const myProjects = projects.filter(
    project => Number(project.ownerId) === currentStudentId
);
  return (
  <div className="flex justify-center min-h-screen bg-[#FAF6EE] px-4 py-10">
    <div className="text-center w-full max-w-5xl">

      {/* HERO */}
      <div className="flex justify-center gap-2 mb-6">
        <span className="bg-[#EC0033] text-white text-sm font-bold tracking-widest px-4 py-1.5 rounded-md">
          STUDENTS
        </span>
        <span className="border-2 border-[#141010] text-[#141010] text-sm font-bold tracking-widest px-4 py-1.5 rounded-md">
          2026
        </span>
      </div>

      <h1 className="text-5xl md:text-7xl font-extrabold text-[#141010] tracking-tight">
        TEVORA
      </h1>
      <div className="w-20 h-2 bg-[#141010] mx-auto mt-4"></div>

      <p className="text-xl md:text-2xl font-bold text-[#141010] mt-6">
        Find. Collaborate. Build.
      </p>

      <p className="text-[#141010]/70 mt-4 max-w-2xl mx-auto leading-relaxed">
        Connect with students, discover exciting projects,
        build strong teams, and turn ideas into reality.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <Link
          to="/projects"
          className="bg-[#EC0033] text-white font-semibold px-6 py-3 rounded-lg border-2 border-[#EC0033] hover:bg-[#141010] hover:border-[#141010] transition"
        >
          Browse Projects
        </Link>

        <Link
          to="/CreateProject"
          className="border-2 border-[#141010] text-[#141010] font-semibold px-6 py-3 rounded-lg hover:bg-[#141010] hover:text-white transition"
        >
          Create Project
        </Link>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16">
        {[
          { value: `${totalApplicant}+`, label: "Applicants" },
          { value: totalProject, label: "Projects" },
          { value: totalTeamMembers, label: "Team Members" },
          { value: openProjects, label: "Open Project" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl border-2 border-[#141010] hover:-translate-y-1 hover:shadow-[6px_6px_0_#EC0033] transition"
          >
            <h2 className="text-3xl font-extrabold text-[#EC0033]">
              {item.value}
            </h2>
            <p className="text-[#141010]/70 font-medium mt-2">{item.label}</p>
          </div>
        ))}
      </div>

      {/* WHY USE */}
      <div className="mt-20">
        <h2 className="text-2xl md:text-4xl font-extrabold text-[#141010]">
          Why Use Student Project Hub?
        </h2>
        <div className="w-16 h-1.5 bg-[#EC0033] mx-auto mt-3"></div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { title: "🔍 Find Projects", text: "Discover projects that match your skills and interests." },
            { title: "🤝 Build Teams", text: "Connect with students and form strong project teams." },
            { title: "🏆 Gain Experience", text: "Work on real projects and improve your portfolio." },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl border-2 border-[#141010] text-left hover:-translate-y-1 hover:shadow-[6px_6px_0_#141010] transition"
            >
              <h3 className="text-xl font-bold text-[#141010]">{card.title}</h3>
              <p className="text-[#141010]/70 mt-2 leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* MY PROJECTS */}
      <div className="mt-20">
        <h2 className="text-2xl md:text-4xl font-extrabold text-[#141010]">
          My Projects
        </h2>
        <div className="w-16 h-1.5 bg-[#EC0033] mx-auto mt-3"></div>

        <div className="mt-8 max-w-3xl mx-auto text-left">
          {myProjects.length === 0 ? (
            <p className="text-center text-[#141010]/60 bg-white p-6 rounded-xl border-2 border-dashed border-[#141010]">
              No Projects Created Yet
            </p>
          ) : (
            myProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white p-5 rounded-xl border-2 border-[#141010] hover:shadow-[6px_6px_0_#EC0033] transition mb-4"
              >
                <h3 className="font-bold text-lg text-[#141010]">
                  🚀 {project.projectName}
                </h3>

                <span className="inline-block mt-2 bg-[#EC0033] text-white text-xs font-bold tracking-wider px-3 py-1 rounded-md">
                  {project.status}
                </span>

                <p className="text-sm text-[#141010]/60 mt-2">
                  Created: {project.createdAt}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-20 bg-[#EC0033] rounded-2xl px-6 py-12">
        <h2 className="text-2xl md:text-4xl font-extrabold text-white">
          Ready to Build Something Amazing?
        </h2>

        <p className="text-white/90 mt-3 max-w-xl mx-auto">
          Join projects, find teammates, and bring ideas to life.
        </p>

        <Link
          to="/CreateProject"
          className="inline-block mt-6 bg-[#141010] text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-[#141010] transition"
        >
          Get Started
        </Link>
      </div>

    </div>
  </div>
)}
export default Home;