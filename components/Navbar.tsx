import React from "react";
import Link from "next/link";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/ourteam", label: "Our Team" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/ourbusiness", label: "Our Business" },
  //   { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent px-8 py-7 sm:px-12 lg:px-20">
      <div className="flex items-start justify-between gap-8">
        <Link href="/" aria-label="YM Hospitality home">
          <img
            className="h-auto w-40 sm:w-48"
            src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351970354-NVS6NPE3T0709294Z7YS/logo_header.png?format=1500w"
            alt="PShiva"
          />
        </Link>
        <ul className="hidden items-center gap-x-7 pt-12 text-lg font-normal text-white md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
