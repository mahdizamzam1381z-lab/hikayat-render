// node tools/stills.mjs <outdir> <f1,f2,...> [scale]  -- one browser, many stills; browser errors are printed
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import path from "path"; import fs from "fs";
const [outdir, list, scale0 = "0.5"] = process.argv.slice(2);
const qf = `story/qa_frames_${process.env.STORY}.json`;
const scale = (fs.existsSync(qf) && JSON.parse(fs.readFileSync(qf, "utf8")).scale) || scale0;
fs.mkdirSync(outdir, { recursive: true });
const serveUrl = path.resolve("out/bundle");
const inputProps = { noaudio: true, story: process.env.STORY || "story1" };
const opts = { gl: "swangle" };
const browser = await openBrowser("chrome", { chromiumOptions: opts, browserExecutable: process.env.CHROME_PATH || null });
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "Cake3D", inputProps, puppeteerInstance: browser });
for (const f of list.split(",").map(Number)) {
  const t = Date.now();
  await renderStill({ composition, serveUrl, frame: f, output: `${outdir}/f${String(f).padStart(5, "0")}.png`, scale: Number(scale), inputProps, puppeteerInstance: browser, browserExecutable: process.env.CHROME_PATH || null,
    timeoutInMilliseconds: 240000, chromiumOptions: opts, onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", f, l.text); } });
  console.log("still", f, Date.now() - t, "ms");
}
await browser.close({ silent: true });
