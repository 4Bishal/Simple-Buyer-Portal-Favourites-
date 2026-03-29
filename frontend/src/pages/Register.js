import { useState } from "react";
import API from "../services/api";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validatePassword = (password) => {
        return password.length >= 6;
    };

    const validatePasswordMatch = (pass, confirmPass) => {
        return pass === confirmPass && pass.length > 0;
    };

    const handleRegister = async () => {
        setError("");
        setSuccess("");

        if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
            setError("Please fill in all fields");
            return;
        }

        if (!validateEmail(email)) {
            setError("Please enter a valid email address");
            return;
        }

        if (!validatePassword(password)) {
            setError("Password must be at least 6 characters long");
            return;
        }

        if (!validatePasswordMatch(password, confirmPassword)) {
            setError("Passwords do not match. Please try again.");
            return;
        }

        setLoading(true);

        try {
            await API.post("/auth/register", { name, email, password });

            setSuccess("Registration successful! Redirecting to login...");
            setTimeout(() => {
                window.location.href = "/";
            }, 1500);
        } catch (err) {
            const message = err.response?.data?.message;
            if (message?.toLowerCase().includes("already")) {
                setError("Email already registered. Please login or use a different email.");
            } else if (message?.toLowerCase().includes("email")) {
                setError("Invalid email format. Please check and try again.");
            } else {
                setError(message || "Registration failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "100vh",
                background: "linear-gradient(135deg, #fdf2f8, #eff6ff)",
                padding: "20px"
            }}
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleRegister();
                }}
                style={{
                    width: "100%",
                    maxWidth: "380px",
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    padding: "28px",
                    boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                }}
            >
                <h2 style={{ marginTop: 0, marginBottom: "18px", color: "#0f172a" }}>Register</h2>

                {error && (
                    <div style={{
                        width: "100%",
                        padding: "10px 12px",
                        marginBottom: "12px",
                        background: "#fee2e2",
                        border: "1px solid #fca5a5",
                        borderRadius: "8px",
                        color: "#dc2626",
                        fontSize: "14px",
                        textAlign: "center"
                    }}>
                        {error}
                    </div>
                )}

                {success && (
                    <div style={{
                        width: "100%",
                        padding: "10px 12px",
                        marginBottom: "12px",
                        background: "#dcfce7",
                        border: "1px solid #86efac",
                        borderRadius: "8px",
                        color: "#16a34a",
                        fontSize: "14px",
                        textAlign: "center"
                    }}>
                        {success}
                    </div>
                )}

                <input
                    style={{
                        margin: "8px 0",
                        padding: "11px 12px",
                        width: "100%",
                        border: error ? "1px solid #dc2626" : "1px solid #cbd5e1",
                        borderRadius: "8px",
                        outline: "none"
                    }}
                    placeholder="Full Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    disabled={loading}
                />

                <input
                    style={{
                        margin: "8px 0",
                        padding: "11px 12px",
                        width: "100%",
                        border: error ? "1px solid #dc2626" : "1px solid #cbd5e1",
                        borderRadius: "8px",
                        outline: "none"
                    }}
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    disabled={loading}
                />

                <input
                    style={{
                        margin: "8px 0",
                        padding: "11px 12px",
                        width: "100%",
                        border: error ? "1px solid #dc2626" : "1px solid #cbd5e1",
                        borderRadius: "8px",
                        outline: "none"
                    }}
                    type="password"
                    placeholder="Password (min 6 characters)"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    disabled={loading}
                />

                <input
                    style={{
                        margin: "8px 0",
                        padding: "11px 12px",
                        width: "100%",
                        border: error && !validatePasswordMatch(password, confirmPassword) ? "1px solid #dc2626" : "1px solid #cbd5e1",
                        borderRadius: "8px",
                        outline: "none"
                    }}
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    disabled={loading}
                />

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        marginTop: "12px",
                        width: "100%",
                        padding: "11px 16px",
                        background: loading ? "#94a3b8" : "#0ea5e9",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: loading ? "not-allowed" : "pointer",
                        fontWeight: "600"
                    }}
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <p style={{ marginTop: "14px", marginBottom: 0 }}>
                    Already have an account? <a href="/">Login</a>
                </p>
            </form>
        </div>
    );
}