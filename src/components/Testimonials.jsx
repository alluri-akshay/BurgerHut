import React, { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
const testimonials = [
  {
    name: "Vinay Kumar",
    image: "/images/customers/customer-1.jpg",
    quote:
      "The burgers here are absolutely amazing! Fresh, juicy, and packed with flavor. Highly recommend!",
  },
  {
    name: "Sneha Verma",
    image: "/images/customers/customer-2.jpg",
    quote:
      "Loved the quick service and delicious options. My go-to place for comfort food!",
  },
  {
    name: "Rohan Mehta",
    image: "/images/customers/customer-3.jpg",
    quote:
      "Incredible taste and a vibrant vibe! Burger Hut is my weekend ritual now.",
  },
  {
    name: "Ananya Singh",
    image: "/images/customers/customer-4.jpg",
    quote:
      "I’m a huge foodie and this place is top-notch. Great service and heavenly burgers!",
  },
];


const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setCurrent(prev => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, [paused]);
  const review = testimonials[current];
  return (
    <section id="testimonials" className="section shell reviews">
      <div className="section-heading">
        <div><h2>Good words from good people.</h2></div>
        <p>Real words from our satisfied customers.</p>
      </div>
      <div className="review-panel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <div className="review-person"><img src={review.image} alt="" loading="lazy" /><div><strong>{review.name}</strong><span className="stars" aria-label="5 stars">★★★★★</span></div></div>
        <blockquote>“{review.quote}”</blockquote>
        <div className="review-controls">
          <span>{current + 1} / {testimonials.length}</span>
          <button className="icon-button" aria-label="Previous testimonial" onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}><FiArrowLeft /></button>
          <button className="icon-button" aria-label="Next testimonial" onClick={() => setCurrent((current + 1) % testimonials.length)}><FiArrowRight /></button>
        </div>
      </div>
    </section>
  );
};
export default Testimonials;

