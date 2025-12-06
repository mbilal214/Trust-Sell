"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";

type Category = {
  name: string;
  image: string;
};

const allCategories: Category[] = [
  { name: "Sports", image: "/webpicture/s2.png" },
  { name: "Vehicles", image: "/webpicture/v2.png" },
  { name: "Mobiles", image: "/webpicture/m1.png" },
  { name: "Properties", image: "/webpicture/p1.png" },
  { name: "Fashions", image: "/webpicture/f1.png" },
  { name: "Furniture", image: "/webpicture/fu1.png" },
  { name: "Books", image: "/webpicture/books.jpeg" },
  { name: "Electronics", image: "/webpicture/electronic.jpeg" },
  { name: "Toys", image: "/webpicture/toys.jpeg" },
  { name: "Beauty", image: "/webpicture/beauty.jpeg" },
  { name: "Fitness", image: "/webpicture/fitness.jpeg" },
  { name: "Music", image: "/webpicture/music.jpeg" },
];

const TopCategories = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedCategories = showAll ? allCategories : allCategories.slice(0, 6);

  return (
    <section className="w-full py-10 bg-white">
      {/* Container to center and constrain content */}
      <div className="max-w-7xl mx-auto px-4 md:px-16">
        <h2 className="text-2xl md:text-3xl font-bold text-teal-800 mb-6 text-left">
          Explore Top Categories
        </h2>

        {/* Grid adjusts columns based on viewport size */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-items-center">
          {displayedCategories.map((category) => (
            <Link
              href={`/ads?category=${encodeURIComponent(category.name)}`}
              key={category.name}
              className="group flex flex-col items-center cursor-pointer transition-transform duration-200 transform hover:scale-105"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-blue-50 flex items-center justify-center shadow-sm group-hover:shadow-lg transition-all duration-200">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={60}
                  height={60}
                  className="object-contain"
                />
              </div>
              <span className="mt-2 text-xs sm:text-sm md:text-base font-semibold text-black transition-colors duration-200 group-hover:text-blue-600 text-center">
                {category.name}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-blue-600 font-bold border border-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition"
          >
            {showAll ? "View less" : "View more"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default TopCategories;
