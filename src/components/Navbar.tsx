import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "HOME", path: "/" },
  { label: "SERVICES", path: "/services" },
  { label: "ACADEMY", path: "/academy" },
  { label: "CONTACT", path: "/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-1">
          <span className="font-heading text-xl font-bold italic text-primary">JUST</span>
          <span className="font-heading text-xl font-bold text-foreground tracking-wider">CURLZ</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-semibold tracking-widest transition-colors hover:text-primary ${
                location.pathname === link.path ? "text-primary" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:8179788921" className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors">
            <Phone className="w-4 h-4" />
            8179788921
          </a>
          <Link
            to="/contact"
            className="bg-primary text-primary-foreground px-5 py-2 text-xs font-bold tracking-wider rounded hover:bg-primary/90 transition-colors"
          >
            BOOK NOW
          </Link>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-border px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 text-sm font-semibold tracking-wider border-b border-border transition-colors ${
                location.pathname === link.path ? "text-primary" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="block mt-4 text-center bg-primary text-primary-foreground px-5 py-2.5 text-xs font-bold tracking-wider rounded"
          >
            BOOK NOW
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
