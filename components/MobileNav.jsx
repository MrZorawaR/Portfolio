"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiMenuFries } from "react-icons/ci";

const links = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Services",
    path: "/services",
  },
  {
    name: "Resume",
    path: "/resume",
  },
  {
    name: "Work",
    path: "/work",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

const MobileNav = () => {
  const pathname = usePathname();
  return (
    <Sheet>
      <SheetTrigger className="flex justify-center items-center">
        <CiMenuFries className="text-[28px] text-accent" />
      </SheetTrigger>
      <SheetContent className="flex flex-col bg-primary border-l border-silver/10">
        <SheetTitle></SheetTitle>
        <div className="mt-24 mb-20 text-center">
          <Link href="/">
            <h1 className="text-3xl font-primary font-semibold tracking-wider">
              Nitish <span className="text-accent">Chaudhary</span>
            </h1>
          </Link>
        </div>
        <nav className="flex flex-col gap-6 justify-center items-center">
          {links.map((link, index) => (
            <Link
              href={link.path}
              key={index}
              className={`${
                pathname === link.path && "text-accent border-b border-accent"
              } text-sm uppercase tracking-[2px] font-medium hover:text-accent transition-all duration-300`}
            >
              <SheetClose>{link.name}</SheetClose>
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;

