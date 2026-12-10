/** Light & Shadow theme switch — final preview integration. */
import { el, svgEl } from "../utils/dom.js";
import { showToast } from "./Modal.js";
let audioContext = null;
function playSwitchSound(dark){
  try{
    const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;
    audioContext ||= new AudioCtx();const ctx=audioContext;
    const emit=()=>{
      const now=ctx.currentTime;
      // A short damped noise transient, like a mechanical latch.
      const len=Math.floor(ctx.sampleRate*.045),buffer=ctx.createBuffer(1,len,ctx.sampleRate),samples=buffer.getChannelData(0);
      for(let i=0;i<len;i++)samples[i]=(Math.random()*2-1)*Math.exp(-i/(ctx.sampleRate*.006));
      const click=ctx.createBufferSource();click.buffer=buffer;
      const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=dark?1250:1850;filter.Q.value=.75;
      const gain=ctx.createGain();gain.gain.value=.15;click.connect(filter).connect(gain).connect(ctx.destination);click.start(now);
      // A quiet, short body resonance: warmer on closing, brighter on opening.
      const tone=ctx.createOscillator(),env=ctx.createGain();tone.type='sine';tone.frequency.setValueAtTime(dark?310:620,now);tone.frequency.exponentialRampToValueAtTime(dark?145:400,now+.085);env.gain.setValueAtTime(.0001,now);env.gain.exponentialRampToValueAtTime(.046,now+.009);env.gain.exponentialRampToValueAtTime(.0001,now+.13);tone.connect(env).connect(ctx.destination);tone.start(now);tone.stop(now+.14);
    };
    if(ctx.state==='suspended')ctx.resume().then(emit).catch(()=>{});else emit();
  }catch{}
}

export function renderPullCordSwitch() {
  const lamp = el("button", {className: "pullcord-widget lamp-switch", attrs: {type: "button", role: "switch", "aria-label": "Toggle dark mode", "aria-checked": "false"}});
  const svg = svgEl("svg", {viewBox: "0 0 200 220", "aria-hidden": "true"});
  svg.innerHTML = "<defs><linearGradient id=\"lamp-beam-gradient\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#e0a34c\" stop-opacity=\".56\"/><stop offset=\"1\" stop-color=\"#e0a34c\" stop-opacity=\".03\"/></linearGradient></defs><g class=\"lamp-beam\"><path d=\"M100 73L65 183Q100 201 135 183Z\" fill=\"url(#lamp-beam-gradient)\"/><ellipse cx=\"100\" cy=\"181\" rx=\"34\" ry=\"12\" fill=\"#d9a254\" opacity=\".13\"/></g><ellipse class=\"lamp-halo\" cx=\"151\" cy=\"174\" rx=\"27\" ry=\"25\" fill=\"#f5b841\" fill-opacity=\".09\"/><rect x=\"67\" y=\"-4\" width=\"66\" height=\"25\" rx=\"12\" fill=\"currentColor\"/><g class=\"lamp-pendant\"><path d=\"M100 20V51\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M89 51Q100 40 111 51L125 73H75Z\" fill=\"currentColor\"/><ellipse class=\"lamp-bulb\" cx=\"100\" cy=\"73\" rx=\"25\" ry=\"4.5\" fill=\"#e8bb72\"/><path class=\"lamp-cord\" d=\"M100 78Q100 95 100 116\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"3 5\"/><g class=\"lamp-pull\" transform=\"translate(100 116)\"><rect class=\"lamp-handle\" x=\"-12\" y=\"0\" width=\"24\" height=\"35\" rx=\"12\"/><circle class=\"lamp-filament\" cy=\"21\" r=\"5\"/></g></g><g transform=\"translate(48 174)\"><g class=\"lamp-sun\" stroke=\"currentColor\" stroke-width=\"3.4\" fill=\"none\"><circle r=\"10\"/><path d=\"M0-20v5m0 30v5M-20 0h5m30 0h5M-14-14l4 4m20 20 4 4M-14 14l4-4m20-20 4-4\"/></g></g><g transform=\"translate(150 174)\"><g class=\"lamp-moon\" stroke=\"currentColor\" stroke-width=\"3.4\" fill=\"none\"><path d=\"M13 9A17 17 0 0 1-5-17A17 17 0 1 0 13 9Z\"/><path class=\"lamp-stars\" d=\"M10-16v8m-4-4h8M22-4v6m-3-3h6\"/></g></g><path class=\"pull-guide\" d=\"M94 202l6 6 6-6\" stroke=\"currentColor\" stroke-width=\"2.4\"/>";
  lamp.appendChild(svg);
  const lampCord = svg.querySelector(".lamp-cord"), lampPull = svg.querySelector(".lamp-pull");
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isNight = false, drag = null, raf = 0, offset = 0, interacted = false, cueTimer;
  function setTheme(dark, notify = true) {
    isNight = dark;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    lamp.setAttribute("aria-checked", String(dark));
    try { localStorage.setItem("tharun-theme", dark ? "dark" : "light"); } catch {}
    if (notify) { playSwitchSound(dark); showToast(dark ? "Darkroom Mode Activated" : "Warm Ivory Day Mode Activated"); }
  }
  try { if (localStorage.getItem("tharun-theme") === "dark") setTheme(true, false); } catch {}
  function cancelCue() { interacted = true; clearTimeout(cueTimer); cancelAnimationFrame(raf); }
  function drawPull(y) { offset = y; lampCord.setAttribute("d", `M100 78Q100 ${95+y*.45} 100 ${116+y}`); lampPull.setAttribute("transform", `translate(100 ${116+y})`); }
  function returnCord() {
    cancelAnimationFrame(raf);
    if (reduced()) { drawPull(0); return; }
    const from = offset, start = performance.now();
    function step(now) { const t = (now-start)/1000; if (t >= .7) { drawPull(0); return; } drawPull(from*Math.exp(-9*t)*Math.cos(21*t)); raf = requestAnimationFrame(step); }
    raf = requestAnimationFrame(step);
  }
  function toggleLamp() { cancelCue(); setTheme(!isNight); if (!reduced() && offset < 4) drawPull(27); returnCord(); }
  lamp.addEventListener("pointerdown", e => { if (e.button !== 0 || drag) return; cancelCue(); drag = {id: e.pointerId, y: e.clientY}; lamp.setPointerCapture(e.pointerId); });
  lamp.addEventListener("pointermove", e => { if (!drag || e.pointerId !== drag.id || reduced()) return; drawPull(Math.min(42, Math.max(0, (e.clientY-drag.y)*220/lamp.clientHeight))); });
  lamp.addEventListener("pointerup", e => { if (!drag || e.pointerId !== drag.id) return; drag = null; toggleLamp(); });
  lamp.addEventListener("pointercancel", e => { if (!drag || e.pointerId !== drag.id) return; drag = null; returnCord(); });
  lamp.addEventListener("click", e => { if (e.detail === 0) toggleLamp(); });
  const init = () => {
    if (!reduced()) cueTimer = setTimeout(() => {
      if (interacted || reduced()) return;
      const start = performance.now();
      function cue(now) { if (interacted) return; const t = Math.min(1,(now-start)/720); drawPull(18*Math.sin(Math.PI*t)**2); if (t < 1) raf = requestAnimationFrame(cue); else drawPull(0); }
      raf = requestAnimationFrame(cue);
    },850);
    return () => { cancelCue(); drawPull(0); };
  };
  return {element: lamp, init};
}
