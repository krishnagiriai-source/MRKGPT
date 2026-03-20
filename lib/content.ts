import fs from "fs";
import path from "path";

const root = process.cwd();

export function readTextFile(relativePath: string) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

export function getHomeBody() {
  return readTextFile("content/home/body.html");
}

export function getHomeScripts() {
  const scriptDir = path.join(root, "content/home/scripts");
  return fs.readdirSync(scriptDir)
    .filter((file) => file.endsWith(".js"))
    .sort()
    .map((file) => fs.readFileSync(path.join(scriptDir, file), "utf8"));
}

export type SeoPageRecord = {
  title: string;
  description: string;
  canonical: string;
  body: string;
};

export function getSeoPages(): Record<string, SeoPageRecord> {
  return JSON.parse(readTextFile("content/seo/pages.json"));
}

export function getSeoPage(slug: string): SeoPageRecord | undefined {
  return getSeoPages()[slug];
}

export function getUpdatesBody() {
  return readTextFile("content/seo/updates.html");
}
