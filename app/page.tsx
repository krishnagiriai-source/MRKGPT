import HtmlRenderer from "@/components/HtmlRenderer";
import HomeScripts from "@/components/HomeScripts";
import { getHomeBody } from "@/lib/content";

export default function HomePage() {
  const html = getHomeBody();
  return (
    <>
      <HtmlRenderer html={html} />
      <HomeScripts />
    </>
  );
}
