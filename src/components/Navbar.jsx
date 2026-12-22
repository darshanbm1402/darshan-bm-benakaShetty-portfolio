import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Moon,
  Sun,
  Palette,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const {
    theme,
    accent,
    toggleTheme,
    toggleAccent,
  } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = navLinks
        .map((link) =>
          document.querySelector(link.href)
        )
        .filter(Boolean);
      let currentSection = "home";
      sections.forEach((section) => {
        const sectionTop =
          section.getBoundingClientRect().top;
        if (sectionTop <= 150) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="navbar-container">
        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
        >
          D<span>/</span>
        </a>

        {/* Desktop navigation */}
        <nav className="navbar-links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                activeSection === link.href.substring(1)
                  ? "active"
                  : ""
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          <motion.button
            className="theme-button"
            onClick={toggleTheme}
            whileHover={{ y: -2, rotate: 8 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle light and dark mode"
          >
            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.span
                key={theme}
                initial={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.5,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 90,
                  scale: 0.5,
                }}
                transition={{ duration: 0.18 }}
              >
                {theme === "dark" ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <motion.button
            className={`accent-button ${accent}`}
            onClick={toggleAccent}
            whileHover={{ y: -2, rotate: -8 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Switch to ${
              accent === "blue" ? "red" : "blue"
            } accent`}
          >
            <motion.span
              animate={{
                rotate: accent === "red" ? 180 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <Palette size={18} />
            </motion.span>
          </motion.button>

          <motion.button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
          >
            {menuOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </motion.button>

        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.25,
            }}
          >
            <nav className="mobile-menu-links">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={
                    activeSection ===
                    link.href.substring(1)
                      ? "active"
                      : ""
                  }
                  initial={{
                    opacity: 0,
                    x: -15,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * 0.04,
                  }}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;