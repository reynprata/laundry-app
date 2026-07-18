import {
  FaClock,
  FaTruck,
  FaGem,
  FaShieldAlt,
} from "react-icons/fa";

const reasons = [
  {
    icon: <FaClock size={45} />,
    title: "Proses Cepat",
    desc: "Laundry selesai tepat waktu dengan layanan express.",
  },
  {
    icon: <FaTruck size={45} />,
    title: "Antar Jemput",
    desc: "Gratis antar jemput untuk area tertentu.",
  },
  {
    icon: <FaGem size={45} />,
    title: "Kualitas Premium",
    desc: "Menggunakan deterjen dan pewangi berkualitas.",
  },
  {
    icon: <FaShieldAlt size={45} />,
    title: "Garansi",
    desc: "Kami menjaga pakaian tetap aman dan bersih.",
  },
];

function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-sky-600 font-semibold uppercase">
            Keunggulan
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Kenapa Memilih Kami?
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Kami selalu mengutamakan kualitas layanan,
            ketepatan waktu, dan kepuasan pelanggan.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {reasons.map((item, index) => (

            <div
              key={index}
              className="text-center p-8 rounded-2xl shadow-md hover:shadow-xl transition hover:-translate-y-2"
            >

              <div className="w-20 h-20 mx-auto rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
                {item.icon}
              </div>

              <h3 className="mt-6 text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;