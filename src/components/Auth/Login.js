import React, { useState } from "react";
import "./Auth.css";

const Login = ({ onClose, onSuccess }) => {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const handleSubmit = () => {
        if (!email || !pass) return;

        onSuccess(email);
        onClose();
    };

    return (
        <div className="auth_overlay" onClick={onClose}>
            <div className="auth_modal" onClick={(e) => e.stopPropagation()}>
                <h2>Login</h2>

                <input
                    type="text"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                />

                <button className="auth_submit" onClick={handleSubmit}>
                    Login
                </button>

                <span className="auth_close" onClick={onClose}>
                    ✕
                </span>
            </div>
        </div>
    );
};

export default Login;
