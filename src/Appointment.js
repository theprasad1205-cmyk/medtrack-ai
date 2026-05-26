import { useState } from "react";
import "./Appointment.css";

export default function Appointment() {

    const [formData, setFormData] = useState({
        patientName: "",
        age: "",
        gender: "",
        phone: "",
        doctor: "",
        date: "",
        time: "",
        problem: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                "http://localhost:5000/appointment",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            alert(data.message);

            console.log(data);

        } catch (error) {

            console.log(error);

            alert("Server Error");

        }

    };

    return (
        <div className="appointment-page">

            {/* Background Animation */}
            <div className="circle c1"></div>
            <div className="circle c2"></div>
            <div className="circle c3"></div>

            <div className="appointment-card">

                <h1>❤️ HeartCare Hospital</h1>
                <p>Book Your Heart Specialist Appointment</p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="patientName"
                        placeholder="👤 Patient Name"
                        onChange={handleChange}
                        required
                    />

                    <div className="row">

                        <input
                            type="number"
                            name="age"
                            placeholder="🎂 Age"
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="gender"
                            onChange={handleChange}
                            required
                        >
                            <option value="">⚧ Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>

                    </div>

                    <input
                        type="tel"
                        name="phone"
                        placeholder="📞 Phone Number"
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="doctor"
                        onChange={handleChange}
                        required
                    >
                        <option value="">🩺 Select Doctor</option>
                        <option>Dr. Sharma - Cardiologist</option>
                        <option>Dr. Patil - Heart Specialist</option>
                        <option>Dr. Mehta - ECG Expert</option>
                    </select>

                    <div className="row">

                        <input
                            type="date"
                            name="date"
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="time"
                            name="time"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <textarea
                        name="problem"
                        placeholder="💬 Describe Your Problem"
                        rows="4"
                        onChange={handleChange}
                    ></textarea>

                    <button type="submit">
                        ❤️ Book Appointment
                    </button>

                </form>

            </div>

        </div>
    );
}