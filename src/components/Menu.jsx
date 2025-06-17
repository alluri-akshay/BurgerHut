import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import MenuCard from "./MenuCard";

const menuItems = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    description: "Juicy beef patty, melted cheese, fresh lettuce, and tomatoes.",
    price: 100,
    image: "/images/burger1.jpg",
  },
  {
    id: 2,
    name: "BBQ Bacon Burger",
    description: "Grilled to perfection with smoky BBQ sauce and crispy bacon.",
    price: 90,
    image: "/images/burger2.jpg",
  },
  {
    id: 3,
    name: "Spicy Jalapeño Burger",
    description: "Kick it up a notch with jalapeños and chipotle mayo.",
    price: 120,
    image: "/images/burger3.jpg",
  },
  {
    id: 4,
    name: "Double Beef Supreme",
    description: "Double the beef, double the satisfaction.",
    price: 150,
    image: "/images/burger4.jpg",
  },
  {
    id: 5,
    name: "Cheese Overload",
    description: "Triple cheese layer with crispy bun.",
    price: 80,
    image: "/images/burger5.jpg",
  },
  {
    id: 6,
    name: "Mushroom Melt",
    description: "Sautéed mushrooms with melted swiss cheese.",
    price: 60,
    image: "/images/burger6.jpg",
  },
];

const Menu = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      current.scrollBy({
        left: direction === "left" ? -320 : 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="menu"
      className="bg-[#0b1120] py-20 px-4 sm:px-6 md:px-12 lg:px-20 text-white overflow-x-hidden"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4">
          Our Menu
        </h2>
        <p className="text-gray-300 text-lg">
          Handcrafted burgers made fresh with love!
        </p>
      </div>

      <div className="relative max-w-full">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20 bg-yellow-400 text-[#0f172a] p-3 rounded-full hover:bg-yellow-300 transition shadow-md hidden sm:flex"
        >
          <FaChevronLeft />
        </button>

        {/* Scrollable Menu */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth px-2 sm:px-4 md:px-6 lg:px-8 scrollbar-hide"
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="min-w-[260px] sm:min-w-[300px] md:min-w-[320px] scroll-snap-align-start"
            >
              <MenuCard item={item} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 z-20 bg-yellow-400 text-[#0f172a] p-3 rounded-full hover:bg-yellow-300 transition shadow-md hidden sm:flex"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default Menu;
