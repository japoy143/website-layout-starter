import React, { useState } from "react";
import nav_logo from "../assets/imgs/nav_logo.svg";

import { Link, useLocation } from "react-router-dom";
import MenuIcon from "../assets/icons/menu";
import CloseIcon from "../assets/icons/close";

export default function Nav() {
  const location = useLocation();
  const [menuShown, setMenuShown] = useState<boolean>(false);

  // toggle menu
  function toggleMenu() {
    setMenuShown((prev) => !prev);
  }

  return (
    <nav className="py-2 px-6  shadow-2xl z-30 relative">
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
              className="px-2 border-2 border-gray-400 rounded-bl rounded-tl border-r-0  h-[30px] text-xs outline-none"
            />
            <button className="bg-[var(--primary-color)] text-xs h-[30px] px-2  text-white rounded-br rounded-tr">
              Search
            </button>
          </div>

          {/* menu icon */}
          <div onClick={toggleMenu} className="relative w-6 h-6">
            <div
              className={`absolute transition-opacity duration-300 ease-in-out ${
                menuShown ? "opacity-100" : "opacity-0"
              }`}
            >
              <CloseIcon classname="size-6 text-[var(--primary-color)] lg:hidden cursor-pointer" />
            </div>
            <div
              className={`absolute transition-opacity duration-300 ease-in-out ${
                menuShown ? "opacity-0" : "opacity-100"
              }`}
            >
              <MenuIcon classname="size-6 text-[var(--primary-color)] lg:hidden cursor-pointer" />
            </div>
          </div>
        </li>
      </ul>

      {menuShown && (
        <div className=" flex lg:hidden  absolute right-2   h-[200px] w-[200px] top-17 z-40 bg-white rounded shadow-lg py-6 px-8 flex-col space-y-2 ">
          <Link
            to={"/"}
            className={`  ${
              location.pathname === "/"
                ? " text-[var(--primary-color)] border-b-2 border-b-[var(--green-accent)]"
                : "text-gray-300"
            }`}
          >
            Home
          </Link>
          <Link
            to={"/about"}
            className={`  ${
              location.pathname === "/about"
                ? " text-[var(--primary-color)]  border-b-2 border-b-[var(--green-accent)]"
                : "text-gray-300"
            }`}
          >
            About
          </Link>
          <Link
            to={"/contact"}
            className={`  ${
              location.pathname === "/contact"
                ? " text-[var(--primary-color)]  border-b-2 border-b-[var(--green-accent)]"
                : "text-gray-300"
            }`}
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
