import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./Home";
import Doctors from "./Doctors";
import Appointment from "./Appointment";
import Dashboard from "./Dashboard";
import Chatbot from "./Chatbot";

import "./App.css";

export default function App() {

  return (

    <Router>

      <div>

        {/* NAVBAR */}

        <nav className="navbar">

          <h2>
            ❤️ Made By The_Prasad_1205
          </h2>

          <div>

            <Link to="/">
              Home
            </Link>

            <Link to="/doctors">
              Doctors
            </Link>

            <Link to="/appointment">
              Appointment
            </Link>

            <Link to="/dashboard">
              Dashboard
            </Link>

            <Link to="/ai">
              AI Assistant
            </Link>

          </div>

        </nav>

        {/* ROUTES */}

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/doctors"
            element={<Doctors />}
          />

          <Route
            path="/appointment"
            element={<Appointment />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/ai"
            element={<Chatbot />}
          />

        </Routes>

      </div>

    </Router>

  );

}