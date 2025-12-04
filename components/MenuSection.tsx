const menuItems = [
  {
    category: "Starters",
    name: "bread-barrel",
    price: "₹180",
    desc: "Freshly baked bread served warm.",
    img: "/assets/img/menu/bread-barrel.jpg",
  },
  {
    category: "Starters",
    name: "caesar",
    price: "₹230",
    desc: "Crispy lettuce with classic Caesar dressing.",
    img: "/assets/img/menu/caesar.jpg",
  },
  {
    category: "Desserts",
    name: "cake",
    price: "₹200",
    desc: "Soft layered cake with rich cream.",
    img: "/assets/img/menu/cake.jpg",
  },
  {
    category: "Healthy",
    name: "greek-salad",
    price: "₹250",
    desc: "Healthy mix of veggies with feta cheese.",
    img: "/assets/img/menu/greek-salad.jpg",
  },
  {
    category: "Main Course",
    name: "lobster-bisque",
    price: "₹550",
    desc: "Creamy soup with rich lobster flavor.",
    img: "/assets/img/menu/lobster-bisque.jpg",
  },
  {
    category: "Main Course",
    name: "lobster-roll",
    price: "₹600",
    desc: "Buttered roll filled with tender lobster meat.",
    img: "/assets/img/menu/lobster-roll.jpg",
  },
  {
    category: "Starters",
    name: "mozzarella",
    price: "₹240",
    desc: "Fresh mozzarella drizzled with balsamic glaze.",
    img: "/assets/img/menu/mozzarella.jpg",
  },
  {
    category: "Healthy",
    name: "spinach-salad",
    price: "₹210",
    desc: "Colorful salad bowl with fresh vegetables.",
    img: "/assets/img/menu/spinach-salad.jpg",
  },
  {
    category: "Main Course",
    name: "tuscan-grilled",
    price: "₹480",
    desc: "Grilled chicken with Tuscan seasoning.",
    img: "/assets/img/menu/tuscan-grilled.jpg",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Our Menu</h2>
        <p className="text-center text-gray-600 mb-8">
          Explore our selection of starters, mains and desserts.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {menuItems.map((item) => (
            <div key={item.name} className="flex gap-4 items-start border-b pb-4">
              <img
                src={item.img}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-md shadow-md"
              />

              <div className="flex-1">
                <p className="text-xs uppercase text-yellow-600 font-semibold">
                  {item.category}
                </p>
                <h3 className="font-semibold text-lg capitalize">
                  {item.name.replace("-", " ")}
                </h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>

              <span className="text-yellow-500 font-bold text-lg">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
