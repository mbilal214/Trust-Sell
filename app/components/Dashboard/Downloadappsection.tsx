"use client";

import Image from "next/image";

const DownloadAppSection = () => {
  return (
    <div className="w-full bg-blue-100">
      <section className="max-w-7xl mx-auto px-4 md:px-16 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Content */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Try TheTrust Sell App
            </h2>
            <p className="text-gray-600 text-base md:text-lg mb-4">
              Your shop now runs on your phone!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              {/* Google Play Button */}
              <a
                href="#"
                className="flex items-center bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-800 transition"
              >
                <img
                  src="/webpicture/play.png"
                  alt="Google Play"
                  className="w-6 h-6 mr-3"
                />
                <span className="text-sm leading-tight">
                  Available on Android <br />
                  <strong>Google Play</strong>
                </span>
              </a>

              {/* Apple Store Button */}
              <a
                href="#"
                className="flex items-center bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-800 transition"
              >
                <img
                  src="/webpicture/apple.png"
                  alt="Apple Store"
                  className="w-6 h-6 mr-3"
                />
                <span className="text-sm leading-tight">
                  Available on Mac also <br />
                  <strong>Apple Store</strong>
                </span>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src="/webpicture/app.png"
              alt="Download App"
              width={500}
              height={400}
              className="object-contain w-full h-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default DownloadAppSection;
