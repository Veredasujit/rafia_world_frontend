import { NavLink } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Category = () => {
  // 👉 custom arrows (same file)
  const NextArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-10
                 bg-white shadow-lg rounded-full w-10 h-10
                 flex items-center justify-center
                 hover:bg-black hover:text-white transition"
    >
      ❯
    </button>
  );

  const PrevArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-10
                 bg-white shadow-lg rounded-full w-10 h-10
                 flex items-center justify-center
                 hover:bg-black hover:text-white transition"
    >
      ❮
    </button>
  );

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    slidesToShow: 7,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,

    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 6 } },
      { breakpoint: 1024, settings: { slidesToShow: 5 } },
      { breakpoint: 768, settings: { slidesToShow: 4 } },
      { breakpoint: 640, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <div className="w-full py-10">
      <div className="relative max-w-7xl mx-auto px-6">
        <h1 className="text-center text-2xl md:text-3xl font-semibold mb-8">
          Categories
        </h1>

        <Slider {...settings}>
          {categorypng.map((c) => (
            <NavLink to={c.url || "#"} key={c.id}>
              <div className="flex flex-col items-center gap-2 px-2 mt-1">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full
                                shadow-md shadow-gray-300
                                flex items-center justify-center
                                hover:ring-2 hover:ring-black transition">
                  <img src={c.img} alt={c.title} className="w-8 md:w-10" />
                </div>
                <span className="text-sm md:text-base font-medium text-center">
                  {c.title}
                </span>
              </div>
            </NavLink>
          ))}
        </Slider>
      </div>
    </div>
  );
};

const categorypng = [
  { id: 11, title: "Fabric", img: "/CategoryImg/cat6.svg", url: "/fabric" },
  { id: 12, title: "Linear", img: "/CategoryImg/cat2.svg", url: "/liner" },
  { id: 13, title: "PP Woven Bags", img: "/CategoryImg/cat3.svg", url: "/ppwoven" },
  { id: 14, title: "Box Bag", img: "/CategoryImg/cat4.svg",url:"boxbag" },
  { id: 15, title: "Carry Bag", img: "/CategoryImg/cat5.svg", url: "/carrybag" },
  { id: 16, title: "Tarpaulin", img: "/CategoryImg/cat8.svg", url: "/tarpaulin" },
  { id: 17, title: "Jumbo Bags", img: "/CategoryImg/cat7.svg", url: "/jumbobag" },
];

export default Category;
