/**
 * Oman Tourism - Ambient Web Audio Soundscape
 * Procedural ambient synthesizer: Desert wind, gentle warm harmonic resonance, and ocean wash
 */

class OmanAudioExperience {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.currentTheme = null;
    this.suspendTimeout = null;
    this.masterGain = null;
    this.noiseNode = null;
    this.filterNode = null;
    this.droneGain = null;
    this.oscillators = [];
    this.lfo = null;
    this.onStateChangeCallbacks = [];
  }

  init() {
    if (this.audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.audioCtx = new AudioContext();

    // Master volume gain
    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.setValueAtTime(0, this.audioCtx.currentTime);
    this.masterGain.connect(this.audioCtx.destination);

    this.createWindGenerator();
    this.createAmbientDrone();
  }

  createWindGenerator() {
    if (!this.audioCtx) return;
    // Generate pink noise buffer for realistic breeze
    const bufferSize = this.audioCtx.sampleRate * 4;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.06; // soft amplitude
      b6 = white * 0.115926;
    }

    const whiteNoise = this.audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Resonant bandpass filter mimicking wind moving across canyons and dunes
    this.filterNode = this.audioCtx.createBiquadFilter();
    this.filterNode.type = "bandpass";
    this.filterNode.frequency.setValueAtTime(420, this.audioCtx.currentTime);
    this.filterNode.Q.setValueAtTime(2.5, this.audioCtx.currentTime);

    // LFO for slow breath-like movement
    this.lfo = this.audioCtx.createOscillator();
    this.lfo.frequency.setValueAtTime(0.12, this.audioCtx.currentTime); // ~8 sec wave cycle
    const lfoGain = this.audioCtx.createGain();
    lfoGain.gain.setValueAtTime(220, this.audioCtx.currentTime);
    this.lfo.connect(lfoGain);
    lfoGain.connect(this.filterNode.frequency);

    const windGain = this.audioCtx.createGain();
    windGain.gain.setValueAtTime(0.4, this.audioCtx.currentTime);

    whiteNoise.connect(this.filterNode);
    this.filterNode.connect(windGain);
    windGain.connect(this.masterGain);

    whiteNoise.start(0);
    this.lfo.start(0);
  }

  createAmbientDrone() {
    if (!this.audioCtx) return;
    // Harmonic frequencies rooted in calming Arabian maqam notes (D2, A2, D3, F#3 / A3)
    const freqs = [73.42, 110.0, 146.83, 220.0, 293.66];
    this.droneGain = this.audioCtx.createGain();
    this.droneGain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);

    this.oscillators = freqs.map((freq, idx) => {
      const osc = this.audioCtx.createOscillator();
      const oscGain = this.audioCtx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), this.audioCtx.currentTime);

      // Gentle lowpass to keep it silky smooth
      const lowpass = this.audioCtx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(400, this.audioCtx.currentTime);

      oscGain.gain.setValueAtTime(0.04 / (idx + 1), this.audioCtx.currentTime);
      osc.connect(lowpass);
      lowpass.connect(oscGain);
      oscGain.connect(this.droneGain);
      osc.start(0);
      return osc;
    });

    this.droneGain.connect(this.masterGain);
  }

  fadeIn(duration = 1.2) {
    if (!this.audioCtx) {
      this.init();
    }
    if (this.suspendTimeout) {
      clearTimeout(this.suspendTimeout);
      this.suspendTimeout = null;
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    const now = this.audioCtx.currentTime;
    const currentVal = this.masterGain.gain.value;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(currentVal, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.28, now + duration);
    this.isPlaying = true;
  }

  stop(duration = 0.5) {
    if (this.suspendTimeout) {
      clearTimeout(this.suspendTimeout);
      this.suspendTimeout = null;
    }
    if (this.audioCtx && this.masterGain) {
      const now = this.audioCtx.currentTime;
      const currentVal = this.masterGain.gain.value;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(currentVal, now);
      this.masterGain.gain.linearRampToValueAtTime(0, now + duration);

      this.suspendTimeout = setTimeout(() => {
        if (!this.isPlaying && this.audioCtx && this.audioCtx.state === "running") {
          this.audioCtx.suspend();
        }
        this.suspendTimeout = null;
      }, Math.round(duration * 1000) + 80);
    }

    this.isPlaying = false;
    this.currentTheme = null;
    this.notifyState();
    return false;
  }

  toggle(defaultTheme = null) {
    if (!this.audioCtx) {
      this.init();
    }

    if (this.isPlaying) {
      return this.stop(0.6);
    }

    if (defaultTheme) {
      this.currentTheme = defaultTheme;
      this.setChapterTheme(defaultTheme);
    }
    this.fadeIn(1.5);
    this.notifyState();
    return true;
  }

  playSpecificTheme(themeName) {
    if (!this.audioCtx) {
      this.init();
    }

    // If this chapter's theme is already playing, clicking it again stops the audio
    if (this.isPlaying && this.currentTheme === themeName) {
      return this.stop(0.5);
    }

    this.currentTheme = themeName;
    if (!this.isPlaying) {
      this.fadeIn(1.2);
    }
    this.setChapterTheme(themeName);
    this.notifyState();
    return this.isPlaying;
  }

  setChapterTheme(themeName) {
    if (!this.audioCtx || !this.filterNode) return;
    const now = this.audioCtx.currentTime;

    // Shift frequency mood according to the chapter
    if (themeName === "frankincense" || themeName === "khareef") {
      this.filterNode.frequency.setTargetAtTime(360, now, 2);
      if (this.droneGain) this.droneGain.gain.setTargetAtTime(0.09, now, 1.5);
    } else if (themeName === "fortress") {
      this.filterNode.frequency.setTargetAtTime(320, now, 2);
      if (this.droneGain) this.droneGain.gain.setTargetAtTime(0.10, now, 1.5);
    } else if (themeName === "mountains") {
      this.filterNode.frequency.setTargetAtTime(560, now, 2);
      if (this.droneGain) this.droneGain.gain.setTargetAtTime(0.06, now, 1.5);
    } else if (themeName === "desert") {
      this.filterNode.frequency.setTargetAtTime(280, now, 2);
      if (this.droneGain) this.droneGain.gain.setTargetAtTime(0.12, now, 1.5);
    } else if (themeName === "coast" || themeName === "sea") {
      this.filterNode.frequency.setTargetAtTime(460, now, 2);
      if (this.droneGain) this.droneGain.gain.setTargetAtTime(0.07, now, 1.5);
    } else {
      this.filterNode.frequency.setTargetAtTime(400, now, 2);
      if (this.droneGain) this.droneGain.gain.setTargetAtTime(0.08, now, 1.5);
    }
  }

  onStateChange(cb) {
    this.onStateChangeCallbacks.push(cb);
  }

  notifyState() {
    this.onStateChangeCallbacks.forEach(cb => cb(this.isPlaying, this.currentTheme));
  }
}

window.omanAudio = new OmanAudioExperience();
