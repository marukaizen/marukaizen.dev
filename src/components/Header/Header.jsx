import "./Header.scss";
import { useState } from "react";

const navigationItems = [
  { label: "Home", href: "#home", color: "purple" },
  { label: "Journal", href: "#journal", color: "teal" },
  { label: "Projects", href: "#projects", color: "blue" },
  { label: "Garden", href: "#garden", color: "green" },
  { label: "About", href: "#about", color: "amber" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  return (
    <header className="header">
      <a className="header__brand" href="/">
        MaruKaizen
      </a>
      <button
        className="header__menu-toggle"
        type="button"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        {isMenuOpen ? "✕" : "☰"}
      </button>
      <nav
        id="main-navigation"
        className={`header__navigation ${isMenuOpen ? "header__navigation--open" : ""}`}
        aria-label="Main navigation"
      >
        <ul className="header__nav-list">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
                onClick={() => setIsMenuOpen(false)}
                href={item.href}
                className={`header__nav-item header__nav-item--${item.color}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
export default Header;
