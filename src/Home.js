import "./Home.css";

import { useNavigate } from "react-router-dom";

import { useState } from "react";

import Chatbot from "./Chatbot";

export default function Home() {

    const navigate = useNavigate();

    const [openBot, setOpenBot] =
        useState(false);

    return (

        <div className="home">

            {/* FLOATING BACKGROUND SHAPES */}

            <div className="circle c1"></div>
            <div className="circle c2"></div>
            <div className="circle c3"></div>

            {/* HERO */}

            <div className="hero">

                <h1>
                    ❤️ Shree Vitthal HeartCare Hospital Pandharpur ❤️
                </h1>

                <p>
                    Advanced Heart Treatment •
                    24/7 Emergency Care •
                    Expert Doctors
                </p>

                <button
                    onClick={() =>
                        navigate("/appointment")
                    }
                >
                    Book Appointment
                </button>

            </div>

            {/* CARDS */}

            <div className="features">

                {/* DOCTORS CARD */}

                <div
                    className="card"
                    onClick={() =>
                        navigate("/doctors")
                    }
                >

                    <h2>
                        🫀 Expert Doctors
                    </h2>

                    <p>
                        Top cardiologists with
                        10+ years experience.
                    </p>

                </div>

                {/* AI ASSISTANT CARD */}

                <div
                    className="card"
                    onClick={() =>
                        setOpenBot(true)
                    }
                >

                    <h2>
                        🤖 AI Assistant
                    </h2>

                    <p>
                        Click To Chat With
                        AI Doctor
                    </p>

                </div>

                {/* ECG CARD */}

                <div
                    className="card"
                    onClick={() =>
                        navigate("/dashboard")
                    }
                >

                    <h2>
                        ❤️ ECG Monitoring
                    </h2>

                    <p>
                        Click To Open
                        Live Graph
                    </p>

                </div>

            </div>

            {/* CHATBOT */}

            {
                openBot && <Chatbot />
            }

        </div>

    );
}