import React, { useState } from "react";
import "./Auth.css";

const Signup = ({ onClose, onSuccess }) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const handleSubmit = () => {
        if (!name || !email || !pass) return;

        onSuccess(name);
        onClose();
    };

    return (
        <div className="auth_overlay" onClick={onClose}>
            <div className="auth_modal" onClick={(e) => e.stopPropagation()}>
                <h2>Sign Up</h2>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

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
                    Sign Up
                </button>

                <span className="auth_close" onClick={onClose}>
                    ✕
                </span>
            </div>
        </div>
    );
};

export default Signup;
