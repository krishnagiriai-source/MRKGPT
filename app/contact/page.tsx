import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact Us | MRK Foods",
  description: "Contact MRK Foods for product enquiries, pricing, support and partnership discussions.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
      <section id="head-office" className="hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Contact <span className="highlight">MRK Foods</span></h1>
          <p>Connect with MRK Foods for product enquiries, pricing checks, business support, catalogue requests and hospitality-focused sourcing discussions.</p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/#distribution">View Branch Network</Link>
            <Link className="btn btn-outline" href="/#enquiry">Get Enquiry</Link>
          </div>
        </div>
      </section>
      <section id="branch-offices" className="section band">
        <div className="container">
          <span className="eyebrow">Head Office</span>
          <h2>Mumbai office and business support</h2>
          <div className="grid-3">
            <div className="card"><h3>Phone</h3><p>02266479999<br />Toll Free: 1800 889 3701</p></div>
            <div className="card"><h3>WhatsApp</h3><p>8108716260</p></div>
            <div className="card"><h3>Email</h3><p>customer.care@mrkfoods.in</p></div>
          </div>
        </div>
      </section>
    
      <section id="sales-enquiry" className="section">
        <div className="container">
          <span className="eyebrow">Sales Enquiry</span>
          <h2>Connect with MRK Foods</h2>
          <div className="grid-3">
            <div className="card"><h3>Sales Enquiry</h3><p>Reach out for pricing, supply support and product details.</p></div>
            <div id="support-complaint" className="card"><h3>Support / Complaint</h3><p>Use this route for support questions, service concerns or complaint-related requests.</p></div>
            <div id="our-team" className="card"><h3>Our Team</h3><p>Connect for category assistance, business support and premium product guidance.</p></div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
