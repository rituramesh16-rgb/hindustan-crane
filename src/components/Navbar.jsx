import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import "../styles/Navbar.css";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        <Link to="/">
          HINDUSTAN CRANE SERVICE
        </Link>
      </div>

      {/* NAV LINKS */}
      <ul className="nav-links">

        <li>
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className={location.pathname === "/about" ? "active" : ""}
          >
            About
          </Link>
        </li>

        <li>
          <HashLink smooth to="/#services">
            Services
          </HashLink>
        </li>

        <li>
          <HashLink smooth to="/#projects">
            Projects
          </HashLink>
        </li>

        <li>
          <Link
            to="/safety"
            className={location.pathname === "/safety" ? "active" : ""}
          >
            Safety
          </Link>
        </li>

        <li>
          <HashLink smooth to="/#contact">
            Contact
          </HashLink>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;