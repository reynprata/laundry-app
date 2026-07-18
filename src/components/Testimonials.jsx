import { FaStar } from "react-icons/fa";
import testimonials from "../data/testimonials.jsx";

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-sky-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-sky-600 font-semibold uppercase">
            Testimoni
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Apa Kata Pelanggan?
          </h2>

          <p className="text-gray-500 mt-4">
            Kepuasan pelanggan adalah prioritas utama kami.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
            >

              <div className="flex text-yellow-400 gap-1 mb-5">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="text-gray-600 italic">
                "{item.review}"
              </p>

              <h4 className="mt-6 font-bold text-lg">
                {item.name}
              </h4>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;