"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Link from "next/link";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";

// Data for each poster slide
const sliderData = [
  { image: "/webpicture/poster1.png", link: "/login" },
  { image: "/webpicture/poster2.png", link: "/post-ad" },
  { image: "/webpicture/poster3.png", link: "/ads" },
];

const PosterSlider = () => {
  return (
    <section className="w-full py-12 bg-white">
      {/* Responsive container to center content */}
      <div className="max-w-7xl mx-auto px-4 md:px-16">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          loop={true}
          className="w-full"
        >
          {sliderData.map((slide, index) => (
            <SwiperSlide key={index}>
              <Link href={slide.link}>
                <img
                  src={slide.image}
                  alt={`Poster ${index + 1}`}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default PosterSlider;
