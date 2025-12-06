"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export type EndorsementItem = {
  id: number;
  price: string;
  title: string;
  imageUrl: string;
  location: string;
  date?: string;
};

const NewEndorsement = () => {
  const [endorsements, setEndorsements] = useState<EndorsementItem[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    // Retrieve new ads from localStorage.
    const storedAds: EndorsementItem[] = JSON.parse(localStorage.getItem("ads") || "[]");
    // Retrieve previous ads (previously saved ads).
    const previousAds: EndorsementItem[] = JSON.parse(localStorage.getItem("previousAds") || "[]");

    let adsToDisplay: EndorsementItem[] = [];

    // If there are new ads, use them (reversed to show latest first).
    if (storedAds.length > 0) {
      adsToDisplay = [...storedAds].reverse();
      // Optionally store these as previous ads for future fallback.
      localStorage.setItem("previousAds", JSON.stringify(storedAds));
    } else {
      // If no new ads, display the previous ads.
      adsToDisplay = previousAds.length > 0 ? [...previousAds].reverse() : [];
    }

    setEndorsements(adsToDisplay);
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const router = useRouter();
  const handleAdClick = (id: number) => {
    router.push(`/ad-details/${id}`);
  };

  return (
    <section className="w-full py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-16">
        <h2 className="text-2xl md:text-3xl font-bold text-teal-800 mb-6">
          New Endorsement
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {endorsements.slice(0, visibleCount).map((item, i) => (
            <div
              key={i}
              onClick={() => handleAdClick(item.id)}
              className="border rounded shadow-sm bg-white transform transition duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-lg cursor-pointer"
            >
              <div className="relative w-full h-44 md:h-48">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-cover rounded-t"
                />
              </div>

              <div className="p-3 space-y-1">
                <p className="text-black font-bold">Rs {item.price}</p>
                <p className="text-gray-800 font-medium">{item.title}</p>
                <p className="text-gray-500 text-sm">{item.location}</p>
                <p className="text-gray-400 text-sm">{item.date || "Just now"}</p>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < endorsements.length && (
          <div className="mt-6 text-center">
            <button
              onClick={handleLoadMore}
              className="text-blue-700 font-semibold border border-blue-700 px-5 py-2 rounded hover:bg-blue-100 transition"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewEndorsement;
