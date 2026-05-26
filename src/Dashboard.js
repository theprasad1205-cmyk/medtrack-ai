import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import "./Dashboard.css";

export default function Dashboard() {

    const data = [

        { time: "10:20", bpm: 72 },
        { time: "10:21", bpm: 75 },
        { time: "10:22", bpm: 80 },
        { time: "10:23", bpm: 78 },
        { time: "10:24", bpm: 84 },
        { time: "10:25", bpm: 76 },
        { time: "10:26", bpm: 82 },

    ];

    return (

        <div className="dashboard">

            {/* TITLE */}

            <h1>
                ❤️ Live Heart Monitoring Dashboard
            </h1>

            {/* TOP CARDS */}

            <div className="top-cards">

                <div className="card">

                    <h2>78 BPM</h2>

                    <p>Current BPM</p>

                </div>

                <div className="card">

                    <h2>74 BPM</h2>

                    <p>Average BPM</p>

                </div>

                <div className="card">

                    <h2>60 BPM</h2>

                    <p>Minimum BPM</p>

                </div>

                <div className="card">

                    <h2>90 BPM</h2>

                    <p>Maximum BPM</p>

                </div>

            </div>

            {/* GRAPH */}

            <div className="graph-box">

                <h2>
                    📈 Real Time ECG Graph
                </h2>

                <ResponsiveContainer
                    width="100%"
                    height={400}
                >

                    <LineChart data={data}>

                        <CartesianGrid
                            strokeDasharray="3 3"
                        />

                        <XAxis dataKey="time" />

                        <YAxis />

                        <Tooltip />

                        <Line
                            type="monotone"
                            dataKey="bpm"
                            stroke="#ff1744"
                            strokeWidth={4}
                        />

                    </LineChart>

                </ResponsiveContainer>

            </div>

        </div>

    );

}