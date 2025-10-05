import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import ReportForm from './components/ReportForm';
import Courses from './components/Courses';
import Classes from './components/Classes';
import Login from './components/Login';
import Register from './components/Register';

export default function App() {
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#fff' : '#d1d1d1',
    textDecoration: 'none',
    marginRight: '15px',
    fontWeight: isActive ? '600' : '500'
  });

  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">📊 Faculty Reporting</NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink to="/" style={linkStyle}>🏠 Dashboard</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/reports" style={linkStyle}>📝 Reports</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/courses" style={linkStyle}>📚 Courses</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/classes" style={linkStyle}>👨‍🎓 Classes</NavLink>
              </li>
            </ul>
          </div>

          <div className="d-flex">
            {!user && (
              <>
                <NavLink to="/login" className="btn btn-outline-light btn-sm me-2">🔑 Login</NavLink>
                <NavLink to="/register" className="btn btn-outline-light btn-sm">📝 Register</NavLink>
              </>
            )}
            {user && (
              <>
                <span className="nav-link text-light">👋 Hello, <strong>{user.name}</strong></span>
                <button
                  className="btn btn-outline-light btn-sm ms-2"
                  onClick={() => { 
                    localStorage.removeItem('token'); 
                    localStorage.removeItem('user'); 
                    window.location.href='/';
                  }}
                >
                  🚪 Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Centered Page Content */}
      <div className="container d-flex justify-content-center">
        <div className="col-lg-10 col-md-11 col-12">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/reports" element={<ReportForm />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
