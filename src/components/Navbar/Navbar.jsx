import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  return (
    <nav className="navbar">

      <div className="logo">
        🎓 Alumni Portal
      </div>


      <ul className="nav-links">


        <li>
          <NavLink 
            to="/"
            end
          >
            Home
          </NavLink>
        </li>


        <li>
          <NavLink to="/about">
            About
          </NavLink>
        </li>


        <li>
          <NavLink to="/features">
            Features
          </NavLink>
        </li>


        <li>
          <NavLink to="/events">
            Events
          </NavLink>
        </li>


        <li>
          <NavLink to="/jobs">
            Jobs
          </NavLink>
        </li>


        <li>
          <NavLink to="/alumni">
            Alumni
          </NavLink>
        </li>


        <li>
          <NavLink to="/profile">
            Profile
          </NavLink>
        </li>


        <li>
          <NavLink to="/login">
            Login
          </NavLink>
        </li>


        <li>
          <NavLink 
            className="register-btn"
            to="/register"
          >
            Register
          </NavLink>
        </li>


      </ul>

    </nav>
  );
}


export default Navbar;