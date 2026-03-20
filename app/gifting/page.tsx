import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Gifting | MRK Foods",
  description: "Explore corporate gifting, festive hampers, custom gift boxes and bulk order support from MRK Foods.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container">
            <span className="eyebrow">Gifting</span>
            <h1>Gifting Solutions</h1>
            <p>Explore corporate gifting, festive hampers, custom gift boxes and bulk order support from MRK Foods.</p>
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
