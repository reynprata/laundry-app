import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">

        {/* Brand */}

        <div>

          <h2 className="text-3xl font-bold text-sky-400">
            LaundryKu
          </h2>

          <p className="mt-5 text-gray-300 leading-7">
            Laundry profesional dengan layanan cepat,
            bersih, wangi, dan terpercaya.
          </p>

          <div className="flex gap-4 mt-8">

            <a
              href="#"
              className="hover:text-sky-400 transition"
            >
              <FaFacebook size={25} />
            </a>

            <a
              href="#"
              className="hover:text-pink-400 transition"
            >
              <FaInstagram size={25} />
            </a>

            <a
              href="https://wa.me/6281234567890"
              className="hover:text-green-400 transition"
            >
              <FaWhatsapp size={25} />
            </a>

          </div>

        </div>

        {/* Menu */}

        <div>

          <h3 className="text-2xl font-semibold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-4">

            <li>
              <a href="#home" className="hover:text-sky-400">
                Home
              </a>
            </li>

            <li>
              <a href="#services" className="hover:text-sky-400">
                Layanan
              </a>
            </li>

            <li>
              <a href="#pricing" className="hover:text-sky-400">
                Harga
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-sky-400">
                Kontak
              </a>
            </li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h3 className="text-2xl font-semibold mb-6">
            Kontak
          </h3>

          <div className="space-y-5">

            <div className="flex gap-3">

              <FaMapMarkerAlt className="mt-1 text-sky-400"/>

              <p>
                Jakarta Utara
              </p>

            </div>

            <div className="flex gap-3">

              <FaPhone className="mt-1 text-sky-400"/>

              <p>
                +62 812-3456-7890
              </p>

            </div>

            <div className="flex gap-3">

              <FaEnvelope className="mt-1 text-sky-400"/>

              <p>
                info@laundryku.com
              </p>

            </div>

          </div>

        </div>

      </div>

      <div className="border-t border-slate-700">

        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-gray-400">

          © {year} LaundryKu. All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}

export default Footer;