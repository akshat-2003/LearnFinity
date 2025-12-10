import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Logo from "../../images/logo.png";

const slides = [
  {
    title: "Welcome to LearnHub",
    text: "An innovative EdTech platform offering high-quality courses and interactive learning tools for all.",
    image: Logo,
  },
  {
    title: "Expand Your Knowledge",
    text: "Learn from top instructors and get certified in various fields with engaging video lessons.",
    image: Logo,
  },
  {
    title: "Interactive Learning",
    text: "Enjoy quizzes, coding challenges, and AI-driven feedback to improve your skills efficiently.",
    image: Logo,
  },
];

function HomePage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-white px-6 py-12">
      <div className="w-full max-w-5xl">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="rounded-lg overflow-hidden"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white flex flex-col md:flex-row w-full p-8 min-h-[500px] rounded-lg">
                <div className="md:w-1/2 flex justify-center">
                  <img
                    src={slide.image}
                    alt="EdTech"
                    className="rounded-lg w-full md:w-[95%] object-cover"
                  />
                </div>

                {/* Right Side - Title & Text */}
                <div className="md:w-1/2 flex flex-col justify-center p-8">
                  <h2 className="text-4xl font-bold text-orange-500 mb-6">
                    {slide.title}
                  </h2>
                  <p className="text-gray-700 text-xl leading-relaxed">
                    {slide.text}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default HomePage;