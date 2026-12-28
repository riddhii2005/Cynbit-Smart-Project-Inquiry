import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function AdminDashboard() {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchInquiries = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/inquiries"
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to load data");
            }

            setInquiries(result.data || []);
            setError("");
        } catch (err) {
            setError("Unable to connect with backend.");
        } finally {
            setLoading(false);
        }
    };

    const deleteInquiry = async (id) => {
        if (!window.confirm("Delete this inquiry?")) return;

        try {
            const response = await fetch(
                `http://localhost:5000/api/inquiries/${id}`,
                { method: "DELETE" }
            );

            const result = await response.json();

            if (result.success) {
                setInquiries(prev =>
                    prev.filter(item => item._id !== id)
                );
            }
        } catch {
            alert("Unable to delete inquiry.");
        }
    };

    useEffect(() => {
        fetchInquiries();
    }, []);

    const card = {
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 3px 12px rgba(0,0,0,0.06)"
    };

    return (
        <div style={{
            background: "#f1f5f9",
            minHeight: "100vh",
            padding: "35px",
            fontFamily: "Arial"
        }}>

            <h1 style={{ color: "#172554" }}>
                CYNBIT Admin Dashboard
            </h1>

            <p style={{ color: "#64748b", marginTop: "8px" }}>
                Smart Project Inquiry Management
            </p>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
                gap: "20px",
                marginTop: "30px"
            }}>

                <div style={card}>
                    <h3>Total Inquiries</h3>
                    <h1>{inquiries.length}</h1>
                </div>

                <div style={card}>
                    <h3>Web Development</h3>
                    <h1>
                        {inquiries.filter(i =>
                            i.projectType === "Web Development"
                        ).length}
                    </h1>
                </div>

                <div style={card}>
                    <h3>Mobile App Development</h3>
                    <h1>
                        {inquiries.filter(i =>
                            i.projectType === "Mobile App Development"
                        ).length}
                    </h1>
                </div>
            </div>

            <div style={{
                ...card,
                marginTop: "30px",
                overflowX: "auto"
            }}>

                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px"
                }}>
                    <h2>Project Inquiries</h2>

                    <button onClick={fetchInquiries} style={{
                        background: "#2563eb",
                        color: "white",
                        padding: "10px 18px",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer"
                    }}>
                        Refresh
                    </button>
                </div>

                {loading && <p>Loading...</p>}

                {error && <p style={{ color: "red" }}>{error}</p>}

                {!loading && !error && inquiries.length === 0 && (
                    <p>No inquiries found.</p>
                )}

                {!loading && inquiries.length > 0 && (
                    <table style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        minWidth: "850px"
                    }}>
                        <thead>
                            <tr style={{
                                background: "#172554",
                                color: "white",
                                textAlign: "left"
                            }}>
                                {[
                                    "Name",
                                    "Email",
                                    "Phone",
                                    "Project",
                                    "Budget",
                                    "Timeline",
                                    "Action"
                                ].map(item => (
                                    <th key={item} style={{ padding: "14px" }}>
                                        {item}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {inquiries.map(item => (
                                <tr key={item._id}>
                                    <td style={{ padding: "12px" }}>{item.name}</td>
                                    <td style={{ padding: "12px" }}>{item.email}</td>
                                    <td style={{ padding: "12px" }}>{item.phone || "-"}</td>
                                    <td style={{ padding: "12px" }}>{item.projectType}</td>
                                    <td style={{ padding: "12px" }}>{item.budget || "-"}</td>
                                    <td style={{ padding: "12px" }}>{item.timeline || "-"}</td>
                                    <td style={{ padding: "12px" }}>
                                        <button
                                            onClick={() => deleteInquiry(item._id)}
                                            style={{
                                                background: "#dc2626",
                                                color: "white",
                                                border: "none",
                                                padding: "8px 12px",
                                                borderRadius: "5px",
                                                cursor: "pointer"
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

createRoot(document.getElementById("root")).render(
    <AdminDashboard />
);