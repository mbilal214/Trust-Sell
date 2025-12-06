"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  memo,
} from "react";
import { useRouter } from "next/navigation";
import { Search, Menu, X } from "lucide-react";

interface User {
  firstName: string;
  profilePicture?: string;
}

// --------------------------------------------------
// UI COMPONENTS
// --------------------------------------------------

// BUTTON COMPONENT
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <button className={`px-4 py-2 rounded-md ${className}`} {...props}>
      {children}
    </button>
  );
};

// INPUT COMPONENT WITH REF FORWARDING
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", ...props }, ref) => (
    <input
      ref={ref}
      className={`px-4 py-2 border rounded-md ${className}`}
      {...props}
    />
  )
);
Input.displayName = "Input";

// --------------------------------------------------
// CUSTOM DROPDOWN COMPONENT
// --------------------------------------------------

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  options: DropdownOption[];
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  customClass?: string;
}

function Dropdown({
  options,
  placeholder,
  value,
  onChange,
  customClass = "",
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside.
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className={`relative inline-block ${customClass}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full border-2 border-black rounded-xl h-10 flex items-center px-3 focus:outline-none hover:scale-105 transition duration-200"
      >
        <span className={`flex-1 ${value ? "text-black" : "text-gray-500"}`}>
          {value ? value : placeholder}
        </span>
        <span>{isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}</span>
      </button>
      {isOpen && (
        <div className="absolute z-10 mt-1 bg-white shadow-md rounded-md w-full max-h-60 overflow-auto">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className="w-full text-left px-3 py-2 hover:bg-blue-100 hover:text-blue-600"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// SEARCH BAR (Memoized)
// --------------------------------------------------
const SearchBar = memo(
  ({
    value,
    onChange,
    onKeyDown,
    onSearch,
  }: {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    onSearch: () => void;
  }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    // Force focus on input if not already focused.
    useEffect(() => {
      if (inputRef.current && document.activeElement !== inputRef.current) {
        inputRef.current.focus();
      }
    }, [value]);

    return (
      <div className="relative flex-1">
        <Input
          ref={inputRef}
          placeholder="Search Anything"
          className="w-full border-2 border-black rounded-xl h-10 pr-10 focus:outline-none hover:shadow-lg transition duration-200"
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
        <div
          className="absolute inset-y-0 right-2 flex items-center cursor-pointer hover:scale-110 transition duration-200"
          onClick={onSearch}
        >
          <Search className="w-5 h-5 text-gray-500" />
        </div>
      </div>
    );
  }
);
SearchBar.displayName = "SearchBar";

// --------------------------------------------------
// NAVIGATION COMPONENT 
// --------------------------------------------------

interface Filters {
  location: string;
  category: string;
}

const DEFAULT_LOCATION = "all";
const DEFAULT_CATEGORY = "all";

export default function Navbar() {
  const router = useRouter();

  // State for authentication, search text, filters, and mobile menu.
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [filters, setFilters] = useState<Filters>({
    location: DEFAULT_LOCATION,
    category: DEFAULT_CATEGORY,
  });
  const [searchValue, setSearchValue] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Make sure localStorage is accessed only on the client.
  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      if (token) {
        const storedUser = localStorage.getItem("currentUser");
        if (storedUser) {
          setCurrentUser(JSON.parse(storedUser) as User);
        }
      }
      // Retrieve initial search parameters.
      const params = new URLSearchParams(window.location.search);
      setSearchValue(params.get("search") || "");
      setFilters({
        location: params.get("location") || DEFAULT_LOCATION,
        category: params.get("category") || DEFAULT_CATEGORY,
      });
    }
  }, []);

  // Lists for locations and categories.
  const pakistanLocations = [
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

  const categories = [
    "Sports",
    "Vehicles",
    "Mobiles",
    "Properties",
    "Fashions",
    "Furniture",
    "Books",
    "Electronics",
    "Toys",
    "Beauty",
    "Fitness",
    "Music",
  ];

  // Convert locations and categories into dropdown options.
  const locationOptions = [
    { value: "", label: "All Pakistan" },
    ...pakistanLocations.map((loc) => ({
      value: loc.toLowerCase(),
      label: loc,
    })),
  ];
  const categoryOptions = [
    { value: "", label: "All Categories" },
    ...categories.map((cat) => ({
      value: cat.toLowerCase(),
      label: cat,
    })),
  ];

  // Build URL query string.
  const buildQuery = useCallback(
    (search: string, f: Filters) => {
      const params = new URLSearchParams();
      if (search.trim()) {
        params.set("search", search.toLowerCase());
      }
      params.set(
        "location",
        f.location.trim() ? f.location.toLowerCase() : DEFAULT_LOCATION
      );
      params.set(
        "category",
        f.category.trim() ? f.category.toLowerCase() : DEFAULT_CATEGORY
      );
      return params.toString();
    },
    []
  );

  // Trigger search.
  const handleSearch = useCallback(() => {
    router.push(`/ads?${buildQuery(searchValue, filters)}`);
    setMobileMenuOpen(false);
  }, [router, buildQuery, searchValue, filters]);

  // Handlers for search input.
  const handleSearchInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchValue(e.target.value);
    },
    []
  );
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        handleSearch();
      }
    },
    [handleSearch]
  );

  // Handlers for filter changes.
  const handleLocationChange = useCallback((location: string) => {
    setFilters((prev) => ({
      ...prev,
      location: location.trim() || DEFAULT_LOCATION,
    }));
  }, []);

  const handleCategoryChange = useCallback((category: string) => {
    setFilters((prev) => ({
      ...prev,
      category: category.trim() || DEFAULT_CATEGORY,
    }));
    router.push(`/ads?category=${category.toLowerCase()}`);
    setMobileMenuOpen(false);
  }, [router]);

  // --------------------------------------------------
  // MOBILE NAVBAR
  // --------------------------------------------------
 const MobileNavbar = () => (
  <div className="md:hidden border-b bg-white">
    <div className="grid grid-cols-3 items-center px-4 py-3 max-w-7xl mx-auto">
      {/* Left: Logo */}
      <div>
        <h1 className="text-lg font-bold">
          <span className="text-gray-700">TRUST</span>{" "}
          <span className="text-blue-600">SELL</span>
        </h1>
      </div>

      {/* Center: Profile (stacked vertically) */}
      <div className="flex flex-col items-center justify-center">
        {currentUser && (
          <>
            <img
              src={currentUser.profilePicture || "/webpicture/default-profile.png"}
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover mb-1"
            />
            <span className="text-xs text-black font-semibold text-center">
              {currentUser.firstName}
            </span>
          </>
        )}
      </div>

      {/* Right: Create Ad + Hamburger (horizontal) */}
      <div className="flex justify-end items-center gap-2">
        <Button
          className="bg-black text-white rounded-lg h-8 px-3 text-xs hover:scale-105 transition duration-200"
          onClick={() => router.push("/post-ad")}
        >
          Create Ad
        </Button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg border"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </div>

    {/* Mobile Expanded Menu */}
    {mobileMenuOpen && (
      <div className="px-4 pb-4 bg-white border-t">
        <div className="flex flex-col gap-3">
          <Dropdown
            options={locationOptions}
            placeholder={
              filters.location !== DEFAULT_LOCATION ? filters.location : "Location"
            }
            value={filters.location !== DEFAULT_LOCATION ? filters.location : ""}
            onChange={handleLocationChange}
            customClass="w-full"
          />
          <SearchBar
            value={searchValue}
            onChange={handleSearchInputChange}
            onKeyDown={handleKeyDown}
            onSearch={handleSearch}
          />
          <Dropdown
            options={categoryOptions}
            placeholder={
              filters.category !== DEFAULT_CATEGORY ? filters.category : "Categories"
            }
            value={filters.category !== DEFAULT_CATEGORY ? filters.category : ""}
            onChange={handleCategoryChange}
            customClass="w-full"
          />
        </div>
      </div>
    )}
  </div>
);


  // --------------------------------------------------
  // DESKTOP NAVBAR
  // --------------------------------------------------
  const DesktopNavbar = () => (
    <div className="hidden md:block">
      <div className="flex items-center justify-between p-3 max-w-7xl mx-auto gap-4">
        <div className="flex items-center">
          <h1 className="text-3xl font-bold hover:scale-105 transition transform duration-200">
            <span className="text-gray-700">TRUST</span>{" "}
            <span className="text-blue-600">SELL</span>
          </h1>
        </div>
        <div className="flex items-center flex-1 gap-2 w-full">
          {/* Location Dropdown */}
          <Dropdown
            options={locationOptions}
            placeholder={
              filters.location !== DEFAULT_LOCATION
                ? filters.location
                : "Location"
            }
            value={
              filters.location !== DEFAULT_LOCATION ? filters.location : ""
            }
            onChange={handleLocationChange}
            customClass="w-32"
          />
          {/* Search Input */}
          <SearchBar
            value={searchValue}
            onChange={handleSearchInputChange}
            onKeyDown={handleKeyDown}
            onSearch={handleSearch}
          />
          {/* Category Dropdown */}
          <Dropdown
            options={categoryOptions}
            placeholder={
              filters.category !== DEFAULT_CATEGORY
                ? filters.category
                : "Categories"
            }
            value={
              filters.category !== DEFAULT_CATEGORY ? filters.category : ""
            }
            onChange={handleCategoryChange}
            customClass="w-40"
          />
        </div>
        <div className="flex items-center gap-4">
                  {currentUser && (
                    <div className="flex items-center gap-2">
                      <img
                        src={currentUser.profilePicture || "/webpicture/default-profile.png"}
                        alt="Profile"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-black font-semibold">{currentUser.firstName}</span>
                    </div>
                  )}
                  <Button
                    className="bg-black text-white rounded-xl h-10 px-4 hover:scale-105 transition duration-200"
                    onClick={() => router.push("/post-ad")}
                  >
                    Create Ad
                  </Button>
                  </div>
      </div>
      {/* Horizontal Categories Bar */}
      <div className="border-t border-b border-gray-300 bg-gray-50 py-3">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-2">
            {["All Categories", ...categories]
              .slice(0, 7)
              .map((cat) => (
                <button
                  key={cat}
                  onClick={() =>
                    handleCategoryChange(
                      cat === "All Categories" ? DEFAULT_CATEGORY : cat
                    )
                  }
                  className="whitespace-nowrap px-5 py-2 rounded-lg text-sm font-medium text-gray-800 transition-all duration-200 hover:bg-blue-100 hover:text-blue-600 hover:shadow-lg hover:-translate-y-1"
                >
                  {cat}
                </button>
              ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {["All Categories", ...categories]
              .slice(7)
              .map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className="whitespace-nowrap px-5 py-2 rounded-lg text-sm font-medium text-gray-800 transition-all duration-200 hover:bg-blue-100 hover:text-blue-600 hover:shadow-lg hover:-translate-y-1"
                >
                  {cat}
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );

  // --------------------------------------------------
  // FINAL RETURN (Merge Mobile & Desktop Navbar)
  // --------------------------------------------------
  return (
    <>
      <MobileNavbar />
      <DesktopNavbar />
    </>
  );
}
