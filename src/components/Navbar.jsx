import { useEffect, useState } from "react";
const links = [
  ["Home", "home"],
  ["About Me", "about"],
  ["Education", "education"],
  ["Skills", "skills"],
  ["Hobbies", "hobbies"],
  ["Blog", "blog"],
  ["Contact", "contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const ids = links.map(([, id]) => id);
    const on = () => {
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 180) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", on);
    on();
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header className="navbar">
      <div className="nav-inner">
        <button className="brand" onClick={() => go("home")}>
          My Personal Blog
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, id]) => (
            <button
              className={active === id ? "active" : ""}
              key={id}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
        </nav>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
