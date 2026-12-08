import React from "react";
import { NavLink, Link } from "react-router-dom";

// Temporary placeholder for useAuth until AuthContext is implemented
const useAuth = () => {
  return { isLoggedIn: false };
};

const Navbar = () => {
  const { isLoggedIn } = useAuth();

  const loggedOutitems = [
    { name: "Home", path: "/" },
    { name: "Login", path: "/login" },
    { name: "Signup", path: "/signup" },
  ];

  const loggedinitems = [
    { name: "Home", path: "/" },
    { name: "Upload", path: "/upload" },
    { name: "Profile", path: "/profile" },
  ];

  const navitems = isLoggedIn ? loggedinitems : loggedOutitems;

  return (
    <>
      {/* Top Left: TubeNext Logo */}
      <div className="absolute top-6 left-6 md:left-12 z-50">
        <Link to="/" className="text-xl md:text-2xl font-bold tracking-tight text-white hover:text-neutral-200 transition-colors">
          TubeNext
        </Link>
      </div>

      {/* Center: Floating Navbar with NavLinks */}
      <nav className="absolute top-6 left-1/2 -translate-x-1/2 z-50 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 rounded-full p-1.5 shadow-lg">
        <div className="flex items-center gap-2 sm:gap-3">
          {navitems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-neutral-700 text-white"
                    : "text-neutral-300 hover:text-white hover:bg-neutral-800/60"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;