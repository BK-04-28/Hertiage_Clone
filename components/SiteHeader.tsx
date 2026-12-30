"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CORPORATE_NAV,
  DAIRY_SUBNAV,
  INVESTOR_GROUPS,
  MEGA_MENU_CATEGORIES,
} from "@/lib/data";

function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [activeProductTab, setActiveProductTab] = useState(0);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleAccordion = (key: string) =>
    setMobileAccordion((prev) => (prev === key ? null : key));

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-[0_2px_16px_rgba(0,0,0,0.1)] py-1.5"
            : "bg-white/98 shadow-[0_1px_6px_rgba(0,0,0,0.06)] py-2.5"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 flex items-center"
            aria-label="Heritage Foods Home"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="Heritage Foods"
              width={160}
              height={58}
              className={`w-auto transition-all duration-300 ${
                scrolled ? "h-11 lg:h-12" : "h-12 lg:h-14"
              }`}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {/* Corporate Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("corporate")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="flex items-center gap-1 px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors cursor-pointer"
              >
                Corporate <ChevronDown />
              </button>
              {openMenu === "corporate" && (
                <div className="absolute left-0 top-full pt-0.5 z-50 animate-dropdown">
                  <div className="w-60 bg-white border border-gray-100 rounded-md shadow-xl py-2">
                    {CORPORATE_NAV.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block px-4 py-2 text-[13px] text-[#343434] hover:bg-[#f2f9f2] hover:text-[#259821] transition-colors"
                        onClick={() => setOpenMenu(null)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Business Verticals Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("verticals")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="flex items-center gap-1 px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors cursor-pointer"
              >
                Business Verticals <ChevronDown />
              </button>
              {openMenu === "verticals" && (
                <div className="absolute left-0 top-full pt-0.5 z-50 animate-dropdown">
                  <div className="w-56 bg-white border border-gray-100 rounded-md shadow-xl py-2">
                    <div className="group/sub relative">
                      <Link
                        href="/dairy"
                        className="flex items-center justify-between px-4 py-2 text-[13px] text-[#343434] hover:bg-[#f2f9f2] hover:text-[#259821]"
                        onClick={() => setOpenMenu(null)}
                      >
                        Dairy
                        <span className="text-[10px]">▸</span>
                      </Link>
                      <div className="hidden group-hover/sub:block absolute left-full top-0 w-60 bg-white border border-gray-100 rounded-md shadow-xl py-2">
                        {DAIRY_SUBNAV.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="block px-4 py-2 text-[13px] text-[#343434] hover:bg-[#f2f9f2] hover:text-[#259821]"
                            onClick={() => setOpenMenu(null)}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <Link
                      href="/dairy#renewable"
                      className="block px-4 py-2 text-[13px] text-[#343434] hover:bg-[#f2f9f2] hover:text-[#259821]"
                      onClick={() => setOpenMenu(null)}
                    >
                      Renewable Energy
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/dairy#quality"
              className="px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors whitespace-nowrap"
            >
              #PureDoodhKiShakti
            </Link>

            <Link
              href="/dairy#exports"
              className="px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors"
            >
              Exports
            </Link>

            {/* Products Mega Menu */}
            <div
              className="static"
              onMouseEnter={() => setOpenMenu("products")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href="/products"
                className="flex items-center gap-1 px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors"
                onClick={() => setOpenMenu(null)}
              >
                Products <ChevronDown />
              </Link>
              {openMenu === "products" && (
                <div className="absolute left-0 right-0 top-full pt-0 z-50 animate-dropdown">
                  <div className="max-w-[1160px] mx-auto bg-white border border-gray-100 rounded-b-xl shadow-2xl overflow-hidden grid grid-cols-12 min-h-[360px]">
                    {/* Category Tabs */}
                    <div className="col-span-3 bg-[#f8faf8] border-r border-gray-100 py-3">
                      {MEGA_MENU_CATEGORIES.map((cat, idx) => (
                        <button
                          key={cat.slug}
                          type="button"
                          onMouseEnter={() => setActiveProductTab(idx)}
                          onClick={() => setActiveProductTab(idx)}
                          className={`w-full text-left px-5 py-2.5 text-[13px] font-medium flex items-center justify-between transition-colors cursor-pointer ${
                            activeProductTab === idx
                              ? "bg-[#259821] text-white"
                              : "text-[#343434] hover:bg-[#eaf5ea] hover:text-[#259821]"
                          }`}
                        >
                          <span>{cat.label}</span>
                          <span className="text-xs opacity-75">›</span>
                        </button>
                      ))}
                    </div>

                    {/* Product Thumbnail Grid */}
                    <div className="col-span-9 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
                          <h4 className="text-base font-bold text-[#278c4a]">
                            {MEGA_MENU_CATEGORIES[activeProductTab].label}
                          </h4>
                          <Link
                            href={`/products?category=${MEGA_MENU_CATEGORIES[activeProductTab].slug}`}
                            className="text-xs font-semibold text-[#259821] hover:underline"
                            onClick={() => setOpenMenu(null)}
                          >
                            View all {MEGA_MENU_CATEGORIES[activeProductTab].label} →
                          </Link>
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                          {MEGA_MENU_CATEGORIES[activeProductTab].items.map((item) => (
                            <Link
                              key={item.name}
                              href={`/products?category=${MEGA_MENU_CATEGORIES[activeProductTab].slug}`}
                              onClick={() => setOpenMenu(null)}
                              className="group flex flex-col items-center text-center p-2.5 rounded-lg border border-transparent hover:border-[#d5ebd4] hover:bg-[#f9fcf9] transition-all"
                            >
                              <div className="w-20 h-20 flex items-center justify-center mb-2">
                                <img
                                  src={item.img}
                                  alt={item.name}
                                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                                />
                              </div>
                              <span className="text-[12.5px] font-medium text-[#343434] group-hover:text-[#259821]">
                                {item.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="pt-4 mt-4 border-t border-gray-100 flex justify-end">
                        <Link
                          href="/products"
                          onClick={() => setOpenMenu(null)}
                          className="text-xs font-semibold uppercase tracking-wider text-[#259821] hover:text-[#187115]"
                        >
                          Explore Full Product Catalog →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Investors Mega Menu */}
            <div
              className="static"
              onMouseEnter={() => setOpenMenu("investors")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href="/investors"
                className="flex items-center gap-1 px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors"
                onClick={() => setOpenMenu(null)}
              >
                Investors <ChevronDown />
              </Link>
              {openMenu === "investors" && (
                <div className="absolute left-0 right-0 top-full z-50 animate-dropdown">
                  <div className="max-w-[1160px] mx-auto bg-white border border-gray-100 rounded-b-xl shadow-2xl p-6">
                    <div className="grid grid-cols-3 gap-6">
                      {INVESTOR_GROUPS.map((group) => (
                        <div key={group.title}>
                          <h4 className="text-[13px] font-bold text-[#259821] uppercase tracking-wide pb-2 mb-2 border-b border-gray-100">
                            {group.title}
                          </h4>
                          <ul className="space-y-1.5">
                            {group.links.map((l) => (
                              <li key={l.label}>
                                <Link
                                  href={l.href}
                                  onClick={() => setOpenMenu(null)}
                                  className="text-[12.5px] text-[#4e4f50] hover:text-[#259821] transition-colors"
                                >
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Subsidiaries Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("subsidiaries")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="flex items-center gap-1 px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors cursor-pointer"
              >
                Subsidiaries <ChevronDown />
              </button>
              {openMenu === "subsidiaries" && (
                <div className="absolute right-0 top-full pt-0.5 z-50 animate-dropdown">
                  <div className="w-64 bg-white border border-gray-100 rounded-md shadow-xl py-2">
                    <Link
                      href="/corporate/about_us#subsidiaries"
                      onClick={() => setOpenMenu(null)}
                      className="block px-4 py-2 text-[13px] text-[#343434] hover:bg-[#f2f9f2] hover:text-[#259821]"
                    >
                      Heritage Nutrivet Limited
                    </Link>
                    <Link
                      href="/corporate/about_us#subsidiaries"
                      onClick={() => setOpenMenu(null)}
                      className="block px-4 py-2 text-[13px] text-[#343434] hover:bg-[#f2f9f2] hover:text-[#259821]"
                    >
                      Heritage Novandie Foods Limited
                    </Link>
                    <Link
                      href="/corporate/about_us#subsidiaries"
                      onClick={() => setOpenMenu(null)}
                      className="block px-4 py-2 text-[13px] text-[#343434] hover:bg-[#f2f9f2] hover:text-[#259821]"
                    >
                      Peanutbutter and Jelly Limited
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/corporate/about_us#milestones"
              className="px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors whitespace-nowrap"
            >
              News &amp; Events
            </Link>

            <Link
              href="/contact_us"
              className="px-2.5 py-3 text-[13.5px] font-medium text-[#343434] hover:text-[#259821] transition-colors whitespace-nowrap"
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2 rounded-md text-[#259821] hover:bg-[#f2f9f2] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-gray-100 max-h-[80vh] overflow-y-auto shadow-xl">
            <div className="px-4 py-3 divide-y divide-gray-100">
              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("corporate")}
                  className="w-full py-3 flex items-center justify-between text-sm font-semibold text-[#343434]"
                >
                  Corporate
                  <ChevronDown
                    className={`transition-transform ${
                      mobileAccordion === "corporate" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "corporate" && (
                  <div className="pb-3 pl-3 space-y-2">
                    {CORPORATE_NAV.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-[13px] text-[#636362] hover:text-[#259821]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("dairy")}
                  className="w-full py-3 flex items-center justify-between text-sm font-semibold text-[#343434]"
                >
                  Business Verticals
                  <ChevronDown
                    className={`transition-transform ${
                      mobileAccordion === "dairy" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "dairy" && (
                  <div className="pb-3 pl-3 space-y-2">
                    {DAIRY_SUBNAV.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-[13px] text-[#636362] hover:text-[#259821]"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Link
                      href="/dairy#renewable"
                      onClick={() => setMobileOpen(false)}
                      className="block text-[13px] text-[#636362] hover:text-[#259821]"
                    >
                      Renewable Energy
                    </Link>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("products")}
                  className="w-full py-3 flex items-center justify-between text-sm font-semibold text-[#343434]"
                >
                  Products
                  <ChevronDown
                    className={`transition-transform ${
                      mobileAccordion === "products" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "products" && (
                  <div className="pb-3 pl-3 space-y-2">
                    {MEGA_MENU_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products?category=${cat.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block text-[13px] text-[#636362] hover:text-[#259821]"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/dairy#quality"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-semibold text-[#343434] hover:text-[#259821]"
              >
                #PureDoodhKiShakti
              </Link>
              <Link
                href="/dairy#exports"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-semibold text-[#343434] hover:text-[#259821]"
              >
                Exports
              </Link>
              <Link
                href="/investors"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-semibold text-[#343434] hover:text-[#259821]"
              >
                Investors
              </Link>
              <Link
                href="/corporate/about_us#milestones"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-semibold text-[#343434] hover:text-[#259821]"
              >
                News &amp; Events
              </Link>
              <Link
                href="/contact_us"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-semibold text-[#259821]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </header>
      {/* Spacer for fixed header */}
      <div className="h-[68px] lg:h-[76px]" aria-hidden="true" />
    </>
  );
}
