import Script from "next/script";
import { getHomeScripts } from "@/lib/content";

export default function HomeScripts() {
  const scripts = getHomeScripts();
  return (
    <>
      {scripts.map((code, index) => (
        <Script
          key={index}
          id={`home-inline-script-${index + 1}`}
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: code }}
        />
      ))}
    </>
  );
}
