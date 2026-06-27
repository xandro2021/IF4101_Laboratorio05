// src/pages/Login.jsx
import { useState } from "react";
import { login as loginApi } from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    async function login(e) {

        e.preventDefault();

        try {

            const data = await loginApi(username, password);

            localStorage.setItem("token", data.token);

            navigate("/aulas", {
                replace: true,
            });

        } catch (error) {

            alert("Usuario o contraseña incorrectos");

        }

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={login}
                className="bg-white shadow-lg rounded-lg p-8 w-96"
            >

                <h1 className="text-3xl font-bold mb-6">
                    Login
                </h1>

                <input
                    className="border rounded p-2 w-full mb-4"
                    placeholder="Usuario"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    className="border rounded p-2 w-full mb-6"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className="bg-blue-600 text-white rounded p-2 w-full"
                >
                    Entrar
                </button>

            </form>

        </div>

    );

}

export default Login;
