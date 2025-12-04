import React from "react";

const reasons = [
  {
    title: "Fine Dining Ambience",
    text: "Elegant interiors, cozy lighting and comfortable seating.",
  },
  {
    title: "Fresh Ingredients",
    text: "We use handpicked, locally sourced produce and spices.",
  },
  {
    title: "Exceptional Service",
    text: "Friendly staff committed to making your experience special.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Why Choose Us</h2>
        <p className="text-center text-gray-600 mb-10">
          A perfect blend of taste, ambience and hospitality.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow-sm p-6 text-center"
            >
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
