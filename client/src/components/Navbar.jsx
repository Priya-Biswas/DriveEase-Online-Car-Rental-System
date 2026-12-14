import Brand from "./Brand";
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";
import { assets, menuLinks } from "../assets/assets";
import { NavLink, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner } =
    useAppContext();

  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`flex items-center justify-between 
      px-4 md:px-8 lg:px-12 py-4 
      text-gray-600 border-b border-borderColor relative z-30
      ${location.pathname === "/" ? "bg-light" : "bg-surface"}`}
    >
      <Brand />

      {/* MENU */}
      <div
        className={`max-sm:absolute max-sm:w-full max-sm:top-full 
        max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row 
        items-start sm:items-center gap-4 sm:gap-4 max-sm:p-4 
        transition-all duration-300 z-50
        ${location.pathname === "/" ? "bg-light" : "bg-surface"}
        ${open ? "" : "max-sm:hidden"}`}
      >
        {menuLinks.map((link) => (
          <NavLink key={link.path} to={link.path} end={link.path === "/"} onClick={() => setOpen(false)} className="navigation-link">
            {link.name}
          </NavLink>
        ))}
        <div className="flex max-sm:flex-col items-start sm:items-center gap-4">
          {isOwner && <NavLink to="/owner" onClick={() => setOpen(false)} className="navigation-link">Dashboard</NavLink>}
          <button
            onClick={() => {
              setOpen(false);
              user ? logout() : setShowLogin(true);
            }}
            className="cursor-pointer px-8 py-2 bg-primary text-on-primary rounded-lg
hover:bg-primary-dull hover:shadow-md hover:-translate-y-0.5
transition-all duration-200"

          >
            {user ? "Logout" : "Login"}
          </button>
          <ThemeToggle />
        </div>
      </div>

      {/* MOBILE MENU ICON */}
      <button
        className="sm:hidden cursor-pointer"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <img src={open ? assets.close_icon : assets.menu_icon} alt="" className="theme-icon" />
      </button>
    </motion.div>
  );
};

export default Navbar;
