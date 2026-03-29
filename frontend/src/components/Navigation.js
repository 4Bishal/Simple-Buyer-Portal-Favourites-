export default function Navbar() {
    return (
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 30px",
            background: "#1e293b",
            color: "white"
        }}>
            <h2 style={{ margin: 0 }}>Simple Buyer Portal (Favourites)</h2>

            <div>
                <a href="/properties" style={linkStyle}>Properties</a>
                <a href="/dashboard" style={linkStyle}>Dashboard</a>
            </div>

            <button
                onClick={() => {
                    localStorage.clear();
                    window.location.href = "/";
                }}
                style={{
                    background: "#ef4444",
                    border: "none",
                    padding: "8px 12px",
                    color: "white",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
            >
                Logout
            </button>
        </div>
    );
}

const linkStyle = {
    margin: "0 10px",
    color: "white",
    textDecoration: "none",
    fontWeight: "500"
};