import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-scroll";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Journey",
    "Contact",
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <nav className="navbar">
      {/* Background Overlay */}
      {menuOpen && (
        <div className="menu-overlay" onClick={closeMenu} aria-hidden="true" />
      )}

      <div className="nav-container">
        {/* Logo */}
        <Link
          to="home"
          smooth
          duration={500}
          className="logo"
          onClick={closeMenu}
        >
          Vignesh<span></span>
        </Link>

        {/* Navigation Drawer */}
        <div
          id="mobile-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          {navItems.map((item) => (
            <Link
              key={item}
              to={item.toLowerCase()}
              smooth
              duration={500}
              offset={-80}
              onClick={closeMenu}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Single Hamburger / Close Button */}
        <button
          type="button"
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ?
            <X size={25} />
          : <Menu size={25} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
