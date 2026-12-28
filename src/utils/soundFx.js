let audioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone({ freq = 520, duration = 0.06, type = "sine", volume = 0.06 } = {}) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export function playClick() {
  playTone({ freq: 640, duration: 0.045, type: "triangle", volume: 0.05 });
}

export function playAchievement() {
  playTone({ freq: 523.25, duration: 0.09, type: "triangle", volume: 0.07 });
  setTimeout(() => playTone({ freq: 659.25, duration: 0.09, type: "triangle", volume: 0.07 }), 85);
  setTimeout(() => playTone({ freq: 783.99, duration: 0.16, type: "triangle", volume: 0.08 }), 170);
}

export function playLevelUp() {
  const notes = [440, 554.37, 659.25, 880];
  notes.forEach((freq, idx) => {
    setTimeout(() => playTone({ freq, duration: 0.12, type: "sine", volume: 0.07 }), idx * 80);
  });
}
