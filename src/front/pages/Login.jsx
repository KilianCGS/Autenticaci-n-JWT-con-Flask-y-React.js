import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const resp = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await resp.json();

        if (data.token) {
            sessionStorage.setItem("token", data.token);
            navigate("/private");
        }
    };

    return (
        <div className="container mt-5">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input className="form-control mb-2"
                    placeholder="Email"
                    onChange={e => setEmail(e.target.value)} />
                <input className="form-control mb-2"
                    type="password"
                    placeholder="Password"
                    onChange={e => setPassword(e.target.value)} />
                <button className="btn btn-primary">
                    Entrar
                </button>
            </form>
        </div>
    );
};
