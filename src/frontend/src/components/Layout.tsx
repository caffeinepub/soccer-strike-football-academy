import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, Trophy, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const navigate = useNavigate();

  const navLinks = [
    { to: "/", label: "Home", ocid: "nav.home_link" },
    { to: "/about", label: "About", ocid: "nav.about_link" },
    { to: "/events", label: "Events", ocid: "nav.events_link" },
    { to: "/gallery", label: "Gallery", ocid: "nav.gallery_link" },
    { to: "/contact", label: "Contact", ocid: "nav.contact_link" },
  ];

  const handleLogin = () => {
    login();
  };

  const handleLogout = () => {
    clear();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary shadow-royal border-b-4 border-secondary">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3"
            data-ocid="nav.home_link"
          >
            <img
              src="/assets/generated/academy-logo-transparent.dim_300x300.png"
              alt="Soccer Strike Academy"
              className="h-12 w-12 object-contain"
            />
            <div className="hidden sm:block">
              <div className="font-display font-black text-secondary text-lg leading-tight">
                Soccer Strike
              </div>
              <div className="font-display font-semibold text-primary-foreground text-xs leading-tight tracking-wide">
                Football Academy
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={link.ocid}
                className="px-4 py-2 text-primary-foreground font-body font-medium hover:text-secondary transition-colors text-sm rounded-md hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link to="/admin">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                  >
                    <User className="h-4 w-4 mr-1" /> Admin
                  </Button>
                </Link>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleLogout}
                  data-ocid="nav.logout_button"
                  className="text-primary-foreground hover:text-secondary hover:bg-white/10"
                >
                  <LogOut className="h-4 w-4 mr-1" /> Logout
                </Button>
              </>
            ) : (
              <Button
                size="sm"
                onClick={handleLogin}
                disabled={isLoggingIn}
                data-ocid="nav.login_button"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
              >
                <LogIn className="h-4 w-4 mr-1" />
                {isLoggingIn ? "Connecting..." : "Login"}
              </Button>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden text-primary-foreground p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.mobile_toggle"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden bg-primary border-t border-white/20"
            >
              <nav className="flex flex-col px-4 py-3 gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    data-ocid={link.ocid}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 text-primary-foreground font-body font-medium hover:text-secondary transition-colors text-sm rounded-md hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 border-t border-white/20 mt-1">
                  {isAuthenticated ? (
                    <>
                      <Link to="/admin" onClick={() => setMobileOpen(false)}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full mb-2 border-secondary text-secondary"
                        >
                          Admin Panel
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          handleLogout();
                          setMobileOpen(false);
                        }}
                        data-ocid="nav.logout_button"
                        className="w-full text-primary-foreground hover:bg-white/10"
                      >
                        <LogOut className="h-4 w-4 mr-1" /> Logout
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => {
                        handleLogin();
                        setMobileOpen(false);
                      }}
                      disabled={isLoggingIn}
                      data-ocid="nav.login_button"
                      className="w-full bg-secondary text-secondary-foreground font-semibold"
                    >
                      <LogIn className="h-4 w-4 mr-1" />
                      {isLoggingIn ? "Connecting..." : "Login"}
                    </Button>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Trophy className="h-6 w-6 text-secondary" />
                <span className="font-display font-black text-secondary text-lg">
                  Soccer Strike
                </span>
              </div>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                Developing champions on and off the pitch. Join our academy and
                unlock your full potential.
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold text-secondary mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-primary-foreground/70 hover:text-secondary text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-secondary mb-4">
                Contact
              </h4>
              <ul className="space-y-2 text-primary-foreground/70 text-sm">
                <li>📍 Malad, West, Mumbai - 400095</li>
                <li>📞 8655264020</li>
                <li>🕐 Tue &amp; Thu: 6:00 PM – 7:00 PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-6 text-center text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} Soccer Strike Football Academy. All
            rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
