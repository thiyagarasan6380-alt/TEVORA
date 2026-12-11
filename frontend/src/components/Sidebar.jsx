import { Link, useNavigate } from "react-router-dom";

function Sidebar({ mobileOpen, setMobileOpen, user, setUser }) {

    const navigate = useNavigate();

    const links = [
        { to: "/", label: "Home" },
        { to: "/projects", label: "Projects" },
        { to: "/MyApplication", label: "MyApplication" },
        { to: "/createproject", label: "Create Project" },
        { to: "/applications", label: "Applications" },
        { to: "/team", label: "Team Members" },
    ];

    function logout() {
        localStorage.removeItem("user");
        localStorage.removeItem("userId");
        localStorage.removeItem("studentId");
        setUser(null);
        setMobileOpen(false);
        navigate("/login");
    }

    return (
        <>
            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-[#141010]/50 z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                ></div>
            )}

            <div
                className={`
                    w-64 h-[100dvh] flex-shrink-0
                    bg-[#EC0033]
                    border-r-4 border-[#141010]
                    text-white p-5
                    flex flex-col
                    fixed md:static
                    top-0 left-0 z-50
                    transform transition-transform duration-300
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0
                `}
            >

                <div className="mb-10 text-center">

                    <h1 className="text-3xl font-extrabold tracking-tight">
                        TEVORA
                    </h1>
                    <div className="w-16 h-1.5 bg-[#141010] mx-auto mt-3"></div>

                    <p className="text-sm font-medium mt-3 text-white/90">
                        Find. Collaborate. Build.
                    </p>

                </div>

                <div className="flex flex-col gap-3 overflow-y-auto">

                    {links.map(link => (
                        <Link
                            key={link.to}
                            className="rounded-lg p-3 font-semibold border-2 border-transparent hover:bg-[#141010] hover:border-[#141010] transition"
                            to={link.to}
                            onClick={() => setMobileOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}

                </div>

                {/* Bottom section: user info or login */}
                <div className="mt-auto pt-5">

                    {user ? (
                        <div className="bg-[#FAF6EE] text-[#141010] border-2 border-[#141010] rounded-xl p-4">

                            <p className="text-xs font-bold tracking-widest uppercase text-[#141010]/60">
                                Logged in as
                            </p>

                            <p className="font-extrabold text-lg mt-1 break-words">
                                👤 {user}
                            </p>

                            <button
                                onClick={logout}
                                className="w-full mt-3 bg-[#141010] text-white font-semibold py-2 rounded-lg border-2 border-[#141010] hover:bg-[#EC0033] hover:border-[#EC0033] transition"
                            >
                                Logout
                            </button>

                        </div>
                    ) : (
                        <Link
                            className="block text-center rounded-lg p-3 font-semibold bg-[#FAF6EE] text-[#141010] border-2 border-[#141010] hover:bg-white transition"
                            to="/login"
                            onClick={() => setMobileOpen(false)}
                        >
                            Login
                        </Link>
                    )}

                </div>

            </div>
        </>
    );
}

export default Sidebar;