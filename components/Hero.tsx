import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-[80vh] flex items-center justify-center text-white"
    >
      <div className="absolute inset-0">
        {/* apna Restaurantly hero image path yahan do */}
        <img
          src="/assets/img/hero-bg.jpg"
          alt="Restaurant hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative max-w-4xl text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
          Welcome to <span className="text-yellow-400">Your Restaurant</span>
        </h1>
        <p className="mt-4 text-lg text-gray-200">
          Fine dining experience with authentic flavours, cozy ambience and
          delightful service.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#menu"
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-full"
          >
            View Menu
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-white rounded-full hover:bg-white hover:text-black font-semibold"
          >
            Book a Table
          </a>
        </div>
      </div>
    </section>
  );
}
