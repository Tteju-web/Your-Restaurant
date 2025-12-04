import React from "react";

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <img
            src="/assets/img/about.jpg" // Restaurantly about image
            alt="About our restaurant"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">About Our Restaurant</h2>
          <p className="text-gray-600 mb-4">
            We serve handcrafted dishes made from fresh ingredients in a warm
            and welcoming atmosphere. Whether it&apos;s a family dinner, a date
            night, or a celebration, we aim to make every visit memorable.
          </p>
          <p className="text-gray-600">
            Inspired by traditional recipes and modern flavours, our chefs bring
            you a curated menu with seasonal specials, signature dishes and
            delightful desserts.
          </p>
        </div>
      </div>
    </section>
  );
}
