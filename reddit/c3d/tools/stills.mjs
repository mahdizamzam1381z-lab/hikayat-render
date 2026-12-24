// node tools/stills.mjs <outdir> <f1,f2,...> [scale]  -- one browser, many stills; browser errors are printed
import { openBrowser, renderStill, renderMedia, selectComposition } from "@remotion/renderer";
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
const qj = fs.existsSync(qf) ? JSON.parse(fs.readFileSync(qf, "utf8")) : {};
// PFP MODE (2026-12-24, AnimCode Instagram profile picture; the PAT cannot edit workflows, so it rides on mode=stills): qa json
// "pfp" = {"<frame>": "<label>"} -> the stills part whose list holds frames[0] renders every pfp frame at scale 1 as pfp_<label>.png,
// copies them into the bundle's public folder and renders the PfpPreview composition (circle crops at 220/110/40 px on white and
// black) as pfp_preview.png. The other parts render nothing.
if (qj.pfp) {
  if (list.split(",").map(Number).includes(qj.frames[0])) {
    const files = [];
    for (const [f, label] of Object.entries(qj.pfp)) {
      const t = Date.now(), name = `pfp_${label}.png`;
      await renderStill({ composition, serveUrl, frame: Number(f), output: `${outdir}/${name}`, scale: 1, inputProps: { ...inputProps, nocap: true }, puppeteerInstance: browser,
        timeoutInMilliseconds: 240000, chromiumOptions: opts, onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", f, l.text); } });
      fs.mkdirSync(path.join(serveUrl, "public"), { recursive: true }); fs.copyFileSync(`${outdir}/${name}`, path.join(serveUrl, "public", name)); files.push(name);
      console.log("pfp", f, label, Date.now() - t, "ms");
    }
    const pv = await selectComposition({ serveUrl, id: "PfpPreview", inputProps: { files }, puppeteerInstance: browser });
    await renderStill({ composition: pv, serveUrl, frame: 0, output: `${outdir}/pfp_preview.png`, scale: 1, inputProps: { files }, puppeteerInstance: browser,
      timeoutInMilliseconds: 240000, chromiumOptions: opts, onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER preview", l.text); } });
    console.log("pfp preview ok");
  }
  await browser.close({ silent: true }); process.exit(0);
}
// RANGE MODE (2026-12-07, h05 fix round; the PAT cannot edit workflows, so range renders ride on mode=stills): when the qa json has
// "ranges" = [[ "A-B", ...] per stills part] and its "frames" are the part indexes [0, 1, 2], this part renders each range A-B as an
// h264 crf 16 yuv420p muted mp4 (same encode as the render chunks) named r_A-B.mp4.png so the stills artifact glob uploads it.
if (qj.ranges) {
  for (const part of list.split(",").map(Number)) for (const r of qj.ranges[part] ?? []) {
    const [a, b] = r.split("-").map(Number), t = Date.now();
    await renderMedia({ composition, serveUrl, codec: "h264", crf: 16, pixelFormat: "yuv420p", muted: true, frameRange: [a, b], concurrency: 2,
      outputLocation: `${outdir}/r_${a}-${b}.mp4`, inputProps, puppeteerInstance: browser, timeoutInMilliseconds: 240000, chromiumOptions: opts,
      onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", r, l.text); } });
    fs.renameSync(`${outdir}/r_${a}-${b}.mp4`, `${outdir}/r_${a}-${b}.mp4.png`); // renderer insists on .mp4; the artifact glob wants .png
    console.log("range", r, Math.round((Date.now() - t) / 1000), "s");
  }
  await browser.close({ silent: true }); process.exit(0);
}
// COVER (2026-12-07, h06 final pass): qa json "cover": [frames] -> part 0 (the part whose list holds frames[0]) also renders these
// frames at scale 1 (1080x1920) with nocap: true as cXXXXX.png (full-res, caption-free background for make_cover.py).
if (qj.cover && list.split(",").map(Number).includes(qj.frames[0])) for (const f of qj.cover) {
  const t = Date.now();
  await renderStill({ composition, serveUrl, frame: f, output: `${outdir}/c${String(f).padStart(5, "0")}.png`, scale: 1, inputProps: { ...inputProps, nocap: true }, puppeteerInstance: browser,
    browserExecutable: process.env.CHROME_PATH || null, timeoutInMilliseconds: 240000, chromiumOptions: opts, onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", f, l.text); } });
  console.log("cover", f, Date.now() - t, "ms");
}
for (const f of list.split(",").map(Number)) {
  const t = Date.now();
  await renderStill({ composition, serveUrl, frame: f, output: `${outdir}/f${String(f).padStart(5, "0")}.png`, scale: Number(scale), inputProps, puppeteerInstance: browser, browserExecutable: process.env.CHROME_PATH || null,
    timeoutInMilliseconds: 240000, chromiumOptions: opts, onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", f, l.text); } });
  console.log("still", f, Date.now() - t, "ms");
}
await browser.close({ silent: true });
