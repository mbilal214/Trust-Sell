"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import defaultAds from "../data/defaultAds";
import Footer from "../components/Dashboard/Footer";

// Format the filter parameter to capitalize the first letter.
const formatFilterParam = (param: string | null): string => {
  if (!param) return "All";
  return param.charAt(0).toUpperCase() + param.slice(1).toLowerCase();
};

const AdsPage = () => {
  const searchParams = useSearchParams();

  // Initialize state from URL parameters including a new sort field.
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    location: "All",
    minPrice: 0,
    maxPrice: 10000000000,
    sort: "Default",
  });

  // Update filters when URL params change.
  useEffect(() => {
    setFilters({
      search: searchParams.get("search") || "",
      category: formatFilterParam(searchParams.get("category")),
      location: formatFilterParam(searchParams.get("location")),
      minPrice: 0,
      maxPrice: 10000000000,
      sort: searchParams.get("sort") || "Default",
    });
  }, [searchParams]);

  const categories = [
    "All",
    "Sports",
    "Vehicles",
    "Mobiles",
    "Properties",
    "Fashion",
    "Furniture",
    "Books",
    "Electronics",
    "Toys",
    "Beauty",
    "Fitness",
    "Music",
  ];

  const locations = [
    "All",
    "Islamabad",
    "Karachi",
    "Lahore",
    "Rawalpindi",
    "Faisalabad",
    "Multan",
    "Gujranwala",
    "Peshawar",
    "Quetta",
    "Sialkot",
    "Hyderabad",
    "Bahawalpur",
  ];

  // Filter ads based on all criteria.
  const filteredAds = defaultAds.filter((ad) => {
    const searchLower = filters.search.toLowerCase();
    const matchesSearch =
      filters.search === "" ||
      ad.title.toLowerCase().includes(searchLower) ||
      ad.description.toLowerCase().includes(searchLower);

    const matchesCategory =
      filters.category === "All" ||
      ad.category.toLowerCase() === filters.category.toLowerCase();

    const matchesLocation =
      filters.location === "All" ||
      ad.location.toLowerCase() === filters.location.toLowerCase();

    const matchesPrice =
      ad.price >= filters.minPrice && ad.price <= filters.maxPrice;

    return matchesSearch && matchesCategory && matchesLocation && matchesPrice;
  });

  // Sort the filtered ads based on the new sort option.
  // (For Oldest/Newest sorting to work, it is assumed each ad has a 'createdAt' property.)
  const sortedFilteredAds = [...filteredAds].sort((a, b) => {
    switch (filters.sort) {
      case "Low Price":
        return a.price - b.price;
      case "High Price":
        return b.price - a.price;
      case "Oldest":
        return (
          new Date(a.createdAt || 0).getTime() -
          new Date(b.createdAt || 0).getTime()
        );
      case "Newest":
        return (
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
        );
      default:
        return 0;
    }
  });

  // Handle filter change events from user inputs.
  const handleFilterChange = (name: string, value: string | number) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      {/* Wrap content in a max-width container */}
      <div className="max-w-7xl mx-auto">
        {/* Heading Section */}
        <div className="text-center mb-8 px-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 hover:scale-105 transition-transform duration-200">
            Browse Ads
          </h1>
          <p className="text-base sm:text-lg text-gray-700 mt-2">
            Find the best deals in various categories.
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-white shadow-lg rounded-lg p-4 sm:p-6 mb-8 hover:shadow-2xl transition-shadow duration-200">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4">
            {/* Search Bar */}
            <div className="w-full md:w-1/3">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 hover:shadow-md hover:border-blue-400 transition-all duration-200"
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="w-full md:w-1/4">
              <select
                value={filters.category}
                onChange={(e) =>
                  handleFilterChange("category", e.target.value)
                }
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 hover:shadow-md hover:border-blue-400 transition-all duration-200"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div className="w-full md:w-1/4">
              <select
                value={filters.location}
                onChange={(e) =>
                  handleFilterChange("location", e.target.value)
                }
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 hover:shadow-md hover:border-blue-400 transition-all duration-200"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filters */}
            <div className="flex space-x-2 w-full md:w-1/4">
              <input
                type="number"
                placeholder="Min Price"
                className="w-1/2 p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 hover:shadow-md hover:border-blue-400 transition-all duration-200"
                value={filters.minPrice}
                onChange={(e) =>
                  handleFilterChange("minPrice", Number(e.target.value))
                }
              />
              <input
                type="number"
                placeholder="Max Price"
                className="w-1/2 p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 hover:shadow-md hover:border-blue-400 transition-all duration-200"
                value={filters.maxPrice}
                onChange={(e) =>
                  handleFilterChange("maxPrice", Number(e.target.value))
                }
              />
            </div>
          </div>
          {/* Sort Filter */}
          <div className="mt-4">
            <select
              value={filters.sort}
              onChange={(e) => handleFilterChange("sort", e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 hover:shadow-md hover:border-blue-400 transition-all duration-200"
            >
              <option value="Default">Sort By</option>
              <option value="Low Price">Price: Low to High</option>
              <option value="High Price">Price: High to Low</option>
              <option value="Oldest">Oldest</option>
              <option value="Newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Ads Display Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {sortedFilteredAds.length > 0 ? (
            sortedFilteredAds.map((ad) => (
              <Link key={ad.id} href={`/ad-details/${ad.id}`}>
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-xl transform transition-all duration-300 cursor-pointer hover:scale-105">
                  <img
                    src={ad.image}
                    alt={ad.title}
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2 hover:text-blue-600 transition-colors duration-200">
                      {ad.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2 hover:text-blue-500 transition-colors duration-200">
                      {ad.description}
                    </p>
                    <p className="text-lg font-bold text-blue-600 hover:text-blue-800 transition-colors duration-200">
                      Rs {ad.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500 hover:text-blue-500 transition-colors duration-200">
                      {ad.location}
                    </p>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-1 text-center text-gray-500 py-10">
              <p className="text-xl font-medium mb-2">No ads found</p>
              <p>Try adjusting your search filters</p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm">Current Filters:</p>
                <p className="text-xs">Search: {filters.search || "None"}</p>
                <p className="text-xs">Category: {filters.category}</p>
                <p className="text-xs">Location: {filters.location}</p>
                <p className="text-xs">
                  Price Range: Rs {filters.minPrice} - Rs {filters.maxPrice}
                </p>
                <p className="text-xs">Sort: {filters.sort}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdsPage;
