"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuGroups = [
  { label: "About", items: [
    { href: "/about", label: "Our Story" },
    { href: "/about#who-we-are", label: "Who We Are" },
    { href: "/about#leadership", label: "Leadership" },
    { href: "/about#our-journey", label: "Our Journey" },
    { href: "/careers", label: "Careers" },
  ]},
  { label: "Products", items: [
    { href: "/products", label: "All Products" },
    { href: "/categories", label: "Categories" },
    { href: "/brands", label: "Brands" },
    { href: "/products#featured-products", label: "Featured Products" },
    { href: "/download-catalogue", label: "Download Catalogue" },
  ]},
  { label: "Gifting", items: [
    { href: "/gifting#corporate-gifting", label: "Corporate Gifting" },
    { href: "/gifting#festive-hampers", label: "Festive Hampers" },
    { href: "/gifting#custom-gift-boxes", label: "Custom Gift Boxes" },
    { href: "/gifting#bulk-orders", label: "Bulk Orders" },
  ]},
  { label: "Industries", items: [
    { href: "/industries#hotels", label: "Hotels" },
    { href: "/industries#restaurants", label: "Restaurants" },
    { href: "/industries#cafes", label: "Cafes" },
    { href: "/industries#caterers", label: "Caterers" },
    { href: "/industries#distributors", label: "Distributors" },
    { href: "/industries#modern-trade", label: "Modern Trade" },
  ]},
  { label: "Events", items: [
    { href: "/events#upcoming-events", label: "Upcoming Events" },
    { href: "/events#past-events", label: "Past Events" },
    { href: "/events#gallery", label: "Gallery" },
  ]},
  { label: "Blog", items: [
    { href: "/blog#latest-articles", label: "Latest Articles" },
    { href: "/blog#recipes", label: "Recipes" },
    { href: "/blog#product-insights", label: "Product Insights" },
  ]},
  { label: "FAQ", items: [
    { href: "/faq#general-questions", label: "General Questions" },
    { href: "/faq#orders-supply", label: "Orders & Supply" },
    { href: "/faq#gifting", label: "Gifting" },
    { href: "/faq#support", label: "Support" },
  ]},
  { label: "Contact", items: [
    { href: "/contact#sales-enquiry", label: "Sales Enquiry" },
    { href: "/learn-with-sep", label: "Learn with SEP" },
    { href: "/become-a-distributor", label: "Become a Distributor" },
    { href: "/contact#support-complaint", label: "Support / Complaint" },
    { href: "/contact#our-team", label: "Our Team" },
    { href: "/contact#branch-offices", label: "Branch Offices" },
    { href: "/contact#head-office", label: "Head Office" },
  ]},
];

export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-header-logo" aria-label="MRK Foods Private Limited">
          <svg className="site-brand-logo" viewBox="0 0 820 170" role="img" aria-label="MRK Foods Private Limited" xmlns="http://www.w3.org/2000/svg">
            <rect width="820" height="170" fill="transparent"/>
            <text x="0" y="92" className="logo-word-green" fontFamily="Arial, Helvetica, sans-serif" fontSize="84" fontWeight="700" letterSpacing="1">MRK</text>
            <text x="212" y="92" className="logo-word-maroon" fontFamily="Arial, Helvetica, sans-serif" fontSize="84" fontWeight="700" letterSpacing="1">Foods</text>
            <text x="2" y="145" className="logo-subtext" fontFamily="Arial, Helvetica, sans-serif" fontSize="34" fontWeight="500" letterSpacing="16">PRIVATE LIMITED</text>
          </svg>
        </Link>
        <nav className="site-header-nav" aria-label="Primary">
          <Link href="/" className={`site-header-link ${pathname === "/" ? "active" : ""}`}>Home</Link>
          {menuGroups.map((group) => {
            const isActive = group.items.some((item) => pathname === item.href || pathname === item.href.replace(/#.*$/, ""));
            return (
              <div key={group.label} className="menu-group">
                <button className={`menu-trigger ${isActive ? "active" : ""}`} type="button">
                  {group.label}
                </button>
                <div className="menu-dropdown">
                  {group.items.map((item) => (
                    <Link key={item.label} href={item.href} className="menu-dropdown-link">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          <Link href="/contact#sales-enquiry" className="site-header-cta">Sales Enquiry</Link>
        </nav>
      </div>
    </header>
  );
}
