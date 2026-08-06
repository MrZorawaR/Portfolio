"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const links = [
  { path: "/", name: "Home" },
  { path: "/services", name: "Services" },
  { path: "/resume", name: "Resume" },
  { path: "/work", name: "Work" },
];

const Nav = () => {
  const pathname = usePathname();

  return (
    <nav className="flex gap-10">
      {links.map((link, index) => {
        return (
          <Link
            href={link.path}
            key={index}
            className={`${
              pathname === link.path && "text-accent border-b border-accent"
            } text-sm uppercase tracking-[2px] font-medium hover:text-accent transition-all duration-300`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;

