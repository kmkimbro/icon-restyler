// Adds the whole Radix Icons set (https://www.radix-ui.com/icons) to icons.json, as the first library.
// The 32 icons that match the app's shared concepts (home, heart…) use those keys, so Compare works across libraries.
// Every other Radix icon is added under its own name (arrow-bottom-left…). A "…Filled" icon becomes the fill style of its outline twin.
// Usage: npm install --no-save @radix-ui/react-icons react react-dom && node build-radix.mjs icons.json
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const Icons = require("@radix-ui/react-icons");

// The app's 36 concepts. A pair is [outline, fill]. Radix has no cloud, folder, music or cart icon.
const MAP = {
  home: "HomeIcon", search: "MagnifyingGlassIcon", settings: "GearIcon", user: "PersonIcon", heart: ["HeartIcon", "HeartFilledIcon"],
  star: ["StarIcon", "StarFilledIcon"], bell: "BellIcon", mail: "EnvelopeClosedIcon", calendar: "CalendarIcon", camera: "CameraIcon",
  trash: "TrashIcon", edit: "Pencil1Icon", download: "DownloadIcon", upload: "UploadIcon", lock: "LockClosedIcon", chat: "ChatBubbleIcon",
  file: "FileIcon", image: "ImageIcon", play: "PlayIcon", pin: ["DrawingPinIcon", "DrawingPinFilledIcon"], phone: "MobileIcon",
  bookmark: ["BookmarkIcon", "BookmarkFilledIcon"], share: "Share1Icon", plus: "PlusIcon", check: "CheckIcon", close: "Cross2Icon",
  arrow: "ArrowRightIcon", sun: "SunIcon", moon: "MoonIcon", globe: "GlobeIcon", link: "Link2Icon", bolt: "LightningBoltIcon",
};

// Same normalisation as build.py: [viewBox, body], currentColor written as CC.
const norm = (name) => {
  const s = renderToStaticMarkup(React.createElement(Icons[name]));
  const vb = s.match(/viewBox="([^"]+)"/)[1];
  const body = s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replace(/><\/(path|circle|line|polyline|polygon|rect|ellipse)>/g, "/>").replace(/="currentColor"/g, '="CC"');
  return [vb, body];
};

const entries = {};
const taken = new Set(Object.values(MAP).flat());
for (const [concept, names] of Object.entries(MAP)) {
  const [outline, fill] = [].concat(names);
  entries[concept] = { outline: norm(outline) };
  if (fill) entries[concept].fill = norm(fill);
}
const all = Object.keys(Icons).filter((n) => n.endsWith("Icon") && !taken.has(n));
for (const n of all) {
  if (/FilledIcon$/.test(n) && all.includes(n.replace(/FilledIcon$/, "Icon"))) continue;
  const key = n.replace(/Icon$/, "").replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z][a-z])/g, "$1-$2").toLowerCase();
  entries[key] = { outline: norm(n) };
  const filled = n.replace(/Icon$/, "FilledIcon");
  if (Icons[filled]) entries[key].fill = norm(filled);
}
// Alphabetical, like the Radix Icons site.
const radix = Object.fromEntries(Object.entries(entries).sort(([a], [b]) => a.localeCompare(b)));
const file = process.argv[2] || "icons.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));
delete data.radix;
fs.writeFileSync(file, JSON.stringify({ radix, ...data }));
console.log(`radix: ${Object.keys(radix).length} icons, ${Object.values(radix).filter((v) => v.fill).length} with fill`);
