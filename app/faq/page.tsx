import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "FAQ | MRK Foods",
  description: "Frequently asked questions about MRK Foods, products, distribution, support and business enquiries.",
};

const faqs = [
  {
    q: "What does MRK Foods supply?",
    a: "MRK Foods supplies premium imported gourmet ingredients for hotels, restaurants, cafes and food businesses across India.",
  },
  {
    q: "How can I contact MRK Foods?",
    a: "You can use the website enquiry flow, WhatsApp support, phone or the contact details available on the website.",
  },
  {
    q: "Can I request product details or a catalogue?",
    a: "Yes. Use the Get Enquiry section or the catalogue request page to ask for product and category information.",
  },
  {
    q: "Does MRK Foods support distributors and chef partnerships?",
    a: "Yes. Dedicated pages are available for distribution partnerships and chef collaboration enquiries.",
  },
  {
    q: "Is the website content updated regularly?",
    a: "Yes. The updates section is designed to share product news, recipes, events and industry insights.",
  },
];

export default function FAQPage() {
  return (
    <>
      <SiteHeader />
      <main>
      <section id="general-questions" className="hero">
        <div className="container">
          <span className="eyebrow">Support</span>
          <h1>Frequently Asked <br /><span className="highlight">Questions</span></h1>
          <p>Find quick answers about products, support, business enquiries, distribution and how to connect with MRK Foods.</p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/#enquiry">Get Enquiry</Link>
            <Link className="btn btn-outline" href="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
      <section id="orders-supply" className="section band faq">
        <div className="container">
          <span className="eyebrow">Help Center</span>
          <h2>Common questions about <span className="highlight">MRK Foods</span></h2>
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
    </>
  );
}
