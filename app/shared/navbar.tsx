"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import path from "path";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathName = usePathname();
  console.log(pathName);

  return (
    <nav className="bg-gray-100 shadow-md sticky top-0 z-50 border-gray-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a className="text-2xl font-bold text-blue-600 " href="#">
              AutobotWa
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              className={
                pathName === "/" || null
                  ? `text-blue-600 active`
                  : "hover:text-blue-600"
              }
              href="/"
            >
              Home
            </Link>
            <Link
              className={
                pathName === "/testmonials"
                  ? `text-blue-600 active`
                  : "hover:text-blue-600"
              }
              href="/testmonials"
            >
              Testmonials
            </Link>
            <Link
              className={
                pathName === "/contact"
                  ? `text-blue-600 active`
                  : "hover:text-blue-600"
              }
              href="/contact"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setOpen(!open)}
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-4">
          <Link
            className={
              pathName === "/" || null
                ? `text-blue-600 active block py-2`
                : "hover:text-blue-600 block py-2"
            }
            href="/"
          >
            Home
          </Link>
          <Link
            className={
              pathName === "/testmonials"
                ? `text-blue-600 active block py-2`
                : "hover:text-blue-600 block py-2"
            }
            href="/testmonials"
          >
            Testmonials
          </Link>
          <Link
            className={
              pathName === "/contact"
                ? `text-blue-600 active block py-2`
                : "hover:text-blue-600 block py-2"
            }
            href="/contact"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
