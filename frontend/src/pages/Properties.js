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



export default function Properties() {
    const [favourites, setFavourites] = useState([]);

    const [toast, setToast] = useState(null);

    const fetchFavourites = async () => {
        const res = await API.get("/favourites");
        setFavourites(res.data);
    };

    useEffect(() => {
        fetchFavourites();
    }, []);

    const toggleFavourite = async (id) => {
        try {
            const exists = favourites.find(f => f.propertyId === id);

            if (exists) {
                await API.delete(`/favourites/${id}`);
                setToast({ message: "Removed from favourites", type: "success" });
            } else {
                await API.post(`/favourites/${id}`);
                setToast({ message: "Added to favourites", type: "success" });
            }

            fetchFavourites();

        } catch (err) {
            setToast({ message: "Action failed", type: "error" });
        }
    };

    return (
        <div style={{ padding: "40px" }}>
            <h2>All Properties</h2>

            {properties.map(p => {
                const isFav = favourites.find(f => f.propertyId === p.id);

                return (
                    <div key={p.id} style={{
                        border: "1px solid #ddd",
                        padding: "15px",
                        margin: "10px 0",
                        borderRadius: "10px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        background: "#ffffff"
                    }}>
                        <span>{p.name}</span>

                        <button
                            onClick={() => toggleFavourite(p.id)}
                            style={{
                                background: isFav ? "#ef4444" : "#3b82f6",
                                color: "white",
                                border: "none",
                                padding: "8px 12px",
                                borderRadius: "5px",
                                cursor: "pointer"
                            }}
                        >
                            {isFav ? "Remove ❤️" : "Add ❤️"}
                        </button>
                    </div>
                );
            })}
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