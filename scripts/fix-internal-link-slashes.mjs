import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Matches a markdown link target that starts with "/" (internal), up to the closing ")".
const INTERNAL_LINK = /(\]\()(\/[^)\s]*)(\))/g;
const ASSET = /\.[a-z0-9]{2,5}$/i;

export function addTrailingSlash(markdown) {
  return markdown.replace(INTERNAL_LINK, (match, open, target, close) => {
    const [pathAndQuery, hash = ""] = splitOnce(target, "#");
    const [pathname, query = ""] = splitOnce(pathAndQuery, "?");
    if (pathname === "/" || pathname.endsWith("/") || ASSET.test(pathname)) return match;
    const rebuilt = `${pathname}/${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
    return `${open}${rebuilt}${close}`;
  });
}

function splitOnce(value, separator) {
  const index = value.indexOf(separator);
  return index < 0 ? [value] : [value.slice(0, index), value.slice(index + 1)];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = path.join(process.cwd(), "content/blog");
  let changed = 0;
  for (const name of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const file = path.join(dir, name);
    const before = fs.readFileSync(file, "utf8");
    const after = addTrailingSlash(before);
    if (after !== before) { fs.writeFileSync(file, after); changed += 1; }
  }
  console.log(`Updated ${changed} files`);
}
