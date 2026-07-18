import {
  FaTshirt,
  FaShoePrints,
  FaBolt,
  FaPumpSoap,
} from "react-icons/fa";
import { MdOutlineBedroomChild } from "react-icons/md";
import { GiTowel } from "react-icons/gi";
import services from "../data/services.jsx";

function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-white"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-sky-600 font-semibold uppercase">
            Layanan
          </p>

          <h2 className="text-4xl font-bold text-gray-800 mt-2">
            Layanan Kami
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Kami menyediakan berbagai layanan laundry untuk
            memenuhi kebutuhan Anda dengan kualitas terbaik.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >

              <div className="text-sky-600 mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-4">
                {service.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;