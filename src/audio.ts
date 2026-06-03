/**
 * Cute, highly responsive, zero-asset synthesized sound effects
 * built entirely using the browser's Web Audio API.
 * Fully safe, cross-browser, responsive on clicks.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a cute "pop/bubble" click sound for standard buttons
export function playCutePop() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = "sine";
    const now = ctx.currentTime;
    
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
    
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.005, now + 0.12);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.13);
  } catch (e: any) {
    console.warn("AudioContext Pop failed", e?.message || String(e));
  }
}

// Play a swift "groove/chirp" sound when finding a match or randomizing
export function playCuteChirp() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Quick double-frequency chirp
    [0, 0.04].forEach((delay) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(580, now + delay);
      osc.frequency.exponentialRampToValueAtTime(1100, now + delay + 0.035);
      
      gain.gain.setValueAtTime(0.06, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.005, now + delay + 0.035);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + delay);
      osc.stop(now + delay + 0.04);
    });
  } catch (e: any) {
    console.warn("AudioContext Chirp failed", e?.message || String(e));
  }
}

// Play a cute "vinyl needle scratch/drop" noise when track changes or starts
export function playCuteVinylScratch() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(650, now);
    osc.frequency.linearRampToValueAtTime(60, now + 0.2);
    
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(450, now);
    filter.frequency.linearRampToValueAtTime(150, now + 0.2);
    
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.linearRampToValueAtTime(0.005, now + 0.2);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.21);
  } catch (e: any) {
    console.warn("AudioContext Scratch failed", e?.message || String(e));
  }
}

// Play a pleasant chime/bell when stickies are pinned
export function playSweetChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Nice major triadic chord
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      
      gain.gain.setValueAtTime(0.05, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.25);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.26);
    });
  } catch (e: any) {
    console.warn("AudioContext Chime failed", e?.message || String(e));
  }
}

// play simple retro sweep back on prev / note delete
export function playBoop() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.linearRampToValueAtTime(200, now + 0.1);
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.11);
  } catch (e: any) {
    console.warn("AudioContext Boop failed", e?.message || String(e));
  }
}
