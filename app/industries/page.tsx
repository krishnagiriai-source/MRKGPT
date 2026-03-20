import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Industries | MRK Foods",
  description: "MRK Foods supports hotels, restaurants, cafes, caterers, distributors and modern trade across India.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container">
            <span className="eyebrow">Industries</span>
            <h1>Industries We Serve</h1>
            <p>MRK Foods supports hotels, restaurants, cafes, caterers, distributors and modern trade across India.</p>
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
