import { useState } from "react";
import { Menu, Search, MapPin, Languages, Gauge } from "lucide-react";

const languages = ["English", "हिन्दी", "मराठी"];

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null); // "main", "lang" or null
  const [language, setLanguage] = useState("English");

  const toggle = (name) => setOpenMenu(openMenu === name ? null : name);

  return (
    <nav className="navbar">
      <div className="dropdown">
        <button className="icon-button" aria-label="Menu" onClick={() => toggle("main")}>
          <Menu />
        </button>
        {openMenu === "main" && (
          <div className="dropdown-menu left">
            <a href="#bikes">Bikes</a>
            <a href="#calculator">Cost Calculator</a>
          </div>
        )}
      </div>

      <a href="/" className="logo"><Gauge /> motoverse</a>

      <div className="search-box">
        <input placeholder="Search" aria-label="Search" />
        <Search />
      </div>

      <button className="icon-button location" aria-label="Store locator">
        <MapPin />
        <span className="dot"></span>
      </button>

      <div className="dropdown">
        <button className="icon-button" aria-label="Change language" onClick={() => toggle("lang")}>
          <Languages />
        </button>
        {openMenu === "lang" && (
          <div className="dropdown-menu">
            {languages.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setLanguage(item);
                  setOpenMenu(null);
                }}
              >
                {item} {item === language && "✓"}
              </button>
            ))}
          </div>
        )}
      </div>

      <button className="icon-button login">Log In</button>
    </nav>
  );
}

export default Navbar;