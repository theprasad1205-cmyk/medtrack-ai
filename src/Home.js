import "./Home.css";

export default function Home() {
    return (
        <div className="home">

            {/* FLOATING BACKGROUND SHAPES */}
            <div className="circle c1"></div>
            <div className="circle c2"></div>
            <div className="circle c3"></div>

            {/* HERO */}
            <div className="hero">
                <h1>❤️  Shree Vitthal HeartCare Hospital Pandhrpur ❤️</h1>
                <p>Advanced Heart Treatment • 24/7 Emergency Care • Expert Doctors</p>

                <button>Book Appointment</button>
            </div>

            {/* CARDS */}
            <div className="features">

                <div className="card">
                    <h2>🫀 Expert Doctors</h2>
                    <p>Top cardiologists with 10+ years experience.</p>
                </div>

                <div className="card">
                    <h2>🚑 Emergency Care</h2>
                    <p>Instant ambulance & ICU support anytime.</p>
                </div>

                <div className="card">
                    <h2>❤️ ECG Monitoring</h2>
                    <p>Real-time heart monitoring system.</p>
                </div>

            </div>

        </div>
    );
}