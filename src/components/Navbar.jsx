
import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar({ search = "", setSearch }) {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-[#8B6246] text-white"
        : "text-[#493326] hover:bg-[#F3E9DC]"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-[#E9D8C5] bg-[#FFFCF8]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          to="/products"
          className="flex items-center gap-3 text-2xl font-extrabold text-[#493326]"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#8B6246] text-white">
            E
          </span>
          <span>
            NOVA<span className="text-[#A87955]"></span>
          </span>
        </Link>

        
        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/products" className={linkStyle}>
            <i className="fas fa-box"></i>
            Products
          </NavLink>

          <NavLink to="/categories" className={linkStyle}>
            <i className="fas fa-tags"></i>
            Categories
          </NavLink>

          <NavLink to="/add-product" className={linkStyle}>
            <i className="fas fa-plus-circle"></i>
            Add Product
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
