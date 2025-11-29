import { NavLink, useNavigate } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Predict", to: "/predict" },
  { label: "Types", to: "/types" }
];

export default function Navbar({ darkMode, onToggleDarkMode }) {
  const navigate = useNavigate();

  return (
    <header className="site-header">
      <button className="logo-button" onClick={() => navigate("/")}>
        Derm<span>AI</span>
      </button>
      <nav className="primary-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="outline-btn" onClick={() => navigate("/predict")}>
          Predict Now
        </button>
        <DarkModeToggle checked={darkMode} onToggle={onToggleDarkMode} />
      </div>
    </header>
  );
}
