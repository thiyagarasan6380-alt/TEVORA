// components/Sidebar.jsx
import { NavLink, Link, useNavigate } from "react-router-dom";

import homeIcon from "../assets/icons/home.png";
import projectsIcon from "../assets/icons/projects.png";
import myApplicationsIcon from "../assets/icons/my-applications.png";
import createProjectIcon from "../assets/icons/create-project.png";
import applicationsIcon from "../assets/icons/applications.png";
import teamIcon from "../assets/icons/team.png";

function NavIcon({ src }) {
    return (
        <span
            aria-hidden="true"
            className="block w-5 h-5 bg-current group-hover:scale-125 transition-transform duration-200"
            style={{
                WebkitMaskImage: `url(${src})`,
                maskImage: `url(${src})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
            }}
        />
    );
}

function Sidebar({ mobileOpen, setMobileOpen, user, setUser }) {

    const navigate = useNavigate();

    const links = [
        { to: "/", label: "Home", icon: homeIcon, end: true },
        { to: "/projects", label: "Projects", icon: projectsIcon },
        { to: "/MyApplication", label: "My Applications", icon: myApplicationsIcon },
        { to: "/createproject", label: "Create Project", icon: createProjectIcon },
        { to: "/applications", label: "Applications", icon: applicationsIcon },
        { to: "/team", label: "Team Members", icon: teamIcon },
    ];

    function logout() {
        localStorage.removeItem("user");
        localStorage.removeItem("userId");
        localStorage.removeItem("studentId");
        setUser(null);
        setMobileOpen(false);
        navigate("/login");
    }

    const navClass = ({ isActive }) =>
        `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold border-2 transition-all duration-200 ${
            isActive
                ? "bg-[#FAF6EE] text-[#141010] border-[#141010] shadow-[3px_3px_0_#141010]"
                : "text-white/90 border-transparent hover:bg-white/15 hover:text-white hover:translate-x-1"
        }`;

    return (
        <>
            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-[#141010]/50 z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                ></div>
            )}

            <aside
                className={`
                    w-64 h-[100dvh] flex-shrink-0
                    bg-[#EC0033]
                    border-r-4 border-[#141010]
                    text-white p-4
                    flex flex-col
                    fixed md:static
                    top-0 left-0 z-50
                    transform transition-transform duration-300
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0
                `}
            >

                {/* Close button (mobile only) */}
                <button
                    onClick={() => setMobileOpen(false)}
                    className="md:hidden absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-md text-white/80 hover:bg-[#141010] hover:text-white transition"
                    aria-label="Close menu"
                >
                    ✕
                </button>

                {/* Brand */}
                <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="block text-center mb-6 mt-2"
                >
                    <h1 className="text-3xl font-extrabold tracking-tight hover:scale-105 transition-transform">
                        TEVORA
                    </h1>
                    <div className="w-12 h-1.5 bg-[#141010] mx-auto mt-2 rounded-full"></div>
                    <p className="text-xs font-medium mt-2 text-white/80 tracking-wide">
                        Find. Collaborate. Build.
                    </p>
                </Link>

                {/* Navigation */}
                <nav
                    className="
                        flex-1 min-h-0 flex flex-col gap-1.5 overflow-y-auto pr-1
                        [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.35)_transparent]
                        [&::-webkit-scrollbar]:w-1.5
                        [&::-webkit-scrollbar-track]:bg-transparent
                        [&::-webkit-scrollbar-thumb]:bg-white/30
                        [&::-webkit-scrollbar-thumb]:rounded-full
                        hover:[&::-webkit-scrollbar-thumb]:bg-white/60
                    "
                >
                    {links.map(link => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={navClass}
                            onClick={() => setMobileOpen(false)}
                        >
                            <NavIcon src={link.icon} />
                            <span>{link.label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* User / Login */}
                <div className="pt-4 mt-2 border-t-2 border-white/30">

                    {user ? (
                        <div className="flex flex-col gap-3">

                            <div className="flex items-center gap-3 px-1">
                                <div className="w-10 h-10 flex-shrink-0 rounded-full bg-[#FAF6EE] text-[#EC0033] border-2 border-[#141010] flex items-center justify-center font-extrabold text-lg uppercase">
                                    {user.charAt(0)}
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[10px] font-bold tracking-widest uppercase text-white/70">
                                        Logged in
                                    </p>
                                    <p className="font-bold truncate">
                                        {user}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={logout}
                                className="w-full py-2 rounded-lg text-sm font-semibold border-2 border-white/60 text-white hover:bg-[#141010] hover:border-[#141010] active:scale-95 transition"
                            >
                                Logout
                            </button>

                        </div>
                    ) : (
                        <Link
                            to="/login"
                            onClick={() => setMobileOpen(false)}
                            className="block text-center rounded-lg py-2.5 font-bold bg-[#FAF6EE] text-[#141010] border-2 border-[#141010] shadow-[3px_3px_0_#141010] hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#141010] active:translate-y-0 active:shadow-[2px_2px_0_#141010] transition-all"
                        >
                            Login
                        </Link>
                    )}

                </div>

            </aside>
        </>
    );
}

export default Sidebar;