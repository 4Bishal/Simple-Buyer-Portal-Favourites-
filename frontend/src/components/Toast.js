import { useEffect } from "react";

export default function Toast({ message, type, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    const bgColor = type === "error" ? "#ef4444" : "#22c55e";

    return (
        <div style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background: bgColor,
            color: "white",
            padding: "10px 20px",
            borderRadius: "5px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
        }}>
            {message}
        </div>
    );
}