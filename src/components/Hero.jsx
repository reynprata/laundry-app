import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-r from-sky-50 via-white to-sky-100 flex items-center pt-24"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sky-600 font-semibold mb-3">
            Laundry Terpercaya #1
          </p>

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-gray-800">
            Laundry Bersih,
            <br />
            Cepat &
            <span className="text-sky-600"> Terpercaya</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-8">
            Kami melayani cuci kiloan, satuan, sepatu,
            karpet, boneka, hingga layanan express
            dengan kualitas terbaik dan harga terjangkau.
          </p>

          {/* Button */}
          <div className="mt-8 flex gap-4 flex-wrap">

            <button className="bg-sky-600 text-white px-7 py-3 rounded-full font-semibold shadow-lg hover:bg-sky-700 hover:scale-105 transition duration-300 flex items-center gap-2">
              Order Sekarang
              <FaArrowRight />
            </button>

            <button className="border border-sky-600 text-sky-600 px-7 py-3 rounded-full font-semibold hover:bg-sky-600 hover:text-white transition duration-300">
              Lihat Harga
            </button>

          </div>

          {/* Statistik */}
          <div className="grid grid-cols-3 gap-8 mt-14">

            <div>
              <h3 className="text-3xl font-bold text-sky-600">
                5000+
              </h3>
              <p className="text-gray-600">
                Pelanggan
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-sky-600">
                10+
              </h3>
              <p className="text-gray-600">
                Tahun
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-sky-600">
                4.9★
              </h3>
              <p className="text-gray-600">
                Rating
              </p>
            </div>

          </div>

        </motion.div>

        {/* Image */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=700"
            alt="Laundry"
            className="rounded-3xl shadow-2xl w-full max-w-lg"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;