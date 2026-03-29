import { useEffect, useState } from "react";
import API from "../services/api";

const properties = [
    { id: "1", name: "Villa Kathmandu" },
    { id: "2", name: "Apartment Lalitpur" },
    { id: "3", name: "House Bhaktapur" },
    { id: "4", name: "Flat Pokhara" },
    { id: "5", name: "Luxury Home Chitwan" },
    { id: "6", name: "Studio Lalitpur" }
];

function Toast({ message, type, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 2000);

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div
            style={{
                position: "fixed",
                right: "20px",
                bottom: "20px",
                background: type === "error" ? "#dc2626" : "#16a34a",
                color: "white",
                padding: "10px 14px",
                borderRadius: "8px",
                boxShadow: "0 6px 18px rgba(15, 23, 42, 0.2)",
                zIndex: 1000
            }}
        >
            {message}
        </div>
    );
}

export default function Dashboard() {
    const [favourites, setFavourites] = useState([]);
    const [toast, setToast] = useState(null);
    const user = JSON.parse(localStorage.getItem("user"));

    const getPropertyName = (propertyId) => {
        const property = properties.find(p => p.id === propertyId);
        return property ? property.name : `Property ID: ${propertyId}`;
    };

    const fetchFavourites = async () => {
        const res = await API.get("/favourites");
        setFavourites(res.data);
    };

    const removeFavourite = async (propertyId) => {
        try {
            await API.delete(`/favourites/${propertyId}`);
            setToast({ message: "Removed from favourites", type: "success" });
            fetchFavourites();
        } catch (err) {
            setToast({ message: "Remove failed", type: "error" });
        }
    };

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            window.location.href = "/";
        }
        fetchFavourites();
    }, []);

    return (
        <div style={{ padding: "40px" }}>
            <h2>Dashboard</h2>

            <h3>Welcome, {user?.name}</h3>
            <p>Role: {user?.role}</p>

            <hr />

            <h3>My Favourites</h3>

            {favourites.length === 0 ? (
                <p>No favourites yet</p>
            ) : (
                favourites.map(f => (
                    <div key={f._id} style={{
                        border: "1px solid #ccc",
                        padding: "10px",
                        margin: "10px 0",
                        borderRadius: "8px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <span>{getPropertyName(f.propertyId)}</span>
                        <button
                            style={{
                                background: "#ef4444",
                                color: "white",
                                border: "none",
                                padding: "8px 12px",
                                borderRadius: "5px",
                                cursor: "pointer"
                            }}
                            onClick={() => removeFavourite(f.propertyId)}
                        >
                            Remove ❤️
                        </button>
                    </div>
                ))
            )}

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}