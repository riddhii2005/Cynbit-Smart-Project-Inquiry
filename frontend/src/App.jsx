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
            const response = await fetch("http://localhost:5000/api/inquiries");

            if (!response.ok) {
                throw new Error("Failed to fetch inquiries");
            }

            const result = await response.json();
            setInquiries(result.data || []);
            setError("");
        } catch (err) {
            setError("Unable to load inquiries. Please check backend.");
        } finally {
            setLoading(false);
        }
    };

    const deleteInquiry = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this inquiry?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `http://localhost:5000/api/inquiries/${id}`,
                { method: "DELETE" }
            );

            const result = await response.json();

            if (result.success) {
                setInquiries(prev => prev.filter(item => item._id !== id));
            }
        } catch (error) {
            alert("Unable to delete inquiry.");
        }
    };

    useEffect(() => {
        fetchInquiries();
    }, []);

    const cardStyle = {
        background: "white",
        padding: "22px",
        borderRadius: "12px",
        boxShadow: "0 3px 12px rgba(0,0,0,0.06)"
    };

    return (
        <div style={{
            minHeight: "100vh",
            background: "#f3f6fc",
            fontFamily: "Arial, sans-serif",
            padding: "35px"
        }}>
            <header style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "15px"
            }}>
                <div>
                    <h1 style={{ color: "#172554", marginBottom: "8px" }}>
                        CYNBIT
                    </h1>
                    <p style={{ color: "#64748b" }}>
                        Smart Project Inquiry Management
                    </p>
                </div>

                <button onClick={fetchInquiries} style={{
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "12px 22px",
                    borderRadius: "7px",
                    cursor: "pointer"
                }}>
                    Refresh Data
                </button>
            </header>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px",
                marginTop: "35px"
            }}>
                <div style={cardStyle}>
                    <h3 style={{ color: "#64748b" }}>Total Inquiries</h3>
                    <h1 style={{ color: "#172554", marginTop: "12px" }}>
                        {inquiries.length}
                    </h1>
                </div>

                <div style={cardStyle}>
                    <h3 style={{ color: "#64748b" }}>Web Development</h3>
                    <h1 style={{ color: "#2563eb", marginTop: "12px" }}>
                        {inquiries.filter(i =>
                            i.projectType === "Web Development"
                        ).length}
                    </h1>
                </div>

                <div style={cardStyle}>
                    <h3 style={{ color: "#64748b" }}>Mobile App</h3>
                    <h1 style={{ color: "#16a34a", marginTop: "12px" }}>
                        {inquiries.filter(i =>
                            i.projectType === "Mobile App Development"
                        ).length}
                    </h1>
                </div>
            </div>

            <section style={{
                ...cardStyle,
                marginTop: "30px",
                overflowX: "auto"
            }}>
                <h2 style={{ color: "#172554", marginBottom: "22px" }}>
                    Project Inquiries
                </h2>

                {loading && <p>Loading inquiries...</p>}

                {error && (
                    <p style={{ color: "red" }}>{error}</p>
                )}

                {!loading && !error && inquiries.length === 0 && (
                    <p>No inquiries available.</p>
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
                                {["Name", "Email", "Phone", "Project", "Budget", "Timeline", "Action"].map(item => (
                                    <th key={item} style={{ padding: "14px" }}>
                                        {item}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {inquiries.map(item => (
                                <tr key={item._id}>
                                    <td style={{ padding: "14px", borderBottom: "1px solid #ddd" }}>
                                        {item.name}
                                    </td>
                                    <td style={{ padding: "14px", borderBottom: "1px solid #ddd" }}>
                                        {item.email}
                                    </td>
                                    <td style={{ padding: "14px", borderBottom: "1px solid #ddd" }}>
                                        {item.phone || "-"}
                                    </td>
                                    <td style={{ padding: "14px", borderBottom: "1px solid #ddd" }}>
                                        {item.projectType}
                                    </td>
                                    <td style={{ padding: "14px", borderBottom: "1px solid #ddd" }}>
                                        {item.budget || "-"}
                                    </td>
                                    <td style={{ padding: "14px", borderBottom: "1px solid #ddd" }}>
                                        {item.timeline || "-"}
                                    </td>
                                    <td style={{ padding: "14px", borderBottom: "1px solid #ddd" }}>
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
            </section>
        </div>
    );
}

createRoot(document.getElementById("root")).render(
    <AdminDashboard />
);