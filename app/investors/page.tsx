import type { Metadata } from "next";
import { INVESTOR_GROUPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Investor Relations | Heritage Foods Limited",
  description:
    "Investor information for Heritage Foods Limited (NSE: HERITGFOOD | BSE: 519552): financials, governance, disclosures, and shareholder contacts.",
};

export default function InvestorsPage() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-r from-[#187115] via-[#259821] to-[#20aab4] text-white py-14 md:py-16">
        <div className="max-w-[1170px] mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-widest text-white/85 mb-2">
            NSE: HERITGFOOD &nbsp;|&nbsp; BSE: 519552
          </p>
          <h1 className="font-boomerang text-[42px] md:text-[58px] leading-tight mb-3">
            Investor Relations
          </h1>
          <p className="max-w-2xl mx-auto text-[16px] text-white/95 font-light">
            Transparent corporate governance, timely financial disclosures, and
            sustained shareholder value since listing in 1994.
          </p>
        </div>
      </section>

      <section className="max-w-[1170px] mx-auto px-4 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INVESTOR_GROUPS.map((group) => (
            <div
              key={group.title}
              id={
                group.title.toLowerCase().includes("financial")
                  ? "financials"
                  : group.title.toLowerCase().includes("meeting")
                    ? "meetings"
                    : group.title.toLowerCase().includes("disclosure")
                      ? "reports"
                      : group.title.toLowerCase().includes("dividend")
                        ? "dividend"
                        : group.title.toLowerCase().includes("contact")
                          ? "contacts"
                          : "governance"
              }
              className="rounded-xl border border-gray-100 bg-[#f9fbf9] p-6 hover:shadow-md transition-shadow"
            >
              <h2 className="text-base font-bold text-[#259821] uppercase tracking-wide pb-3 mb-3 border-b border-gray-200">
                {group.title}
              </h2>
              <ul className="space-y-2.5 text-[14px] text-[#4e4f50]">
                {group.links.map((link) => (
                  <li key={link.label} className="flex items-center gap-2">
                    <span className="text-[#259821]">›</span>
                    <span>{link.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-[#f8f8f8] rounded-xl p-6 border border-gray-200 text-sm text-[#4e4f50]">
          <p className="font-bold text-[#343434] mb-1">Listing Details</p>
          <p>
            Heritage Foods Limited (CIN: L15209TG1992PLC014332) is listed on
            the National Stock Exchange of India (<strong>HERITGFOOD</strong>)
            and BSE Limited (<strong>519552</strong>).
          </p>
        </div>
      </section>
    </div>
  );
}
