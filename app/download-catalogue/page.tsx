import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Download Catalogue | MRK Foods",
  description: "Request the latest MRK Foods catalogue for premium imported ingredients and category information.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container">
            <span className="eyebrow">Products</span>
            <h1>Download Catalogue</h1>
            <p>Request the latest MRK Foods catalogue for premium imported ingredients and category information.</p>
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
