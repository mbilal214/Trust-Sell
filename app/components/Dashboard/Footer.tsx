"use client";

// components/Footer.tsx

import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import Link from "next/link";

// Desktop version of the footer (grid layout)
const DesktopFooter = () => {
  return (
    <footer className="bg-blue-50 text-gray-700 py-10 ml-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Popular Categories */}
        <div>
          <h3 className="font-bold mb-4">Popular Categories</h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/ads?category=Sports"
                className="hover:text-blue-600 transition duration-200"
              >
                Sports
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Vehicles"
                className="hover:text-blue-600 transition duration-200"
              >
                Vehicles
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Mobiles"
                className="hover:text-blue-600 transition duration-200"
              >
                Mobiles
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Properties"
                className="hover:text-blue-600 transition duration-200"
              >
                Properties
              </Link>
            </li>
          </ul>
        </div>

        {/* Trending Searches */}
        <div>
          <h3 className="font-bold mb-4">Trending Searches</h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/ads?category=Fashions"
                className="hover:text-blue-600 transition duration-200"
              >
                Fashions
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Furniture"
                className="hover:text-blue-600 transition duration-200"
              >
                Furniture
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Books"
                className="hover:text-blue-600 transition duration-200"
              >
                Books
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Electronics"
                className="hover:text-blue-600 transition duration-200"
              >
                Electronics
              </Link>
            </li>
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h3 className="font-bold mb-4">About Us</h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/contact"
                className="hover:text-blue-600 transition duration-200"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-blue-600 transition duration-200"
              >
                About Trust Sell
              </Link>
            </li>
          </ul>
        </div>

        {/* Trust Sell */}
        <div>
          <h3 className="font-bold mb-4">Trust Sell</h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/help"
                className="hover:text-blue-600 transition duration-200"
              >
                Help
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="hover:text-blue-600 transition duration-200"
              >
                Terms of use
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-blue-600 transition duration-200"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="font-bold mb-4">Follow us</h3>
          <div className="flex items-center space-x-4 mb-6">
            <Link
              href="#"
              className="transition duration-200 transform hover:scale-110"
            >
              <FaFacebookF className="text-blue-600 cursor-pointer" />
            </Link>
            <Link
              href="#"
              className="transition duration-200 transform hover:scale-110"
            >
              <FaTwitter className="text-blue-400 cursor-pointer" />
            </Link>
            <Link
              href="#"
              className="transition duration-200 transform hover:scale-110"
            >
              <FaYoutube className="text-red-500 cursor-pointer" />
            </Link>
            <Link
              href="#"
              className="transition duration-200 transform hover:scale-110"
            >
              <FaInstagram className="text-pink-500 cursor-pointer" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Mobile version of the footer (stacked vertical layout)
const MobileFooter = () => {
  return (
    <footer className="bg-blue-50 text-gray-700 py-6 px-4">
      <div className="max-w-xl mx-auto">
        {/* Section: Popular Categories */}
        <div className="mb-4">
          <h3 className="font-bold text-base mb-2">Popular Categories</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                href="/ads?category=Sports"
                className="hover:text-blue-600 transition duration-200"
              >
                Sports
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Vehicles"
                className="hover:text-blue-600 transition duration-200"
              >
                Vehicles
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Mobiles"
                className="hover:text-blue-600 transition duration-200"
              >
                Mobiles
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Properties"
                className="hover:text-blue-600 transition duration-200"
              >
                Properties
              </Link>
            </li>
          </ul>
        </div>
        {/* Section: Trending Searches */}
        <div className="mb-4">
          <h3 className="font-bold text-base mb-2">Trending Searches</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                href="/ads?category=Fashions"
                className="hover:text-blue-600 transition duration-200"
              >
                Fashions
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Furniture"
                className="hover:text-blue-600 transition duration-200"
              >
                Furniture
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Books"
                className="hover:text-blue-600 transition duration-200"
              >
                Books
              </Link>
            </li>
            <li>
              <Link
                href="/ads?category=Electronics"
                className="hover:text-blue-600 transition duration-200"
              >
                Electronics
              </Link>
            </li>
          </ul>
        </div>
        {/* Section: About Us */}
        <div className="mb-4">
          <h3 className="font-bold text-base mb-2">About Us</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                href="/contact"
                className="hover:text-blue-600 transition duration-200"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-blue-600 transition duration-200"
              >
                About Trust Sell
              </Link>
            </li>
          </ul>
        </div>
        {/* Section: Trust Sell */}
        <div className="mb-4">
          <h3 className="font-bold text-base mb-2">Trust Sell</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                href="/help"
                className="hover:text-blue-600 transition duration-200"
              >
                Help
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="hover:text-blue-600 transition duration-200"
              >
                Terms of use
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-blue-600 transition duration-200"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
        {/* Section: Follow Us */}
        <div className="text-center">
          <h3 className="font-bold text-base mb-2">Follow us</h3>
          <div className="flex items-center justify-center space-x-4">
            <Link
              href="#"
              className="transition duration-200 transform hover:scale-110"
            >
              <FaFacebookF className="text-blue-600" />
            </Link>
            <Link
              href="#"
              className="transition duration-200 transform hover:scale-110"
            >
              <FaTwitter className="text-blue-400" />
            </Link>
            <Link
              href="#"
              className="transition duration-200 transform hover:scale-110"
            >
              <FaYoutube className="text-red-500" />
            </Link>
            <Link
              href="#"
              className="transition duration-200 transform hover:scale-110"
            >
              <FaInstagram className="text-pink-500" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Footer = () => {
  return (
    <>
      {/* Desktop Footer */}
      <div className="hidden md:block">
        <DesktopFooter />
      </div>
      {/* Mobile Footer */}
      <div className="block md:hidden">
        <MobileFooter />
      </div>
    </>
  );
};

export default Footer;
