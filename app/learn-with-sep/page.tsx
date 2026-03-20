import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Learn with SEP | MRK Foods",
  description: "Explore professional pastry, baking, and culinary education through our sister company, School for European Pastry.",
};

const programs = [
  "Diploma in Professional Baking, Pastry & Entrepreneurship",
  "Diploma in Professional Eggfree Baking, Pastry & Entrepreneurship",
  "Certificate Course in Professional Egg Free Baking and Pastry",
  "Diploma in Professional Culinary Arts & Entrepreneurship",
  "Online Baking Classes",
];
const reasons = [
  "Expert chef-led training",
  "Entrepreneurship-focused learning",
  "Modern kitchens and infrastructure",
  "Industry-oriented curriculum",
  "Strong learning environment",
  "Career-focused approach",
];

export default function LearnWithSEPPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="container">
            <span className="eyebrow">Learn with SEP</span>
            <h1>Learn with SEP</h1>
            <p>Explore professional pastry, baking, and culinary education through our sister company, School for European Pastry.</p>
            <div className="cta-row">
              <Link className="btn btn-primary" href="#programs">Explore SEP Courses</Link>
              <Link className="btn btn-outline" href="#sep-contact">Contact SEP</Link>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow">About SEP</span>
            <h2>A premium sister company for <span className="highlight">culinary learning</span></h2>
            <p className="lead">SEP is a sister company focused on pastry, baking, culinary arts, and entrepreneurship education. It offers learning opportunities in Mumbai, Gurugram, and online for learners seeking premium, career-oriented training.</p>
          </div>
        </section>
        <section id="programs" className="section band">
          <div className="container">
            <span className="eyebrow">Programs Offered</span>
            <h2>Professional programs for <span className="highlight">serious learners</span></h2>
            <div className="grid-3">
              {programs.map((program) => (
                <div className="card" key={program}>
                  <h3>{program}</h3>
                  <p>Premium structured learning with strong practical and entrepreneurial orientation.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow">Why Choose SEP</span>
            <h2>A focused environment for <span className="highlight">future growth</span></h2>
            <div className="grid-3">
              {reasons.map((item) => (
                <div className="card" key={item}>
                  <h3>{item}</h3>
                  <p>Built to support premium skill-building, stronger confidence and meaningful career direction.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="sep-contact" className="section band">
          <div className="container">
            <span className="eyebrow">SEP Contact Details</span>
            <h2>Campus and <span className="highlight">contact information</span></h2>
            <div className="grid-3">
              <div className="card"><h3>Mumbai Campus</h3><p>603 B Wing, Kanakia Wall Street, Chakala, Andheri Kurla Road, Andheri East, Mumbai 400093</p></div>
              <div className="card"><h3>Gurugram Campus</h3><p>Plot No. 784 HSIIDC, Udyog Vihar, Phase V, Sector 19, Gurugram, Haryana 122016</p></div>
              <div className="card"><h3>SEP Contact</h3><p>Phone: +91 9833043063<br />Email: info_g@sep.in.net</p></div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow">Final CTA</span>
            <h2>Explore what <span className="highlight">SEP</span> can offer</h2>
            <div className="cta-row">
              <Link className="btn btn-primary" href="#programs">Explore SEP Courses</Link>
              <Link className="btn btn-outline" href="#sep-contact">Book a Consultation</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
