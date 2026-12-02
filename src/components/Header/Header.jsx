import "./Header.scss";

const navigationItems = [
  { label: "Home", href: "#home", color: "purple" },
  { label: "Journal", href: "#journal", color: "teal" },
  { label: "Projects", href: "#projects", color: "blue" },
  { label: "Garden", href: "#garden", color: "green" },
  { label: "About", href: "#about", color: "amber" },
];

function Header() {
  return (
    <header className="header">
      <a className="header__brand" href="/">
        MaruKaizen
      </a>
      <nav className="header__navigation" aria-label="Main navigation">
        <ul className="header__nav-list">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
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
