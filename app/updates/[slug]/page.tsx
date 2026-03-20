import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { notFound } from "next/navigation";

const posts: Record<string, {title:string; category:string; excerpt:string; content:string[]}> = {
  "new-gourmet-range-for-modern-kitchens": {
    title: "New Gourmet Range for Modern Kitchens",
    category: "New Product Launch",
    excerpt: "Discover recently added premium ingredients and imported gourmet products now available for HORECA supply.",
    content: [
      "MRK Foods continues to expand its premium portfolio for hotels, restaurants, cafes and hospitality-driven kitchens across India.",
      "This update highlights selected gourmet categories designed to support modern menus, better sourcing consistency and a more premium guest experience.",
      "For product details, pricing or business support, use the website enquiry section to connect with the MRK Foods team."
    ]
  },
  "chef-inspired-recipe-applications": {
    title: "Chef-Inspired Recipe Applications",
    category: "Food Recipe",
    excerpt: "See how premium sauces, oils, condiments and imported ingredients can elevate your restaurant menu.",
    content: [
      "Chef-inspired applications help hospitality businesses create better storytelling around premium ingredients and menu development.",
      "From finishing oils to sauces, condiments and imported culinary essentials, the right product choices can strengthen consistency and plate value.",
      "MRK Foods supports chef-focused kitchens with premium ingredients for hospitality, restaurant and cafe use."
    ]
  },
  "events-tastings-industry-showcases": {
    title: "Events, Tastings & Industry Showcases",
    category: "Upcoming Events",
    excerpt: "Stay updated with upcoming launches, chef collaborations and business events from MRK Foods.",
    content: [
      "Industry showcases and tasting-led formats create stronger engagement between brands, chefs and hospitality buyers.",
      "MRK Foods uses this space to highlight launches, collaborative opportunities and premium foodservice conversations.",
      "For event partnerships or business participation, connect through the website enquiry flow."
    ]
  },
  "thai-curry-pastes-explained": {
    title: "Thai Curry Pastes Explained",
    category: "Spice World",
    excerpt: "Green, red and yellow curry pastes and their practical use in modern hospitality kitchens.",
    content: [
      "Thai curry pastes are widely used in restaurants looking to deliver bold flavor with reliable kitchen consistency.",
      "Understanding the differences between green, red and yellow curry profiles helps improve menu planning and ingredient application.",
      "MRK Foods supports professional kitchens with premium ingredients for global cuisine formats."
    ]
  },
  "mastering-umami-with-dashi": {
    title: "Mastering Umami with Dashi",
    category: "Japanese Kitchen",
    excerpt: "How dashi forms the foundation of Japanese cuisine and how to use it in HORECA applications.",
    content: [
      "Dashi is essential in Japanese cooking and can support richer flavor depth in multiple foodservice applications.",
      "For hospitality businesses, understanding how ingredients like dashi influence menu quality is key to stronger culinary execution.",
      "MRK Foods highlights premium ingredient use cases for modern restaurant and hotel kitchens."
    ]
  },
  "setting-up-a-world-cuisine-restaurant-in-india": {
    title: "Setting Up a World Cuisine Restaurant in India",
    category: "Restaurant Guide",
    excerpt: "A practical guide for HORECA businesses planning to introduce international cuisines to their menus.",
    content: [
      "World cuisine concepts require strong sourcing, category clarity and a dependable ingredient partner.",
      "From imported pantry essentials to chef-friendly support, businesses need more than products—they need consistency and reliable supply.",
      "MRK Foods helps hospitality businesses explore premium categories suitable for international menu directions."
    ]
  }
};

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = posts[params.slug];
  if (!post) return {};
  return {
    title: `${post.title} | MRK Foods`,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({ params }: Props) {
  const post = posts[params.slug];
  if (!post) return notFound();

  return (
    <>
      <SiteHeader />
      <main>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/updates">View All Blog Articles</Link>
            <Link className="btn btn-outline" href="/#enquiry">Get Enquiry</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Article</span>
          <h2>Industry insights from <span className="highlight">MRK Foods</span></h2>
          <div className="card">
            {post.content.map((para, index) => (
              <p key={index} style={{ marginBottom: index === post.content.length - 1 ? 0 : 18 }}>{para}</p>
            ))}
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
