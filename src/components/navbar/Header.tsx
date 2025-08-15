"use client";

import { AlignCenter, Home, X } from "lucide-react";
import Container from "../Container";
import Link from "next/link";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useState, useEffect } from "react";
import MobileMenu from "./MobileMenu";

const navItems = [
  {
    name: "Projects",
    path: "/projects",
  },
  {
    name: "Technology",
    path: "technology",
  },
  {
    name: "About",
    path: "/about",
  },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  function toggleMenu() {
    setIsOpen((prev) => !prev);
  }

  // Handle window resize to close mobile menu on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        // sm = 40rem = 640px
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="font-medium mt-6">
      <nav className="bg-foreground/5 border border-foreground/10 backdrop-blur-lg w-full sm:max-w-md mx-auto py-3 sm:rounded-lg shadow-md flex justify-start items-center">
        <ul className="flex gap-4 items-center justify-between pl-4 sm:px-4 w-full">
          <Tooltip>
            <TooltipTrigger>
              <Link href="/">
                <Home />
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              <p>Home</p>
            </TooltipContent>
          </Tooltip>
          {/* Desktop */}
          <div className="hidden sm:flex transition-all duration-300 ease-in-out gap-4">
            {/* Line */}
            <div className="w-[0.1rem] h-5 bg-foreground/20" />
            {navItems.map((item, index) => {
              return (
                <li key={index}>
                  <Link href={item.path}>{item.name}</Link>
                </li>
              );
            })}
            {/* Line */}
            <div className="w-[0.1rem] h-5 bg-foreground/20" />
          </div>
          <div className="flex gap-2 justify-center items-center">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button asChild>
                  <Link href="https://t.me/chum_chantha" target="_blank">
                    Contact
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Telegram</p>
              </TooltipContent>
            </Tooltip>
            <Button
              className="block sm:hidden transition-transform duration-75 ease-in-out"
              size="icon"
              variant="ghost"
              onClick={toggleMenu}
            >
              {/* Menu */}
              {isOpen ? (
                <X className="size-7" />
              ) : (
                <AlignCenter className="size-6" />
              )}
            </Button>
          </div>
        </ul>
      </nav>
      {isOpen && (
        <MobileMenu>
          <ul className="flex flex-col gap-2">
            {navItems.map((item, index) => {
              return (
                <li key={index} className="text-lg">
                  <Link href={item.path}>{item.name}</Link>
                </li>
              );
            })}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button asChild>
                  <Link href="https://t.me/chum_chantha" target="_blank">
                    Contact on Telegram
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Telegram</p>
              </TooltipContent>
            </Tooltip>
          </ul>
        </MobileMenu>
      )}
    </header>
  );
};

export default Header;
