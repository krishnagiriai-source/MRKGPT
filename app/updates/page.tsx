import type { Metadata } from "next";
import HtmlRenderer from "@/components/HtmlRenderer";
import { getUpdatesBody } from "@/lib/content";

export const metadata: Metadata = {
  title: 'MRK Foods Blog | SEO Updates & Industry Insights',
  description: 'Explore MRK Foods blog topics across olive oil, HORECA, imported food, restaurant supply and premium chef-focused content.',
  alternates: {
    canonical: "https://www.mrkfoods.in/updates/",
  },
};

export default function UpdatesPage() {
  return <HtmlRenderer html={getUpdatesBody()} />;
}
