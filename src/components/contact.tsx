import React from "react";
import { Link, useLocation } from "react-router-dom";

import social_links from "../assets/imgs/social_links.png";

export default function Contact() {
  const location = useLocation();
  return (
    <footer className="w-full">
      <div className=" bg-[var(--primary-color)]/80 py-3 px-10 md:px-20 lg:px-60">
        {/* links */}
        <div className=" flex space-x-4 text-md">
          <Link
            to={"/"}
            className={` ${
              location.pathname === "/" ? "text-white" : "text-white/50"
            }`}
          >
            Home
          </Link>
          <Link
            to={"/about"}
            className={` ${
              location.pathname === "/about" ? "text-white" : "text-white/50"
            }`}
          >
            About
          </Link>
          <Link
            to={"/contact"}
            className={` ${
              location.pathname === "/contact" ? "text-white" : "text-white/50"
            }`}
          >
            Contact
          </Link>
        </div>
      </div>
      {/* contact email */}
      <div className=" flex items-center  justify-between bg-[var(--primary-color)] py-3 px-10 md:px-20 lg:px-60">
        <h3 className=" text-gray-400 text-sm">
          MS Foundation Cotabato | msfoundation@gmail.com | 09275420247
        </h3>
        <img src={social_links} className=" h-[30px]" />
      </div>
    </footer>
  );
}
