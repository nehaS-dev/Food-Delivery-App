import Header from "./components/Header/Header";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import { useState } from "react";

const AppLayout = () => {
    const [activeModal, setActiveModal] = useState("");
    const [toast, setToast] = useState("");
    const [userName, setUserName] = useState("");

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 2500);
    };

    return (
        <>
            <Header
                onLoginClick={() => setActiveModal("login")}
                onSignupClick={() => setActiveModal("signup")}
                userName={userName}
            />

            {activeModal === "login" && (
                <Login
                    onClose={() => setActiveModal("")}
                    onSuccess={(name) => {
                        setUserName(name);
                        showToast(`Welcome, ${name}!`);
                    }}
                />
            )}

            {activeModal === "signup" && (
                <Signup
                    onClose={() => setActiveModal("")}
                    onSuccess={(name) => {
                        setUserName(name);
                        showToast(`Account Created: ${name}`);
                    }}
                />
            )}

            {toast && <div className="toast_box">{toast}</div>}
        </>
    );
};

export default AppLayout;
