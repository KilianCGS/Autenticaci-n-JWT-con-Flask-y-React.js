import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        await fetch(import.meta.env.VITE_BACKEND_URL + "/api/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        navigate("/login");
    };

    return (
        <div className="container mt-5">
            <h1>Registro</h1>
            <form onSubmit={handleSubmit}>
                <input className="form-control mb-2"
                    placeholder="Email"
                    onChange={e => setEmail(e.target.value)} />
                <input className="form-control mb-2"
                    type="password"
                    placeholder="Password"
                    onChange={e => setPassword(e.target.value)} />
                <button className="btn btn-success">
                    Crear cuenta
                </button>
            </form>
        </div>
    );
};
