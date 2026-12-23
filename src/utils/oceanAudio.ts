// Gentle procedural Web Audio synthesizer for relaxing travel soundscapes
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private padOscs: OscillatorNode[] = [];
  private lfoOsc: OscillatorNode | null = null;
  private isPlaying = false;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public start(preset: 'ocean' | 'aegean' | 'alpine' = 'ocean') {
    this.stop();
    try {
      this.ensureContext();
      if (!this.ctx) return;

      const ctx = this.ctx;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 1.1);
      master.connect(ctx.destination);
      this.masterGain = master;

      // Filtered pink-ish ocean noise buffer
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.01) * 0.45;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = preset === 'ocean' ? 380 : preset === 'aegean' ? 460 : 620;
      filter.Q.value = 0.7;

      // Wave rolling LFO modulating filter frequency
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = preset === 'ocean' ? 0.14 : preset === 'aegean' ? 0.19 : 0.11;
      lfoGain.gain.value = preset === 'ocean' ? 190 : preset === 'aegean' ? 160 : 140;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.55;
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(master);

      noise.start();
      lfo.start();
      this.noiseSource = noise;
      this.lfoOsc = lfo;

      // Warm ambient chord pad
      const freqs =
        preset === 'ocean'
          ? [174.61, 220.0, 261.63, 329.63] // Fmaj7
          : preset === 'aegean'
          ? [196.0, 246.94, 293.66, 369.99] // Gmaj7
          : [164.81, 207.65, 246.94, 329.63]; // Emaj

      this.padOscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = 0.055 / (idx * 0.4 + 1);
        osc.connect(g);
        g.connect(master);
        osc.start();
        return osc;
      });

      this.isPlaying = true;
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  public stop() {
    if (!this.isPlaying && !this.masterGain) return;
    try {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      }
      const oldNoise = this.noiseSource;
      const oldLfo = this.lfoOsc;
      const oldOscs = this.padOscs;
      setTimeout(() => {
        try { oldNoise?.stop(); } catch { /* noop */ }
        try { oldLfo?.stop(); } catch { /* noop */ }
        oldOscs.forEach((o) => { try { o.stop(); } catch { /* noop */ } });
      }, 380);
    } catch {
      // noop
    }
    this.noiseSource = null;
    this.lfoOsc = null;
    this.padOscs = [];
    this.masterGain = null;
    this.isPlaying = false;
  }
}

export const soundEngine = new AmbientSoundEngine();
