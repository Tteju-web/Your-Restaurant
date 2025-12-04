import React from "react";

const reviews = [
  {
    name: "Amit Sharma",
    text: "Excellent food, cozy ambience and very friendly staff.",
  },
  {
    name: "Sneha Patel",
    text: "Perfect place for a date night. Loved the desserts!",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">
          What Our Guests Say
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-gray-600 italic">“{r.text}”</p>
              <p className="mt-4 font-semibold">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
