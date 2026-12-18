// Adds Radix Icons (https://www.radix-ui.com/icons) to icons.json, as the first library.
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

const radix = {};
for (const [concept, names] of Object.entries(MAP)) {
  const [outline, fill] = [].concat(names);
  radix[concept] = { outline: norm(outline) };
  if (fill) radix[concept].fill = norm(fill);
}
const file = process.argv[2] || "icons.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));
delete data.radix;
fs.writeFileSync(file, JSON.stringify({ radix, ...data }));
console.log(`radix: ${Object.keys(radix).length} icons, ${Object.values(radix).filter((v) => v.fill).length} with fill`);
