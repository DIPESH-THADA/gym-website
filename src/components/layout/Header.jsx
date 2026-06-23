import { useState } from "react";
import Icon from "../common/Icon";
import Logo from "../common/Logo";
import "./Header.css";

const navItems = ["Programs", "Schedule", "Coaching", "Membership"];

function Header({ onOpenModal }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const openModal = (type) => {
    onOpenModal(type);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Logo />
        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="nav-mobile-cta" onClick={() => openModal("pass")}>
            Free pass
          </button>
        </nav>
        <div className="nav-actions">
          <button
            className="text-button desktop-only"
            onClick={() => openModal("login")}
          >
            Member login
          </button>
          <button
            className="button button-small desktop-only"
            onClick={() => openModal("pass")}
          >
            Claim free pass
          </button>
          <button
            className="menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
