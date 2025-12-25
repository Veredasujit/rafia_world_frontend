import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { MdKeyboardArrowRight } from "react-icons/md";

const Carsouel = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <div className="w-full">
      {/* Slider */}
      <Slider ref={sliderRef} {...settings}>
        {slides.map((d) => (
          <div key={d.id} className="px-2">
            <div className="relative group overflow-hidden rounded-lg">
              
              {/* Image */}
              <img
                src={d.img}
                alt={d.title}
                className="w-full h-64 object-cover rounded-lg
                           transition-transform duration-500
                           group-hover:scale-110"
              />

              {/* Dark overlay */}
              <div
                className="absolute inset-0 bg-black/40 opacity-0
                           transition-opacity duration-500
                           group-hover:opacity-100"
              />

              {/* Text */}
              <div
                className="absolute bottom-6 left-6 text-white
                           translate-y-4 opacity-0
                           transition-all duration-500
                           group-hover:translate-y-0
                           group-hover:opacity-100"
              >
                <h1 className="text-xl font-bold">{d.title}</h1>
                <span className="text-sm">{d.title2}</span>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Manual Right Arrow */}
      <button
        onClick={() => sliderRef.current.slickNext()}
        className="rounded-full w-16 h-16 mt-6 shadow-md shadow-gray-300
                   mx-auto flex items-center justify-center text-4xl
                   transition-all duration-300
                   hover:bg-black hover:text-white hover:scale-110"
      >
        <MdKeyboardArrowRight />
      </button>
    </div>
  );
};

const slides = [
  { id: 1, img: "./p1.png", title: "Jumbo Bags", title2: "Starting from $100" },
  { id: 2, img: "./p2.png", title: "Jumbo Bags", title2: "Starting from $90" },
  { id: 3, img: "./p3.png", title: "Jumbo Bags", title2: "Starting from $99" },
  { id: 4, img: "./p4.png", title: "Jumbo Bags", title2: "Starting from $89" },
  { id: 5, img: "./p1.png", title: "Jumbo Bags", title2: "Starting from $91" },
  { id: 6, img: "./p2.png", title: "Jumbo Bags", title2: "Starting from $97" },
  { id: 7, img: "./p3.png", title: "Jumbo Bags", title2: "Starting from $95" },
  { id: 8, img: "./p4.png", title: "Jumbo Bags", title2: "Starting from $92" },
];

export default Carsouel;
