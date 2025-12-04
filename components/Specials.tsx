import React from "react";

const specials = [
  {
    name: "Chef's Signature Platter",
    desc: "A curated mix of our best starters to share.",
    img: "/assets/img/specials-1.png",
  },
  {
    name: "Weekend Seafood Special",
    desc: "Fresh catch of the day cooked to perfection.",
    img: "/assets/img/specials-2.png",
  },
  {
    name: "Italian Herb Chicken",
    desc: "Juicy grilled chicken infused with Italian herbs.",
    img: "/assets/img/specials-3.png",
  },
  {
    name: "Spicy Fusion Noodles",
    desc: "A bold fusion of Asian spices and fresh veggies.",
    img: "/assets/img/specials-4.png",
  },
  {
    name: "Chocolate Dream Dessert",
    desc: "A rich chocolate treat served with vanilla cream.",
    img: "/assets/img/specials-5.png",
  },
];

export default function Specials() {
  return (
    <section id="specials" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">
          Today&apos;s Specials
        </h2>
        <p className="text-center text-gray-600 mb-10">
          Limited-time dishes crafted by our head chef.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {specials.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col md:flex-row"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full md:w-1/3 h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
