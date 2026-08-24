import { Link, Navigate, useNavigate } from "react-router-dom";
import "../styles/navbar.css";
export default function Navbar() {
    const navigate = useNavigate();
    const role = localStorage.getItem("role");
    const handleLogout = ()=>{
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };
    const token = localStorage.getItem("token");
    if(!token) {
      return null;
    }
  return (
    <div className="nav-card">
      <h1>CampusConnect</h1>
      <nav className="nav-links">
        {
          role=="recruiter" && (
              <div className="nav-div">
                <Link to="/" className="Link">Home</Link>
                <Link to="/CreateJob" className="Link">CreateJob</Link>
                <Link to="/RecruiterDashboard" className="Link">Dashboard</Link>
                <button onClick={handleLogout}>Logout</button>
              </div>
          )}
          {
            role=="student"&&(
              <div className="nav-div">
                <Link to="/" className="Link">Home</Link>
                <Link to="/MyApplications" className="Link">MyApplications</Link>
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
      </nav>
    </div>
  );
}
