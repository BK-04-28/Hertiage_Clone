import Link from "next/link";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/heritagefoodslimited",
    icon: "/images/social/fb.png",
  },
  {
    name: "Twitter / X",
    href: "https://twitter.com/hfltd",
    icon: "/images/social/tw.png",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/hfltd/",
    icon: "/images/social/lk.png",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/heritagefoodslimited/",
    icon: "/images/social/is.png",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCPH0y1j4tFk5HJFhIknehow",
    icon: "/images/social/yt.png",
  },
];

export default function SiteFooter() {
  return (
    <footer className="w-full">
      {/* Social Strip matching .footersocial-wraper */}
      <div
        className="w-full bg-cover bg-no-repeat bg-center py-8 md:py-10"
        style={{ backgroundImage: "url('/images/bg/footer-bg.jpg')" }}
      >
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-0">
            <h3 className="text-[#343434] text-lg md:text-xl font-semibold md:pr-10 md:mr-10 md:border-r md:border-[#e8e8e8]">
              Follow us :
            </h3>
            <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-0">
              {SOCIAL_LINKS.map((s, idx) => (
                <li
                  key={s.name}
                  className={`flex items-center ${
                    idx < SOCIAL_LINKS.length - 1
                      ? "md:pr-9 md:mr-9 md:border-r md:border-[#e8e8e8]"
                      : ""
                  }`}
                >
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="inline-block transition-transform duration-200 hover:scale-110"
                  >
                    <img
                      src={s.icon}
                      alt={s.name}
                      className="h-7 w-auto object-contain"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile App Download Strip (visible on small screens like original) */}
      <div className="md:hidden bg-[#f8f8f8] border-t border-gray-200 px-4 py-6 text-center">
        <div className="font-roboto text-[13px] uppercase font-medium text-[#6d6d6f] mb-3">
          Download Our App
        </div>
        <div className="flex items-center justify-center gap-3 mb-2">
          <a
            href="https://play.google.com/store/apps/details?id=com.heritagetuch.consumer&hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/images/social/playstore-icon.png"
              alt="Google Play"
              className="h-10 w-auto"
            />
          </a>
          <a
            href="https://apps.apple.com/in/app/heritage-tuch/id1507551903"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/images/social/appstore-icon.png"
              alt="App Store"
              className="h-10 w-auto"
            />
          </a>
        </div>
        <p className="text-xs text-[#686868]">*Currently Available in Hyderabad</p>
      </div>

      {/* Main 4-Column Footer Directory matching .footer-top */}
      <div className="bg-[#f8f8f8] border-t-2 border-[#7d7d7d]/20 pt-12 pb-8">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 font-roboto">
            {/* Column 1: Corporate */}
            <div>
              <h4 className="text-[13px] uppercase font-medium text-[#6d6d6f] mb-3 tracking-wide">
                Corporate
              </h4>
              <ul className="space-y-2.5 text-[13px] font-light text-[#686868]">
                <li>
                  <Link href="/corporate/about_us" className="hover:text-[#259821] transition-colors">
                    Heritage at a Glance
                  </Link>
                </li>
                <li>
                  <Link href="/corporate/about_us#leadership" className="hover:text-[#259821] transition-colors">
                    Corporate Management Team
                  </Link>
                </li>
                <li>
                  <Link href="/corporate/about_us#commitments" className="hover:text-[#259821] transition-colors">
                    Our Commitments
                  </Link>
                </li>
                <li>
                  <Link href="/corporate/about_us#milestones" className="hover:text-[#259821] transition-colors">
                    Awards &amp; Recognitions
                  </Link>
                </li>
                <li>
                  <Link href="/corporate/about_us#csr" className="hover:text-[#259821] transition-colors">
                    CSR Activities
                  </Link>
                </li>
                <li>
                  <Link href="/contact_us" className="hover:text-[#259821] transition-colors">
                    GSTN Numbers
                  </Link>
                </li>
                <li>
                  <Link href="/contact_us#caution" className="hover:text-[#259821] transition-colors">
                    Caution Notice
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Products */}
            <div>
              <h4 className="text-[13px] uppercase font-medium text-[#6d6d6f] mb-3 tracking-wide">
                Products
              </h4>
              <ul className="space-y-2.5 text-[13px] font-light text-[#686868]">
                <li>
                  <Link href="/products?category=milk" className="hover:text-[#259821] transition-colors">
                    Milk
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=milk" className="hover:text-[#259821] transition-colors">
                    UHT Milk
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=curd" className="hover:text-[#259821] transition-colors">
                    Curd
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=beverages" className="hover:text-[#259821] transition-colors">
                    Buttermilk
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=lassi" className="hover:text-[#259821] transition-colors">
                    Lassi
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=flavoured-milk" className="hover:text-[#259821] transition-colors">
                    LIVO Flavoured Milk
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="font-medium text-[#259821] hover:underline">
                    View All
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Investors */}
            <div>
              <h4 className="text-[13px] uppercase font-medium text-[#6d6d6f] mb-3 tracking-wide">
                Investors
              </h4>
              <ul className="space-y-2.5 text-[13px] font-light text-[#686868]">
                <li>
                  <Link href="/investors#contacts" className="hover:text-[#259821] transition-colors">
                    Listing Information
                  </Link>
                </li>
                <li>
                  <Link href="/investors#contacts" className="hover:text-[#259821] transition-colors">
                    Investor Contacts
                  </Link>
                </li>
                <li>
                  <Link href="/investors#financials" className="hover:text-[#259821] transition-colors">
                    Quarterly Financials
                  </Link>
                </li>
                <li>
                  <Link href="/investors#reports" className="hover:text-[#259821] transition-colors">
                    Annual Reports
                  </Link>
                </li>
                <li>
                  <Link href="/investors#reports" className="hover:text-[#259821] transition-colors">
                    Research Reports
                  </Link>
                </li>
                <li>
                  <Link href="/investors#governance" className="hover:text-[#259821] transition-colors">
                    Policies
                  </Link>
                </li>
                <li>
                  <Link href="/investors#governance" className="hover:text-[#259821] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/investors#governance" className="hover:text-[#259821] transition-colors">
                    Digital Personal Data Protection Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Business Verticals + Quick Links */}
            <div className="space-y-6">
              <div>
                <h4 className="text-[13px] uppercase font-medium text-[#6d6d6f] mb-3 tracking-wide">
                  Business verticals
                </h4>
                <ul className="space-y-2.5 text-[13px] font-light text-[#686868]">
                  <li>
                    <Link href="/dairy" className="hover:text-[#259821] transition-colors">
                      Dairy
                    </Link>
                  </li>
                  <li>
                    <Link href="/dairy#renewable" className="hover:text-[#259821] transition-colors">
                      Renewable Energy
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[13px] uppercase font-medium text-[#6d6d6f] mb-3 tracking-wide">
                  Quick links
                </h4>
                <ul className="space-y-2.5 text-[13px] font-light text-[#686868]">
                  <li>
                    <Link href="/corporate/about_us#milestones" className="hover:text-[#259821] transition-colors">
                      News &amp; Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/products" className="hover:text-[#259821] transition-colors">
                      Gallery
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact_us" className="hover:text-[#259821] transition-colors">
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact_us" className="hover:text-[#259821] transition-colors">
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-white border-t border-gray-100 py-4 text-center">
        <p className="font-roboto text-[12px] tracking-[0.06em] font-light text-[#959494]">
          Copyright © 2026, Heritage Foods Limited.{" "}
          <span>All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
}
