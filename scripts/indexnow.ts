/**
 * Pushes every sitemap URL to IndexNow (Bing, Yandex, Seznam, Naver …), so
 * Bing — and the Copilot / ChatGPT search answers grounded on Bing's index —
 * picks up new and changed pages the day they ship instead of in batches.
 *
 *   npm run indexnow             # submit every URL in the sitemap
 *   npm run indexnow -- /a /b    # submit only these paths
 *   npm run indexnow -- --urls-file docs/indexnow-removed-2026-12-03.txt
 *                                # submit the paths/URLs listed in a file (one per line)
 *   npm run indexnow -- --redirects
 *                                # submit every redirect source in next.config.ts
 *   add --dry-run to any of these to list the URLs without submitting
 *
 * Removed URLs (Dec 3, 2026: Bing Webmaster asked to "Notify IndexNow of dead links"):
 * a page you delete or redirect is never in the sitemap again, and Bing keeps
 * recrawling it until it is told. After a deploy that removes or redirects a page,
 * pass its old path too (or run --redirects after adding a redirect).
 *
 * Run it after a deploy is live. The key file is public/<key>.txt.
 */
import { readFileSync } from "node:fs";
import sitemap from "@/app/sitemap";
import nextConfig from "@/next.config";
import { site } from "@/lib/site";

const KEY = "196e484b5a7d41808b14f167c7b01c2e";

async function main() {
  const args = process.argv.slice(2);
  const fileIdx = args.indexOf("--urls-file");
  const paths = args.filter((a, i) => !a.startsWith("--") && (fileIdx === -1 || i !== fileIdx + 1));
  if (fileIdx > -1) {
    for (const l of readFileSync(args[fileIdx + 1], "utf8").split("\n")) {
      const p = l.trim();
      if (p.startsWith("/") || p.startsWith(site.url)) paths.push(p);
    }
  }
  if (args.includes("--redirects")) {
    for (const r of (await nextConfig.redirects?.()) ?? []) if (!/[:*(]/.test(r.source) && !r.has) paths.push(r.source);
  }
  if ((fileIdx > -1 || args.includes("--redirects")) && !paths.length) {
    console.log("IndexNow: no URLs to submit.");
    return;
  }
  const urls = paths.length ? paths.map((p) => new URL(p, site.url).toString()) : sitemap().map((e) => e.url);
  const host = new URL(site.url).host;
  if (args.includes("--dry-run")) {
    urls.forEach((u) => console.log(`  ${u}`));
    console.log(`IndexNow dry run: ${urls.length} URLs`);
    return;
  }

  for (let i = 0; i < urls.length; i += 10_000) {
    const urlList = urls.slice(i, i + 10_000);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: KEY, keyLocation: `${site.url}/${KEY}.txt`, urlList }),
    });
    console.log(`IndexNow: ${urlList.length} URLs → HTTP ${res.status} ${res.statusText}`);
    if (!res.ok && res.status !== 202) process.exitCode = 1;
  }
}

main();
