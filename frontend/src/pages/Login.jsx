import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";


function Login({ setUser }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    function login() {

        fetch(`${API_BASE_URL}/users/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        })
        .then(response => response.json())
        .then(data => {

            if (data && data.username) {

                localStorage.setItem("user", data.username);
                localStorage.setItem("userId", data.userId);
                localStorage.setItem("studentId", data.studentId);

                setUser(data.username);

                alert("Login Successful");

                navigate("/createproject");

            } else {

                alert("Invalid Username or Password");

            }

        })        
        .catch(() => {
            alert("Unable to reach the server. Please try again.");
        });

    }

    return (
        <div className="min-h-screen bg-[#FAF6EE] flex justify-center items-center px-4 py-10">

            <div className="w-full max-w-md">

                <div className="text-center mb-8">
                    <div className="flex justify-center gap-2 mb-6">
                        <span className="bg-[#EC0033] text-white text-sm font-bold tracking-widest px-4 py-1.5 rounded-md">
                            TEVORA
                        </span>
                        <span className="border-2 border-[#141010] text-[#141010] text-sm font-bold tracking-widest px-4 py-1.5 rounded-md">
                            2026
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-[#141010] tracking-tight">
                        Login
                    </h1>
                    <div className="w-20 h-2 bg-[#141010] mx-auto mt-4"></div>
                </div>

                <div className="bg-white border-2 border-[#141010] shadow-[8px_8px_0_#EC0033] p-8 md:p-10 rounded-2xl flex flex-col gap-5">

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full border-2 border-[#141010] bg-[#FAF6EE] text-[#141010] placeholder-[#141010]/50 p-3 rounded-lg focus:outline-none focus:border-[#EC0033] focus:ring-2 focus:ring-[#EC0033]/30 transition"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border-2 border-[#141010] bg-[#FAF6EE] text-[#141010] placeholder-[#141010]/50 p-3 rounded-lg focus:outline-none focus:border-[#EC0033] focus:ring-2 focus:ring-[#EC0033]/30 transition"
                    />

                    <button
                        onClick={login}
                        className="w-full bg-[#EC0033] text-white py-3 rounded-lg font-bold tracking-wide border-2 border-[#EC0033] hover:bg-[#141010] hover:border-[#141010] transition mt-2"
                    >
                        Login
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Login;