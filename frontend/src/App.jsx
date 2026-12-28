import React, { useState } from "react";
import "./App.css";

const API_URL = "https://cynbit-smart-project-inquiry.onrender.com/api/inquiries";

function App() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        projectDetail: "",
        budget: "",
        timeline: "",
        requirements: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
            ...(name === "projectType" ? { projectDetail: "" } : {})
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Submission failed");
            }

            setMessage("Your inquiry has been submitted successfully!");

            setFormData({
                name: "",
                email: "",
                phone: "",
                projectType: "",
                projectDetail: "",
                budget: "",
                timeline: "",
                requirements: ""
            });

        } catch (error) {
            setMessage("Unable to submit inquiry. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const projectOptions = {
        "Web Development": [
            "Business Website",
            "E-commerce Website",
            "Portfolio Website",
            "Web Application"
        ],
        "App Development": [
            "Android Application",
            "iOS Application",
            "Cross-platform Application"
        ],
        "UI/UX Design": [
            "Website UI Design",
            "Mobile App UI Design",
            "Complete UX Research"
        ],
        "Other": [
            "Digital Marketing",
            "Other Digital Solution"
        ]
    };

    const inputStyle = {
        width: "100%",
        padding: "13px",
        marginTop: "8px",
        border: "1px solid #ddd",
        borderRadius: "7px",
        fontSize: "15px",
        boxSizing: "border-box"
    };

    const labelStyle = {
        display: "block",
        fontWeight: "600",
        marginBottom: "18px",
        color: "#172554"
    };

    return (
        <div style={{
            fontFamily: "Arial, sans-serif",
            color: "#172554",
            minHeight: "100vh",
            background: "#f5f7fc"
        }}>

            <nav style={{
                background: "white",
                padding: "22px 8%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <h2 style={{ margin: 0, color: "#172554" }}>CYNBIT</h2>
                <a href="#inquiry" style={{
                    textDecoration: "none",
                    color: "#2563eb",
                    fontWeight: "bold"
                }}>
                    Contact Us
                </a>
            </nav>

            <section style={{
                textAlign: "center",
                padding: "65px 20px",
                background: "#172554",
                color: "white"
            }}>
                <h1 style={{ fontSize: "40px" }}>
                    Smart Project Inquiry System
                </h1>

                <p style={{ fontSize: "18px", color: "#dbeafe" }}>
                    Have a project idea? Let's build something amazing together.
                </p>

                <a href="#inquiry" style={{
                    display: "inline-block",
                    marginTop: "20px",
                    padding: "13px 25px",
                    background: "#2563eb",
                    color: "white",
                    borderRadius: "7px",
                    textDecoration: "none"
                }}>
                    Start Your Project
                </a>
            </section>

            <section id="inquiry" style={{
                maxWidth: "850px",
                margin: "50px auto",
                padding: "35px",
                background: "white",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)"
            }}>
                <div style={{ textAlign: "center", marginBottom: "30px" }}>
                    <h2>LET'S CONNECT</h2>
                    <h1>Tell Us About Your Project</h1>
                    <p>Share your project requirements and get started with us.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <label style={labelStyle}>
                        Full Name
                        <input
                            style={inputStyle}
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label style={labelStyle}>
                        Email Address
                        <input
                            style={inputStyle}
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label style={labelStyle}>
                        Phone Number
                        <input
                            style={inputStyle}
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </label>

                    <label style={labelStyle}>
                        Project Type
                        <select
                            style={inputStyle}
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Project Type</option>
                            {Object.keys(projectOptions).map(option => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </label>

                    {formData.projectType && (
                        <label style={labelStyle}>
                            Project Category
                            <select
                                style={inputStyle}
                                name="projectDetail"
                                value={formData.projectDetail}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select an option</option>
                                {projectOptions[formData.projectType].map(option => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </label>
                    )}

                    <label style={labelStyle}>
                        Estimated Budget
                        <select
                            style={inputStyle}
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Budget</option>
                            <option>Below ₹10,000</option>
                            <option>₹10,000 - ₹25,000</option>
                            <option>₹25,000 - ₹50,000</option>
                            <option>Above ₹50,000</option>
                        </select>
                    </label>

                    <label style={labelStyle}>
                        Project Timeline
                        <select
                            style={inputStyle}
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Timeline</option>
                            <option>Within 1 Month</option>
                            <option>1-3 Months</option>
                            <option>3-6 Months</option>
                            <option>Flexible</option>
                        </select>
                    </label>

                    <label style={labelStyle}>
                        Project Requirements
                        <textarea
                            style={{ ...inputStyle, minHeight: "120px" }}
                            name="requirements"
                            placeholder="Describe your project requirements..."
                            value={formData.requirements}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: "100%",
                            padding: "15px",
                            background: "#2563eb",
                            color: "white",
                            border: "none",
                            borderRadius: "7px",
                            fontSize: "16px",
                            fontWeight: "bold",
                            cursor: "pointer"
                        }}
                    >
                        {loading ? "Submitting..." : "Submit Inquiry"}
                    </button>

                    {message && (
                        <p style={{
                            textAlign: "center",
                            marginTop: "20px",
                            color: message.includes("successfully")
                                ? "green"
                                : "red"
                        }}>
                            {message}
                        </p>
                    )}

                </form>
            </section>

            <footer style={{
                textAlign: "center",
                padding: "25px",
                background: "#172554",
                color: "white"
            }}>
                © 2026 CYNBIT. All Rights Reserved.
            </footer>

        </div>
    );
}

export default App;