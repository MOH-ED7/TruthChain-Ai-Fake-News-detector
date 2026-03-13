import { Outlet, Link, useLocation } from "react-router";
import { Moon, Sun, LogOut, User, Settings, Info, Mail, MessageSquare, History } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { useAuth } from "../contexts/AuthContext";
import logoLight from "../../assets/logo-light.svg";
import logoDark from "../../assets/logo-dark.svg";

export function Layout() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("truthchain_theme") === "dark";
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("truthchain_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("truthchain_theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    function onThemeChange() {
      setIsDark(localStorage.getItem("truthchain_theme") === "dark");
    }
    window.addEventListener("theme-change", onThemeChange);
    return () => window.removeEventListener("theme-change", onThemeChange);
  }, []);

  useEffect(() => {
    function onDocClick(event: MouseEvent) {
      if (!menuRef.current) {
        return;
      }
      if (!menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="w-full px-2 sm:px-3 lg:px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-xl font-semibold">
              <div className="w-9 h-9 rounded-lg bg-[#1E3A8A] dark:bg-[#0B1222] flex items-center justify-center">
                <img src={logoLight} alt="TruthChain AI logo" className="w-6 h-6 dark:hidden" />
                <img src={logoDark} alt="TruthChain AI logo" className="w-6 h-6 hidden dark:block" />
              </div>
              <span className="bg-gradient-to-r from-[#1E3A8A] to-[#10B981] bg-clip-text text-transparent">
                TruthChain AI
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className={`transition-colors ${
                  isActive("/")
                    ? "text-[#1E3A8A] dark:text-[#10B981]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Home
              </Link>
              {isAuthenticated && (
                <>
                  <Link
                    to="/submit"
                    className={`transition-colors ${
                      isActive("/submit")
                        ? "text-[#1E3A8A] dark:text-[#10B981]"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Verify News
                  </Link>
                  <Link
                    to="/blockchain"
                    className={`transition-colors ${
                      isActive("/blockchain")
                        ? "text-[#1E3A8A] dark:text-[#10B981]"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Blockchain Log
                  </Link>
                  <Link
                    to="/admin"
                    className={`transition-colors ${
                      isActive("/admin")
                        ? "text-[#1E3A8A] dark:text-[#10B981]"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Dashboard
                  </Link>
                </>
              )}
            </div>

            {/* Auth & Dark Mode */}
            <div className="flex items-center gap-2">
              {/* Dark Mode Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDark(!isDark)}
                className="rounded-full"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </Button>

              {/* User Menu or Login Button */}
              {isAuthenticated ? (
                <div className="relative" ref={menuRef}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full cursor-pointer"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#10B981] flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  </Button>
                  {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-md border border-border bg-popover text-popover-foreground shadow-md z-[70]">
                      <div className="p-3 border-b border-border">
                        <p className="text-sm font-medium truncate">{user?.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                      </div>
                      <div className="p-1">
                        <Link to="/profile" className="flex items-center gap-2 px-2 py-2 rounded-sm text-sm hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                          <User className="w-4 h-4" />
                          Profile
                        </Link>
                        <Link to="/history" className="flex items-center gap-2 px-2 py-2 rounded-sm text-sm hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                          <History className="w-4 h-4" />
                          History
                        </Link>
                        <Link to="/settings" className="flex items-center gap-2 px-2 py-2 rounded-sm text-sm hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                          <Settings className="w-4 h-4" />
                          Settings
                        </Link>
                        <Link to="/about" className="flex items-center gap-2 px-2 py-2 rounded-sm text-sm hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                          <Info className="w-4 h-4" />
                          About
                        </Link>
                        <Link to="/contact" className="flex items-center gap-2 px-2 py-2 rounded-sm text-sm hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                          <Mail className="w-4 h-4" />
                          Contact Us
                        </Link>
                        <Link to="/feedback" className="flex items-center gap-2 px-2 py-2 rounded-sm text-sm hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                          <MessageSquare className="w-4 h-4" />
                          Feedback
                        </Link>
                        <div className="h-px my-1 bg-border" />
                        <button
                          className="w-full text-left flex items-center gap-2 px-2 py-2 rounded-sm text-sm text-[#EF4444] hover:bg-muted"
                          onClick={() => {
                            setIsMenuOpen(false);
                            logout();
                          }}
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login">
                    <Button variant="ghost" size="sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button
                      size="sm"
                      className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white"
                    >
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2026 TruthChain AI. Powered by AI & Blockchain Technology.</p>
            <p className="mt-2">Enterprise-grade misinformation detection for a safer digital world.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
