"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Avatar, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // আইকনের জন্য lucide-react ব্যবহার করা হয়েছে

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const userData = authClient.useSession();
  const user = userData.data?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "My Profile", href: "/my-profile" },
  ];

  return (
    <div className="border-b px-4 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <nav className="flex justify-between items-center py-3 max-w-7xl mx-auto w-full">
        {/* Logo Section */}
        <Link href="/" className="flex gap-2 items-center z-50">
          <Image
            src={"/logo.png"}
            alt="logo"
            loading="eager"
            width={30}
            height={30}
            className="object-cover h-auto w-auto"
          />
          <h3 className="font-black text-xl text-orange-500 tracking-tight">
            SunCart.
          </h3>
        </Link>

        {/* Desktop Links (Hidden on Tablet/Mobile) */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-semibold">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="relative pb-1 group transition-colors duration-300 hover:text-orange-500"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth & Mobile Toggle Section */}
        <div className="flex gap-4 items-center">
          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-4">
            {!user ? (
              <div className="flex items-center gap-6 text-sm font-medium">
                <Link
                  href={"/signup"}
                  className="hover:text-orange-500 transition-colors"
                >
                  Register
                </Link>
                <Link href={"/signin"}>
                  <Button
                    size="sm"
                    className="bg-orange-500 text-white font-bold rounded-lg shadow-md hover:bg-orange-600 transition-all"
                  >
                    Login
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Avatar
                  size="sm"
                  isBordered
                  color="warning"
                  src={user?.image}
                />
                <Button
                  onClick={handleSignOut}
                  size="sm"
                  color="danger"
                  variant="flat"
                  className="font-bold"
                >
                  Logout
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button (Visible on Mobile/Tablet) */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-orange-500 transition-colors z-50"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Sidebar Overlay */}
        <div
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
          onClick={() => setIsOpen(false)}
        />

        {/* Mobile Sidebar Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-[70%] bg-white z-40 md:hidden transition-transform duration-300 ease-in-out transform ${isOpen ? "translate-x-0" : "translate-x-full"} shadow-2xl p-8`}
        >
          <div className="flex flex-col gap-8 mt-16">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-bold text-gray-800 hover:text-orange-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}

            <div className="h-px bg-gray-100 w-full" />

            {!user ? (
              <div className="flex flex-col gap-4">
                <Link href="/signin" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-orange-500 text-white font-bold">
                    Login
                  </Button>
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="text-center font-bold text-gray-600"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4 items-center">
                <Avatar
                  size="lg"
                  isBordered
                  color="warning"
                  src={user?.image}
                />
                <p className="font-bold">{user?.name}</p>
                <Button
                  onClick={handleSignOut}
                  className="w-full"
                  color="danger"
                  variant="flat"
                >
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
