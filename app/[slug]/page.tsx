import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HtmlRenderer from "@/components/HtmlRenderer";
import SiteHeader from "@/components/SiteHeader";
import { getSeoPage, getSeoPages } from "@/lib/content";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return Object.keys(getSeoPages()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getSeoPage(params.slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: page.canonical || `https://www.mrkfoods.in/${params.slug}/`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      type: "website",
      url: page.canonical || `https://www.mrkfoods.in/${params.slug}/`,
    },
  };
}

export default function SeoPage({ params }: Props) {
  const page = getSeoPage(params.slug);
  if (!page) notFound();
  return <><SiteHeader /><HtmlRenderer html={page.body} /></>;
}
