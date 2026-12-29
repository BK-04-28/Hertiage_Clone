import type { Metadata } from "next";
import ContactFormClient from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us | Heritage Foods Limited",
  description:
    "Contact Heritage Foods Limited Corporate Office in Jubilee Hills, Hyderabad or reach Customer Care at 1800-425-2931.",
};

export default function ContactUsPage() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-r from-[#187115] via-[#259821] to-[#4aa147] text-white py-14 md:py-16">
        <div className="max-w-[1170px] mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-widest text-white/85 mb-2">
            We&apos;re Here to Help
          </p>
          <h1 className="font-boomerang text-[42px] md:text-[58px] leading-tight mb-3">
            Contact Us
          </h1>
          <p className="max-w-xl mx-auto text-[16px] text-white/95 font-light">
            Reach out for customer care, business enquiries, Heritage Parlour
            franchising, or distribution partnerships.
          </p>
        </div>
      </section>

      <section className="max-w-[1170px] mx-auto px-4 py-14 grid lg:grid-cols-12 gap-10">
        {/* Office Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#f8faf8] border border-[#dcecd9] rounded-xl p-6">
            <h2 className="text-xl font-bold text-[#278c4a] mb-1">
              Heritage Foods Limited
            </h2>
            <p className="text-xs font-semibold text-[#636362] mb-4">
              CIN: L15209TG1992PLC014332
            </p>
            <div className="space-y-3 text-[14.5px] text-[#4e4f50]">
              <p>
                <strong>Registered Office:</strong>
                <br />
                H. No. 8-2-293/82/A/1286, Plot No. 1286,
                <br />
                Road No. 1 &amp; 65, Jubilee Hills,
                <br />
                Hyderabad – 500 033, Telangana, India
              </p>
              <p>
                <strong>Phone:</strong> 040 - 2339 1221 / 222, 040 - 4212 9999
              </p>
              <p>
                <strong>Corporate Email:</strong>{" "}
                <a
                  href="mailto:hfl@heritagefoods.in"
                  className="text-[#259821] hover:underline"
                >
                  hfl@heritagefoods.in
                </a>
              </p>
            </div>
          </div>

          <div className="bg-[#e8f6f7] border border-[#cce9ec] rounded-xl p-6">
            <h3 className="text-lg font-bold text-[#20aab4] mb-2">
              Customer Care &amp; Toll Free
            </h3>
            <p className="text-[28px] font-black text-[#187115] mb-1">
              1800-425-2931
            </p>
            <p className="text-[14px] text-[#4e4f50]">
              Email:{" "}
              <a
                href="mailto:customercare@heritagefoods.in"
                className="text-[#259821] font-semibold hover:underline"
              >
                customercare@heritagefoods.in
              </a>
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 bg-white border border-gray-100 rounded-xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#278c4a] mb-2">
            Send Us a Message
          </h2>
          <p className="text-sm text-[#636362] mb-6">
            Fill out the form below for general, product, or distribution
            enquiries.
          </p>
          <ContactFormClient />
        </div>
      </section>

      {/* Caution Notice */}
      <section id="caution" className="max-w-[1170px] mx-auto px-4 pb-16">
        <div className="bg-[#fff8f8] border border-red-200 rounded-xl p-6 text-sm text-[#4e4f50] leading-relaxed">
          <h3 className="text-base font-bold text-[#d32f2f] mb-2">
            Beware of Fake Job Offers and Recruitment Frauds
          </h3>
          <p>
            Heritage Foods Limited has never charged or authorized the
            collection of any money, fee, or security deposit from any person in
            exchange for employment, interviews, or job offers. Always verify
            opportunities directly on the official website.
          </p>
        </div>
      </section>
    </div>
  );
}
