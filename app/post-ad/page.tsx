"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Webcam from "react-webcam";
import QRCode from "react-qr-code";
import Footer from "../components/Dashboard/Footer";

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

export default function PostAdPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [brand, setBrand] = useState("");
  const [usage, setUsage] = useState("");
  const [warranty, setWarranty] = useState("");
  const [imagePreview, setImagePreview] = useState<string>("");
  const [showCamera, setShowCamera] = useState(false);
  const [showQr, setShowQr] = useState(false);

  const webcamRef = useRef<Webcam>(null);
  const router = useRouter();

  const handleCapture = () => {
    const screenshot = webcamRef.current?.getScreenshot();
    if (screenshot) {
      setImagePreview(screenshot);
      setShowCamera(false);
      setShowQr(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!imagePreview) {
      alert("Please capture a product image!");
      return;
    }

    const newAd = {
      title,
      description,
      price,
      location,
      category,
      condition,
      brand,
      usage,
      warranty,
      imageUrl: imagePreview,
    };

    const ads = JSON.parse(localStorage.getItem("ads") || "[]");
    ads.push(newAd);
    localStorage.setItem("ads", JSON.stringify(ads));

    alert("Ad submitted successfully!");

    // Reset all fields
    setTitle("");
    setDescription("");
    setPrice("");
    setLocation("");
    setCategory("");
    setCondition("");
    setBrand("");
    setUsage("");
    setWarranty("");
    setImagePreview("");
    setShowCamera(false);
    setShowQr(false);

    // Automatically move to the dashboard page
    router.push("/dashboard");
  };

  // Generate mobile upload URL dynamically
  const mobileUploadUrl = typeof window !== "undefined"
    ? `${window.location.origin}/mobile-upload`
    : "";

  return (
    <div>
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Post New Ad</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Product Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
            required
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
            required
          >
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Used">Used</option>
          </select>

          <input
            type="text"
            placeholder="Brand (Optional)"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
          />

          <select
            value={usage}
            onChange={(e) => setUsage(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
          >
            <option value="">Usage</option>
            <option value="Never Used">Never Used</option>
            <option value="Used for 1-6 months">Used for 1-6 months</option>
            <option value="Used for 6-12 months">Used for 6-12 months</option>
            <option value="Used for 1-2 years">Used for 1-2 years</option>
            <option value="Used for more than 2 years">
              Used for more than 2 years
            </option>
          </select>

          <select
            value={warranty}
            onChange={(e) => setWarranty(e.target.value)}
            className="border p-3 rounded-lg hover:shadow-md transition transform hover:scale-105 duration-200"
          >
            <option value="">Warranty</option>
            <option value="No Warranty">No Warranty</option>
            <option value="Warranty Available">Warranty Available</option>
          </select>

          {/* Image Capture Section */}
          {!imagePreview && !showCamera && (
            <button
              type="button"
              onClick={() => setShowCamera(true)}
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition transform hover:scale-105"
            >
              Upload Picture
            </button>
          )}

          {showCamera && (
            <div className="border p-3 rounded-lg">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{ facingMode: "environment" }}
                className="w-full h-64 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={handleCapture}
                className="bg-green-600 text-white px-4 py-2 mt-2 rounded-lg hover:bg-green-700 transition transform hover:scale-105"
              >
                Capture Photo
              </button>
            </div>
          )}

          {/* Option to use Mobile Camera via QR Code */}
          {!showCamera && !imagePreview && (
            <div className="mt-2 text-center">
              <button
                type="button"
                onClick={() => setShowQr(!showQr)}
                className="text-blue-600 underline"
              >
                Use Another Camera
              </button>
            </div>
          )}

          {showQr && (
            <div className="mt-2 flex flex-col items-center">
              <p className="mb-2">
                Scan this QR code with your mobile device to use the camera
                there:
              </p>
              {mobileUploadUrl && <QRCode value={mobileUploadUrl} size={128} />}
            </div>
          )}

          {imagePreview && (
            <div className="flex flex-col items-center">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-64 object-cover rounded-lg transition transform hover:scale-105 duration-200"
              />
              <button
                type="button"
                onClick={() => {
                  setImagePreview("");
                  setShowCamera(true);
                }}
                className="bg-yellow-600 text-white px-4 py-2 mt-2 rounded-lg hover:bg-yellow-700 transition transform hover:scale-105"
              >
                Retake Picture
              </button>
            </div>
          )}

          <button
            type="submit"
            className="bg-black text-white py-3 rounded-lg hover:bg-blue-700 transition transform hover:scale-105 duration-200"
          >
            Post Ad
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
}
