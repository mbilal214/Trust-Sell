"use client";

import React from "react";
import {
  FaMobileAlt,
  FaFemale,
  FaTags,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

interface Poster {
  title: string;
  subtext: string;
  cta: string;
  icon: React.ReactNode;
  backgroundCss: string; // Tailwind CSS classes for the background
}

const posters: Poster[] = [
  {
    title: "TrustSell: Trusted Sellers",
    subtext: "Connect with verified sellers in a secure marketplace.",
    cta: "Discover Now",
    icon: (
      <div className="flex flex-col items-center">
        <FaFemale className="text-white text-6xl" />
        <FaMobileAlt className="text-white text-3xl -mt-2" />
      </div>
    ),
    backgroundCss: "bg-gradient-to-r from-blue-500 to-green-500",
  },
  {
    title: "TrustSell Hot Deals",
    subtext: "Unbeatable offers on quality items.",
    cta: "Shop Now",
    icon: (
      <div className="flex items-center">
        <FaTags className="text-white text-5xl" />
      </div>
    ),
    backgroundCss: "bg-gradient-to-r from-orange-500 to-pink-500",
  },
  {
    title: "TrustSell Community",
    subtext: "Read reviews & join our vibrant community.",
    cta: "Explore Reviews",
    icon: (
      <div className="flex items-center">
        <FaUsers className="text-white text-5xl" />
      </div>
    ),
    backgroundCss: "bg-gradient-to-r from-purple-500 to-indigo-500",
  },
  {
    title: "TrustSell: Verified Listings",
    subtext: "Every listing is quality-checked for your peace of mind.",
    cta: "View Listings",
    icon: (
      <div className="flex items-center">
        <FaCheckCircle className="text-white text-5xl" />
      </div>
    ),
    backgroundCss: "bg-gradient-to-r from-teal-500 to-blue-500",
  },
];

const PosterCard: React.FC<{ poster: Poster }> = ({ poster }) => {
  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-lg overflow-hidden shadow-lg ${poster.backgroundCss} p-6 text-white`}
    >
      {/* Icon Section */}
      <div className="mb-4">{poster.icon}</div>
      <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
        {poster.title}
      </h2>
      <p className="text-center mb-4 text-sm sm:text-base">
        {poster.subtext}
      </p>
      <button className="mt-auto px-4 py-2 bg-black bg-opacity-50 rounded hover:bg-opacity-70 transition">
        {poster.cta}
      </button>
    </div>
  );
};

const PosterCarousel: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="mb-6 text-3xl text-center font-bold text-gray-800">
        Discover TrustSell
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {posters.map((poster, index) => (
          <PosterCard key={index} poster={poster} />
        ))}
      </div>
    </div>
  );
};

export default PosterCarousel;
