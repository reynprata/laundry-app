import pricing from "../data/pricing.jsx";

function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 bg-sky-50"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-sky-600 font-semibold uppercase">
            Harga
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Paket Laundry
          </h2>

          <p className="text-gray-500 mt-4">
            Pilih paket yang sesuai dengan kebutuhan Anda.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {pricing.map((item, index) => (

            <div
              key={index}
              className={`rounded-3xl p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                item.popular
                  ? "bg-sky-600 text-white scale-105"
                  : "bg-white"
              }`}
            >

              {item.popular && (
                <span className="bg-yellow-400 text-black text-sm px-4 py-1 rounded-full font-semibold">
                  ⭐ Paling Populer
                </span>
              )}

              <h3 className="text-3xl font-bold mt-5">
                {item.title}
              </h3>

              <div className="mt-4">

                <span className="text-5xl font-bold">
                  {item.price}
                </span>

                <span>/Kg</span>

              </div>

              <ul className="mt-8 space-y-3">

                {item.features.map((feature, i) => (

                  <li key={i}>
                    ✔ {feature}
                  </li>

                ))}

              </ul>

              <button
                className={`mt-10 w-full py-3 rounded-xl font-semibold transition ${
                  item.popular
                    ? "bg-white text-sky-600 hover:bg-gray-100"
                    : "bg-sky-600 text-white hover:bg-sky-700"
                }`}
              >
                Pilih Paket
              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Pricing;