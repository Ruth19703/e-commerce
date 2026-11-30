
import React from "react";

function Navbar({ search, setSearch }) {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#E9D8C5] bg-[#FFFCF8]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">

        <a href="/" className="flex items-center gap-3 text-2xl font-extrabold text-[#493326]">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#8B6246] text-white">
            E
          </span>
          <span>
            Shop<span className="text-[#A87955]">Ease</span>
          </span>
        </a>

        <div className="flex w-full max-w-md overflow-hidden rounded-lg bg-[#F3E9DC] sm:flex-1">
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products"
            className="w-full bg-transparent px-4 py-3 text-sm text-[#493326] outline-none"
          />

          <button
            type="button"
            aria-label="Search"
            className="bg-[#8B6246] px-5 text-white transition hover:bg-[#694832]"
          >
            <i className="fas fa-search"></i>
          </button>
        </div>

        <div className="flex items-center gap-5 text-sm font-semibold text-[#493326]">
          <a href="#home" className="flex items-center gap-2 hover:text-[#8B6246]">
            <i className="fas fa-home"></i>
            <span>Home</span>
          </a>

          <button
            type="button"
            className="flex items-center gap-2"
            aria-label="Shopping cart"
          >
            <i className="fas fa-shopping-cart"></i>
            <span>Cart</span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#8B6246] text-xs text-white">
              0
            </span>
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
