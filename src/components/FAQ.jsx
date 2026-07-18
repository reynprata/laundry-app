import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import faq from "../data/faq";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-sky-600 font-semibold uppercase">
            FAQ
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Pertanyaan yang Sering Diajukan
          </h2>

          <p className="text-gray-500 mt-4">
            Temukan jawaban atas pertanyaan yang paling sering ditanyakan pelanggan.
          </p>
        </div>

        <div className="space-y-4">

          {faq.map((item, index) => (

            <div
              key={index}
              className="border rounded-xl shadow-sm overflow-hidden"
            >

              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left hover:bg-sky-50 transition"
              >

                <span className="font-semibold">
                  {item.question}
                </span>

                {openIndex === index ? (
                  <FaMinus />
                ) : (
                  <FaPlus />
                )}

              </button>

              {openIndex === index && (
                <div className="px-5 pb-5 text-gray-600">
                  {item.answer}
                </div>
              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQ;