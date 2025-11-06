import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Subtitles } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary rounded-xl p-2 group-hover:scale-110 transition-transform">
              <Subtitles className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Clario</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/live-captioning"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Live Captioning
            </Link>
            <Link
              to="/text-to-avatar"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Text to Avatar
            </Link>
            <Link
              to="/settings"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Settings
            </Link>
            <Link
              to="/about"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              About
            </Link>
            <ThemeToggle />
            <Button asChild variant="hero" size="sm">
              <Link to="/live-captioning">Get Started</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              <Link
                to="/live-captioning"
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={toggleMobileMenu}
              >
                Live Captioning
              </Link>
              <Link
                to="/text-to-avatar"
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={toggleMobileMenu}
              >
                Text to Avatar
              </Link>
              <Link
                to="/settings"
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={toggleMobileMenu}
              >
                Settings
              </Link>
              <Link
                to="/about"
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={toggleMobileMenu}
              >
                About
              </Link>
              <Button asChild variant="hero" size="sm" onClick={toggleMobileMenu}>
                <Link to="/live-captioning">Get Started</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
