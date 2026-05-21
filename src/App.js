import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import Doctors from "./Doctors";
import Appointment from "./Appointment";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div>

        <nav className="navbar">
          <h2>❤️ Made By The_Prasad_1205</h2>
          <div>
            <Link to="/">Home</Link>
            <Link to="/doctors">Doctors</Link>
            <Link to="/appointment">Appointment</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointment" element={<Appointment />} />
        </Routes>

      </div>
    </Router>
  );
}