import React from "react";
import nav_logo from "../assets/imgs/nav_logo.svg";

import { Link, useLocation } from "react-router-dom";
import MenuIcon from "../assets/imgs/menu";

export default function Nav() {
  const location = useLocation();

  return (
    <nav className="py-2 px-6  shadow-2xl">
      {/* nav links */}
      <ul className=" flex items-center justify-between">
        <li className="  items-center space-x-10 flex">
          <img
            src={nav_logo}
            alt="Logo"
            className="  h-[50px] w-[150px] object-fit"
          />
          <div className=" space-x-8 hidden lg:flex">
            <Link
              to="/"
              className={
                location.pathname === "/"
                  ? "text-[var(--primary-color)]"
                  : " text-gray-400"
              }
            >
              Home
            </Link>

            <Link
              to="/about"
              className={
                location.pathname === "/about"
                  ? "text-[var(--primary-color)]"
                  : " text-gray-400"
              }
            >
              About
            </Link>

            <Link
              to="/contact"
              className={
                location.pathname === "/contact"
                  ? "text-[var(--primary-color)]"
                  : " text-gray-400"
              }
            >
              Contact
            </Link>
          </div>
        </li>
        {/* search bar */}
        <li>
          <div className=" hidden lg:flex items-center">
            <input
              type="text"
              placeholder="search"
              className="px-2 border-2 border-gray-400 rounded-bl rounded-tl h-[30px] text-xs outline-none"
            />
            <button className="bg-[var(--primary-color)] text-xs h-[30px] px-2  text-white rounded-br rounded-tr">
              Search
            </button>
          </div>

          {/* menu icon */}
          <MenuIcon classname=" size-6 text-[var(--primary-color)] lg:hidden" />
        </li>
      </ul>
    </nav>
  );
}
