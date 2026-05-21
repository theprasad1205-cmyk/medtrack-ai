import { useState } from "react";

export default function Appointment() {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Appointment Booked for " + name);
    };

    return (
        <div className="page">
            <h2>Book Appointment</h2>

            <form onSubmit={handleSubmit} className="form">
                <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <button type="submit">Book Now</button>
            </form>
        </div>
    );
}