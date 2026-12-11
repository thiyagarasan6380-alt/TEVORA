import { useEffect, useState } from "react";

function MyApplications() {

    const [applications, setApplications] = useState([]);

    useEffect(() => {

        const studentId = 1; // temporary

        fetch(`http://localhost:8080/applications/student/${studentId}`)
            .then(response => response.json())
            .then(data => setApplications(data))
            .catch(error => console.log(error));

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
                        My Applications
                    </h1>
                    <div className="w-20 h-2 bg-[#141010] mx-auto mt-4"></div>
                </div>

                {applications.length === 0 ? (

                    <p className="text-center text-[#141010]/60 bg-white p-6 rounded-xl border-2 border-dashed border-[#141010]">
                        No Applications Found
                    </p>

                ) : (

                    applications.map((app) => (

                        <div
                            key={app.id}
                            className="bg-white border-2 border-[#141010] p-5 rounded-xl mb-4 hover:shadow-[6px_6px_0_#EC0033] transition"
                        >

                            <div className="flex items-center justify-between">
                                <h2 className="font-bold text-lg text-[#141010]">
                                    Project ID: {app.projectId}
                                </h2>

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

                        </div>

                    ))

                )}

            </div>
        </div>
    );
}

export default MyApplications;