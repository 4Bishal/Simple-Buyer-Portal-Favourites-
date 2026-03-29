import { useState } from "react";
import API from "../services/api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleLogin = async () => {
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Please fill in all fields");
            return;
        }

        if (!validateEmail(email)) {
            setError("Please enter a valid email address");
            return;
        }

        setLoading(true);

        try {
            const res = await API.post("/auth/login", { email, password });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            window.location.href = "/dashboard";
        } catch (err) {
            const message = err.response?.data?.message;
            if (message?.toLowerCase().includes("not found")) {
                setError("Email not found. Please check your email or register.");
            } else if (message?.toLowerCase().includes("password")) {
                setError("Incorrect password. Please try again.");
            } else if (message?.toLowerCase().includes("invalid")) {
                setError("Invalid email or password.");
            } else {
                setError(message || "Login failed. Please try again.");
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
                background: "linear-gradient(135deg, #f0f9ff, #ecfeff)",
                padding: "20px"
            }}
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleLogin();
                }}
                style={{
                    width: "100%",
                    maxWidth: "380px",
                    background: "#ffffff",
                    border: "1px solid #dbeafe",
                    borderRadius: "14px",
                    padding: "28px",
                    boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                }}
            >
                <h2 style={{ marginTop: 0, marginBottom: "18px", color: "#0f172a" }}>Login</h2>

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
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    disabled={loading}
                />

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        marginTop: "12px",
                        width: "100%",
                        padding: "11px 16px",
                        background: loading ? "#94a3b8" : "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: loading ? "not-allowed" : "pointer",
                        fontWeight: "600"
                    }}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p style={{ marginTop: "14px", marginBottom: 0 }}>
                    Don't have an account? <a href="/register">Register</a>
                </p>
            </form>
        </div>
    );
}