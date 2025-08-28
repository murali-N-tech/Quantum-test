// frontend/src/components/Navbar.jsx

import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  LayoutDashboard,
  BarChart2,
  CircleDollarSign,
  Newspaper,
  Atom,
  Settings,
  LogIn,
  LogOut,
  UserPlus,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";

const SplitText = ({ text, className, onComplete }) => {
  React.useEffect(() => {
    if (onComplete) onComplete();
  }, [onComplete]);
  return <div className={className}>{text}</div>;
};

const logoImageUrl =
  "https://res.cloudinary.com/ddgfjerss/image/upload/v1756303198/finallogo_vpl104.svg";

const NavItem = ({ to, icon, label, t, onLinkClick }) => (
  <NavLink
    to={to}
    onClick={onLinkClick}
    className={({ isActive }) =>
      `flex items-center px-4 py-3 rounded-md transition-colors text-lg font-medium 
      ${
        isActive
          ? "bg-[#6A5ACD] text-white"
          : "text-gray-700 hover:text-slate-900 dark:text-gray-300 dark:hover:text-white"
      }`
    }
  >
    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
      {icon}
    </motion.div>
    <span className="ml-3">{t(label)}</span>
  </NavLink>
);

const MobileNavItem = ({ to, icon, label, t, onLinkClick }) => (
  <NavLink
    to={to}
    onClick={onLinkClick}
    className={({ isActive }) =>
      `flex items-center px-4 py-3 rounded-lg text-lg font-medium transition-colors 
      ${
        isActive
          ? "bg-[#6A5ACD] text-white"
          : "text-gray-700 hover:text-slate-900 dark:text-gray-300 dark:hover:text-white"
      }`
    }
  >
    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
      {icon}
    </motion.div>
    <span className="ml-3">{t(label)}</span>
  </NavLink>
);

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { to: "/", icon: <Home size={24} />, label: "nav.home" },
    {
      to: "/dashboard",
      icon: <LayoutDashboard size={24} />,
      label: "nav.dashboard",
    },
    { to: "/stocks", icon: <BarChart2 size={24} />, label: "nav.stocks" },
    {
      to: "/crypto",
      icon: <CircleDollarSign size={24} />,
      label: "nav.crypto",
    },
    { to: "/forex", icon: <CircleDollarSign size={24} />, label: "nav.forex" },
    { to: "/trading", icon: <Newspaper size={24} />, label: "nav.news" },
    { to: "/portfolio", icon: <Atom size={24} />, label: "nav.optimizer" },
  ];

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
  };
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  return (
    <header
      className={`z-50 transition-all duration-300 flex flex-col items-center 
              bg-gradient-to-r from-slate-100 to-slate-200 dark:from-[#3f4c6b] dark:to-[#606c88]
              ${isScrolled ? "shadow-lg" : ""}`}
    >
      {/* This was the line with the error. The class names were not enclosed in quotes,
        which would cause a "ReferenceError: container is not defined" crash.
        I've wrapped the class names in a string literal to fix it.
      */}
      <div className="container mx-auto px-4 py-6 md:py-8 w-full">
        <div className="flex justify-between items-center w-full">
          <Link to="/" className="flex-shrink-0">
            <motion.img
              src={logoImageUrl}
              alt="QuantumFolio Logo"
              className="h-28 w-auto"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          </Link>

          <div className="flex-grow flex justify-center overflow-hidden">
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <SplitText
                text="QuantumFolio"
                className="text-4xl md:text-6xl font-extrabold font-display text-[#FFD700]"
                onComplete={handleAnimationComplete}
              />
            </motion.div>
          </div>

          <div className="flex-shrink-0 flex items-center space-x-2 md:space-x-4">
            <div className="hidden md:block">
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 
                          dark:bg-[#102F56]/20 dark:hover:bg-[#102F56] transition-colors focus:outline-none 
                          focus:ring-2 focus:ring-[#6A5ACD] text-gray-800 dark:text-white"
              >
                {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </div>

            <div className="relative hidden md:block">
              <button
                onClick={() => setIsAccountOpen(!isAccountOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 
                          dark:bg-[#102F56]/20 dark:hover:bg-[#102F56] transition-colors focus:outline-none 
                          focus:ring-2 focus:ring-[#6A5ACD] text-gray-800 dark:text-white"
              >
                <Settings size={20} />
              </button>
              <AnimatePresence>
                {isAccountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-[#4682B4] ring-1 ring-black ring-opacity-5 dark:ring-[#00FFFF] z-20"
                  >
                    <div className="py-1">
                      {!isAuthenticated ? (
                        <>
                          <Link
                            to="/login"
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-opacity-80 dark:hover:text-white"
                            onClick={() => setIsAccountOpen(false)}
                          >
                            <LogIn size={16} className="mr-2" /> {t("nav.login")}
                          </Link>
                          <Link
                            to="/register"
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-opacity-80 dark:hover:text-white"
                            onClick={() => setIsAccountOpen(false)}
                          >
                            <UserPlus size={16} className="mr-2" /> {t("nav.register")}
                          </Link>
                        </>
                      ) : (
                        <button
                          onClick={() => {
                            logout();
                            setIsAccountOpen(false);
                          }}
                          className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:text-red-400 dark:hover:bg-opacity-80 dark:hover:text-red-300"
                        >
                          <LogOut size={16} className="mr-2" /> {t("nav.logout")}
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="md:hidden text-gray-800 dark:text-white">
              <button onClick={handleMobileMenuToggle}>
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex justify-center w-full mt-4 space-x-6">
          {navItems.map((item) => (
            <NavItem key={item.to} {...item} t={t} />
          ))}
        </nav>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 overflow-hidden md:hidden"
            >
              <nav className="flex flex-col space-y-2 bg-slate-100/80 dark:bg-[#3f4c6b]/80 p-4 rounded-lg">
                <button
                  onClick={toggleTheme}
                  className="flex items-center w-full px-4 py-3 rounded-lg text-lg font-medium transition-colors text-gray-700 hover:text-slate-900 dark:text-gray-300 dark:hover:text-white"
                >
                  {theme === "light" ? <Moon size={24} /> : <Sun size={24} />}
                  <span className="ml-3">
                    Switch to {theme === "light" ? "Dark" : "Light"} Mode
                  </span>
                </button>
                {navItems.map((item) => (
                  <MobileNavItem
                    key={item.to}
                    {...item}
                    t={t}
                    onLinkClick={handleMobileLinkClick}
                  />
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;