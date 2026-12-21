import React from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/technologies", label: "Technologies" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="SVPortfolio, home">
          <span className="brand-mark" aria-hidden="true">
            SV
          </span>
          <span className="brand-text">SVPortfolio</span>
        </Link>
        <nav className="header-nav" aria-label="Main">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link is-active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
