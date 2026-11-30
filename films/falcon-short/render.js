
// ---------------- render: per-shot camera move, punch zoom, motivated transitions (whip pan / stone-pillar wipe / match cut) ----------------
const BUF = document.createElement('canvas'); BUF.width = W; BUF.height = H; const bg = BUF.getContext('2d');
function camAt(s, f) { const e = ss(f); return { x: lerp(s.c0[0], s.c1[0], e), y: lerp(s.c0[1], s.c1[1], e), s: Math.exp(lerp(Math.log(s.c0[2]), Math.log(s.c1[2]), e)) * K }; }
function pillar(k) { // ornate sandstone column sweeping right→left, fully covering the frame at k=.5
  const cx = W * (1.6 - 2.2 * k), pw = W * 1.25; g.save(); g.translate(cx, 0);
  const gr = g.createLinearGradient(-pw / 2, 0, pw / 2, 0); gr.addColorStop(0, '#8A5A34'); gr.addColorStop(.12, '#D9B07A'); gr.addColorStop(.5, '#E8C690'); gr.addColorStop(.88, '#C99A60'); gr.addColorStop(1, '#7A4A2A');
  g.fillStyle = gr; g.fillRect(-pw / 2, 0, pw, H);
  g.strokeStyle = 'rgba(110,70,40,.45)'; g.lineWidth = 10 * K; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * pw / 8, 0); g.lineTo(i * pw / 8, H); g.stroke(); }
  for (const yy of [.12, .5, .88]) { g.fillStyle = '#B0302A'; g.fillRect(-pw / 2, H * yy - 24 * K, pw, 48 * K); g.fillStyle = '#F2C94A'; for (let i = -6; i <= 6; i++) { g.beginPath(); g.arc(i * pw / 13, H * yy, 12 * K, 0, 6.3); g.fill(); } }
  g.restore(); }
function render(t) {
  UI = []; const s = shotAt(t); cam = camAt(s, s.f);
  if (CAMK[s.n]) { const kk = CAMK[s.n]; cam = { x: KEY(s.lt, kk.map(k => [k[0], k[1][0]])), y: KEY(s.lt, kk.map(k => [k[0], k[1][1]])), s: KEY(s.lt, kk.map(k => [k[0], k[1][2]])) * K }; }
  if (s.pz !== undefined && s.lt > s.pz) { const q = s.lt - s.pz; const k = Math.min(1, q / .07) * Math.exp(-Math.max(0, q - .07) * 3.2); cam.s *= 1 + .085 * k; const sh = Math.exp(-q * 9) * 7 * K; cam.x += Math.sin(q * 85) * sh / cam.s; cam.y += Math.cos(q * 71) * sh / cam.s; }
  // whip pan: outgoing shot whips left over its last .12 s, incoming whips in over its first .12 s
  const nx = s.i < SH.length - 1 ? SH[s.i + 1] : null; let whip = 0;
  if (nx && nx.tr === 'whip' && nx.t - t < .12) whip = -Math.pow(1 - (nx.t - t) / .12, 2);
  if (s.tr === 'whip' && s.lt < .12) whip = Math.pow(1 - s.lt / .12, 2);
  if (whip) cam.x -= whip * W * .9 / cam.s;
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  ENV_ON = true; OL = OL_ENV; FG = null; scene(s, s.lt, t); if (FG) { FG(); FG = null; } ENV_ON = false;
  if (whip) { bg.clearRect(0, 0, W, H); bg.drawImage(g.canvas, 0, 0); const a = Math.abs(whip); for (const dx of [-1, 1, -2, 2, -3, 3]) { g.globalAlpha = .22; g.drawImage(BUF, dx * 45 * K * a * Math.sign(whip), 0); } g.globalAlpha = 1;
    g.fillStyle = `rgba(255,255,255,${.12 * a})`; for (let i = 0; i < 14; i++) g.fillRect(0, (i * 137 % 19) / 19 * H, W, 6 * K); }
  texture(); vignette(.3);
  for (const f of UI) f();
  // small dramatization tag (owner rule; Manus PASS on idrisi v3): top-centre, never over subs/CTA
  g.save(); g.font = `700 ${34 * K}px Taj, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; const tw = g.measureText('مشاهد تمثيلية').width; g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.roundRect(W / 2 - tw / 2 - 18 * K, 70 * K, tw + 36 * K, 52 * K, 26 * K); g.fill(); g.fillStyle = 'rgba(255,255,255,.78)'; g.fillText('مشاهد تمثيلية', W / 2, 97 * K); g.restore();
  // stone-pillar wipe around a cut (drawn over everything, under nothing)
  if (nx && nx.tr === 'wipe' && nx.t - t < .2) pillar((t - (nx.t - .2)) / .4);
  if (s.tr === 'wipe' && s.lt < .2) pillar((s.lt + .2) / .4);
}
window.EV = [];
window.render = render;
window.READY = true;
</script></body></html>
