import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-sky-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-sky-600 font-semibold uppercase">
            Kontak
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Hubungi Kami
          </h2>

          <p className="text-gray-500 mt-4">
            Kami siap membantu kebutuhan laundry Anda.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10 mt-16">

          {/* Informasi */}

          <div className="bg-white rounded-3xl shadow-lg p-10">

            <div className="flex items-start gap-5 mb-8">

              <FaMapMarkerAlt
                size={28}
                className="text-sky-600"
              />

              <div>
                <h3 className="font-bold text-xl">
                  Alamat
                </h3>

                <p className="text-gray-600">
                  Jl. Contoh No.123, Jakarta Utara
                </p>

              </div>

            </div>

            <div className="flex items-start gap-5 mb-8">

              <FaPhoneAlt
                size={24}
                className="text-sky-600"
              />

              <div>

                <h3 className="font-bold text-xl">
                  WhatsApp
                </h3>

                <p className="text-gray-600">
                  +62 812-3456-7890
                </p>

              </div>

            </div>

            <div className="flex items-start gap-5 mb-8">

              <FaEnvelope
                size={24}
                className="text-sky-600"
              />

              <div>

                <h3 className="font-bold text-xl">
                  Email
                </h3>

                <p className="text-gray-600">
                  laundryku@email.com
                </p>

              </div>

            </div>

            <div className="flex items-start gap-5">

              <FaClock
                size={24}
                className="text-sky-600"
              />

              <div>

                <h3 className="font-bold text-xl">
                  Jam Operasional
                </h3>

                <p className="text-gray-600">
                  Senin - Minggu
                  <br />
                  08.00 - 21.00
                </p>

              </div>

            </div>

          </div>

          {/* Google Maps */}

          <div className="rounded-3xl overflow-hidden shadow-lg">

            <iframe
              title="Google Maps"
              src="https://www.google.com/maps?q=Monas,Jakarta&output=embed"
              width="100%"
              height="100%"
              className="min-h-[500px]"
              loading="lazy"
            />

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;