import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Become a Distributor | MRK Foods",
  description: "Partner with MRK Foods to grow premium imported food brands across India.",
};

const trustPoints = [
  "Since 1997",
  "Imported premium food brands",
  "All-India presence",
  "Strong marketing and distribution network",
  "Institutional and modern trade reach",
  "Brand-building approach",
];
const applicantTypes = [
  "Regional distributors",
  "Super stockists",
  "Foodservice distributors",
  "Modern trade partners",
  "Institutional supply partners",
];
const strengthPoints = [
  "Strong market understanding",
  "Logistics and distribution experience",
  "Premium brand portfolio",
  "Institutional supply experience",
  "Relationship-led business growth",
];

export default function BecomeDistributorPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container">
            <span className="eyebrow">Become a Distributor</span>
            <h1>Become a Distributor</h1>
            <p>Partner with MRK Foods to grow premium imported food brands across India.</p>
            <div className="cta-row">
              <Link className="btn btn-primary" href="#distributor-enquiry">Apply for Distribution</Link>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow">Why Partner with MRK Foods</span>
            <h2>Strong reasons to build with <span className="highlight">MRK Foods</span></h2>
            <div className="grid-3">
              {trustPoints.map((item) => (
                <div className="card" key={item}>
                  <h3>{item}</h3>
                  <p>Built to support premium growth, stronger market presence and long-term value creation.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section band">
          <div className="container">
            <span className="eyebrow">Who Should Apply</span>
            <h2>Ideal partners for <span className="highlight">business expansion</span></h2>
            <div className="grid-3">
              {applicantTypes.map((item) => (
                <div className="card" key={item}>
                  <h3>{item}</h3>
                  <p>Suitable for organizations with premium ambition and serious distribution intent.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow">Partnership Strength</span>
            <h2>What MRK Foods <span className="highlight">brings</span></h2>
            <div className="grid-3">
              {strengthPoints.map((item) => (
                <div className="card" key={item}>
                  <h3>{item}</h3>
                  <p>Focused on premium portfolio building, practical execution and relationship-led growth.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="distributor-enquiry" className="section band">
          <div className="container">
            <span className="eyebrow">Distributor Enquiry Form</span>
            <h2>Share your <span className="highlight">business details</span></h2>
            <form className="enquiry-form-premium">
              <div className="form-grid-2">
                <input type="text" placeholder="Full Name" />
                <input type="text" placeholder="Company Name" />
                <input type="text" placeholder="City / Region" />
                <input type="text" placeholder="Mobile Number" />
                <input type="email" placeholder="Email" />
                <input type="text" placeholder="Business Type" />
              </div>
              <div className="form-grid-1">
                <input type="text" placeholder="Current Distribution Experience" />
                <input type="text" placeholder="Product Categories of Interest" />
                <textarea rows={5} placeholder="Message"></textarea>
              </div>
              <div className="cta-row">
                <Link className="btn btn-outline" href="/contact#sales-enquiry">Talk to Our Team</Link>
                <button type="button" className="btn btn-primary">Submit Enquiry</button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
