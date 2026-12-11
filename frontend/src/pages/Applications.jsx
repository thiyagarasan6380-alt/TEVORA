import { useEffect, useState } from "react";
import API_BASE_URL from "../api";

function Applications() {

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetch(`${API_BASE_URL}/applications`)
            .then(res => res.json())
            .then(data => setApplications(data));
    }, []);

    function acceptApplication(id) {

        const ownerId = localStorage.getItem("studentId");

        if (!ownerId) {
            alert("Please log in first");
            return;
        }

        fetch(`${API_BASE_URL}/applications/accept/${id}?ownerId=${ownerId}`, {
            method: "PUT"
        })
        .then(res => {
            if (!res.ok) {
                throw new Error("Could not accept this application. Only the project owner can accept applicants.");
            }
            return res.json();
        })
        .then(updated => {

            setApplications(prev =>
                prev.map(app =>
                    app.id === id ? updated : app
                )
            );

            alert("Applicant Accepted");
        })
        .catch(err => alert(err.message));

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
                        Applications
                    </h1>
                    <div className="w-20 h-2 bg-[#141010] mx-auto mt-4"></div>
                </div>

                {applications.length === 0 ? (
                    <p className="text-center text-[#141010]/60 bg-white p-6 rounded-xl border-2 border-dashed border-[#141010]">
                        No Applications Yet
                    </p>
                ) : (
                    applications.map(app => (

                        <div
                            key={app.id}
                            className="bg-white border-2 border-[#141010] p-5 rounded-xl mb-4 hover:shadow-[6px_6px_0_#EC0033] transition"
                        >

                            <div className="flex items-center justify-between">
                                <h3 className="font-bold text-lg text-[#141010]">
                                    Application #{app.id}
                                </h3>

                                <span
                                    className={`text-xs font-bold tracking-wider px-3 py-1 rounded-md ${
                                        app.status === "Pending"
                                            ? "bg-[#EC0033] text-white"
                                            : "border-2 border-[#141010] text-[#141010]"
                                    }`}
                                >
                                    {app.status}
                                </span>
                            </div>

                            <div className="mt-3 text-[#141010]/70">
                                <p>
                                    <span className="font-semibold text-[#141010]">Student ID:</span> {app.studentId}
                                </p>
                                <p className="mt-1">
                                    <span className="font-semibold text-[#141010]">Project ID:</span> {app.projectId}
                                </p>
                            </div>

                            {app.status === "Pending" && (
                                <button
                                    onClick={() => acceptApplication(app.id)}
                                    className="mt-4 bg-[#EC0033] text-white font-semibold px-5 py-2 rounded-lg border-2 border-[#EC0033] hover:bg-[#141010] hover:border-[#141010] transition"
                                >
                                    Accept
                                </button>
                            )}

                        </div>

                    ))
                )}

            </div>
        </div>
    );
}

export default Applications;