import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Categories | MRK Foods",
  description: "Browse sauces, condiments, olives, pickles, chocolates, truffles, Asian ingredients, baking essentials and more.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container">
            <span className="eyebrow">Products</span>
            <h1>Product Categories</h1>
            <p>Browse sauces, condiments, olives, pickles, chocolates, truffles, Asian ingredients, baking essentials and more.</p>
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
