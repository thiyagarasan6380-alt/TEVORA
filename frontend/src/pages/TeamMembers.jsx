import { useEffect, useState } from "react";
import API_BASE_URL from "../api";

function TeamMembers() {

    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(`${API_BASE_URL}/applications`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to load team members");
                return res.json();
            })
            .then(data => {
                const accepted = (Array.isArray(data) ? data : []).filter(
                    app => app.status?.toUpperCase() === "ACCEPTED"
                );
                setMembers(accepted);
            })
            .catch(err => {
                console.error(err);
                setError("Unable to load team members. Please try again.");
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
                        Team Members
                    </h1>
                    <div className="w-20 h-2 bg-[#141010] mx-auto mt-4"></div>
                </div>

                {loading ? (

                    <p className="text-center text-[#141010]/60 bg-white p-6 rounded-xl border-2 border-[#141010]">
                        Loading team members...
                    </p>

                ) : error ? (

                    <p className="text-center text-[#EC0033] font-semibold bg-white p-6 rounded-xl border-2 border-[#EC0033]">
                        {error}
                    </p>

                ) : members.length === 0 ? (

                    <p className="text-center text-[#141010]/60 bg-white p-6 rounded-xl border-2 border-dashed border-[#141010]">
                        No Team Members Yet
                    </p>

                ) : (

                    members.map(member => (

                        <div
                            key={member.id}
                            className="bg-white border-2 border-[#141010] p-5 rounded-xl mb-4 hover:shadow-[6px_6px_0_#EC0033] transition"
                        >

                            <div className="flex items-center justify-between gap-3">
                                <h3 className="font-bold text-lg text-[#141010]">
                                    Student ID: {member.studentId}
                                </h3>

                                <span className="text-xs font-bold tracking-wider px-3 py-1 rounded-md border-2 border-[#141010] text-[#141010]">
                                    {member.status}
                                </span>
                            </div>

                            <p className="mt-3 text-[#141010]/70">
                                <span className="font-semibold text-[#141010]">Project ID:</span> {member.projectId}
                            </p>

                        </div>

                    ))

                )}

            </div>
        </div>
    );
}

export default TeamMembers;