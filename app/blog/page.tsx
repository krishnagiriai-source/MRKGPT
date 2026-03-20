import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Blog | MRK Foods",
  description: "Read recipes, product insights and premium food industry updates from MRK Foods.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container">
            <span className="eyebrow">Blog</span>
            <h1>Latest Articles</h1>
            <p>Read recipes, product insights and premium food industry updates from MRK Foods.</p>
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
