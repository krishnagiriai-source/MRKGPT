import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Become a Chef Partner | MRK Foods",
  description: "Become a chef partner with MRK Foods and explore premium ingredient collaboration opportunities.",
};

const points = [{"title": "Chef-Led Inspiration", "text": "Discover ingredients and product categories suitable for modern hospitality and world cuisine menus."}, {"title": "Collaboration Opportunities", "text": "Support for chef showcases, tasting opportunities and premium ingredient storytelling."}, {"title": "Premium Ingredient Access", "text": "Work with categories designed for hotels, restaurants, cafes and high-end kitchens."}];

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Chef Network</span>
          <h1>Become a<br /><span className="highlight">Chef</span></h1>
          <p>Connect with MRK Foods as a chef partner and explore premium ingredients, collaborative opportunities and menu-driven hospitality applications.</p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/#enquiry">Connect as Chef Partner</Link>
            <Link className="btn btn-outline" href="/contact">Contact Us</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Key Highlights</span>
          <h2>What this page offers</h2>
          <div className="grid-3">
            {points.map((item, index) => (
              <div className="card" key={index}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <span className="eyebrow">Next Step</span>
          <h2>Speak with MRK Foods</h2>
          <p className="lead">For product supply, partnership enquiries, catalogue requests or business discussions, connect with MRK Foods through the website enquiry and support flow.</p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/#enquiry">Get Enquiry</Link>
            <Link className="btn btn-outline" href="/updates">View Updates</Link>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
