import React from "react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-[#0c0b09] text-white">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
        
        {/* LEFT SIDE – CONTACT INFO */}
        <div>
          <h2 className="text-4xl font-bold mb-4 text-[#cda45e]">Contact & Location</h2>
          <p className="text-gray-300 mb-2">123, KIIT Road, Bhubaneswar, Odisha</p>
          <p className="text-gray-300 mb-2">Phone: +91 98765 43210</p>
          <p className="text-gray-300 mb-2">Email: info@yourrestaurant.com</p>

          <p className="text-gray-300 mt-4">
            Opening Hours: Mon – Sun, <span className="text-[#cda45e]">11:00 AM – 11:00 PM</span>
          </p>
        </div>

        {/* RIGHT SIDE – BOOK A TABLE FORM */}
        <div>
          <h3 className="text-2xl font-semibold mb-6 text-[#cda45e]">
            Book a Table
          </h3>

          <form className="space-y-4">
            
            {/* INPUT STYLE */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 bg-[#1f1e1b] text-white placeholder-gray-400 
              border border-[#3a3730] rounded outline-none 
              focus:border-[#cda45e] focus:ring-1 focus:ring-[#cda45e] transition"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 bg-[#1f1e1b] text-white placeholder-gray-400 
              border border-[#3a3730] rounded outline-none
              focus:border-[#cda45e] focus:ring-1 focus:ring-[#cda45e] transition"
            />

            <input
              type="text"
              placeholder="Phone"
              className="w-full p-4 bg-[#1f1e1b] text-white placeholder-gray-400 
              border border-[#3a3730] rounded outline-none 
              focus:border-[#cda45e] focus:ring-1 focus:ring-[#cda45e] transition"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="date"
                className="p-4 bg-[#1f1e1b] text-white placeholder-gray-400 
                border border-[#3a3730] rounded outline-none
                focus:border-[#cda45e] focus:ring-1 focus:ring-[#cda45e] transition"
              />

              <input
                type="time"
                className="p-4 bg-[#1f1e1b] text-white placeholder-gray-400 
                border border-[#3a3730] rounded outline-none
                focus:border-[#cda45e] focus:ring-1 focus:ring-[#cda45e] transition"
              />
            </div>

            <input
              type="number"
              min={1}
              placeholder="No. of guests"
              className="w-full p-4 bg-[#1f1e1b] text-white placeholder-gray-400 
              border border-[#3a3730] rounded outline-none
              focus:border-[#cda45e] focus:ring-1 focus:ring-[#cda45e] transition"
            />

            <textarea
              placeholder="Message / special request"
              className="w-full p-4 bg-[#1f1e1b] text-white placeholder-gray-400 
              border border-[#3a3730] rounded h-28 outline-none
              focus:border-[#cda45e] focus:ring-1 focus:ring-[#cda45e] transition"
            />

            <button
              type="submit"
              className="w-full py-3 bg-[#cda45e] text-black font-semibold rounded-lg
              transition hover:bg-[#d8b06c]"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
