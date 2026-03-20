import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Products | MRK Foods",
  description: "Explore premium imported gourmet categories, brands and featured products from MRK Foods.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container">
            <span className="eyebrow">Products</span>
            <h1>All Products</h1>
            <p>Explore premium imported gourmet categories, brands and featured products from MRK Foods.</p>
            <div className="cta-row">
              <Link className="btn btn-primary" href="/contact#sales-enquiry">Sales Enquiry</Link>
              <Link className="btn btn-outline" href="/">Back to Home</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
