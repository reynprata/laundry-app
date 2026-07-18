import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menu = [
    { name: "Home", href: "#home" },
    { name: "Layanan", href: "#services" },
    { name: "Harga", href: "#pricing" },
    { name: "Testimoni", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">

      {/* Container */}
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 flex-shrink-0"
          >
            <span className="text-3xl">🧺</span>

            <h1 className="text-2xl lg:text-3xl font-bold text-sky-600">
              LaundryKu
            </h1>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8 xl:gap-10 font-medium text-gray-700">

            {menu.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="hover:text-sky-600 transition"
                >
                  {item.name}
                </a>
              </li>
            ))}

          </ul>

          {/* Desktop Button */}
          <a
            href="#contact"
            className="hidden lg:inline-flex bg-sky-600 text-white px-7 py-3 rounded-full font-semibold hover:bg-sky-700 transition shadow-lg"
          >
            Order Sekarang
          </a>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <div
        className={`lg:hidden bg-white border-t transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6">

          <ul className="flex flex-col gap-5">

            {menu.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg hover:text-sky-600 transition"
                >
                  {item.name}
                </a>
              </li>
            ))}

          </ul>

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-8 block w-full text-center bg-sky-600 text-white py-3 rounded-full font-semibold hover:bg-sky-700 transition"
          >
            Order Sekarang
          </a>

        </div>
      </div>

    </nav>
  );
}

export default Navbar;