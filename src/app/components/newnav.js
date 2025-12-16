"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiMenu, HiX } from 'react-icons/hi';

export default function JaigarhNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-jaigarhfort' },
    { name: 'Images', path: '/jaigarh-fort-images' },
    { name: 'Near By Places', path: '/jaipur-tourist-places' },
    { name: 'Getting There', path: '/getting-there' },
    { name: 'Blog', path: '/blog' },
    { name: 'Location', path: '/location' }
  ];

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title Section */}
        <div className="hidden lg:flex justify-center py-4 border-b border-gray-200">
          <h1 className="text-[#D4A574] text-4xl font-bold tracking-wide font-iceberg cursor-pointer">
            Jaigarh Fort
          </h1>
        </div>

        {/* Navigation Section */}
        <div className="flex justify-between items-center h-16">
          {/* Desktop Navigation */}
          <div className="hidden md:flex w-full justify-center space-x-12 font-raleway">
            {navItems.map((item, index) => {
              const isActive = pathname === item.path;

              return (
                <Link
                  key={index}
                  href={item.path}
                  className={`text-base font-semibold relative group py-5 transition-colors duration-200
                    ${isActive ? 'text-[#D4A574]' : 'text-gray-700 hover:text-[#D4A574]'}`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-1 bg-[#D4A574] transition-transform duration-200 origin-left
                      ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile: Title and Hamburger */}
          <div className="md:hidden flex justify-between items-center w-full">
            <Link href="/" className="text-[#D4A574] text-2xl font-bold tracking-wide">
              Jaigarh Fort
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-[#D4A574] focus:outline-none transition-colors duration-200"
            >
              {isOpen ? (
                <HiX className="h-7 w-7 text-[#D4A574]" />
              ) : (
                <HiMenu className="h-7 w-7 text-[#D4A574]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-1 pt-2">
              {navItems.map((item, index) => {
                const isActive = pathname === item.path;

                return (
                  <Link
                    key={index}
                    href={item.path}
                    className={`text-base font-medium py-3 px-4 transition-colors duration-200 rounded
                      ${isActive
                        ? 'text-[#D4A574] bg-gray-50'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-[#D4A574]'}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
