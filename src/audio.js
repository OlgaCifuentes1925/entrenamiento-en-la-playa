/* ==========================================================================
   audio.js — Efectos de sonido sintetizados con WebAudio (sin archivos).
   Silenciable con SFX.muted. Se puede sustituir por samples reales luego.
   ========================================================================== */
window.SFX = {
  ctx: null,
  muted: false,

  _ctx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },

  _blip(freq, dur, type = 'square', vol = 0.18, slideTo = null) {
    if (this.muted) return;
    const ctx = this._ctx(); if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur);
  },

  jump()  { this._blip(420, 0.18, 'square', 0.16, 900); },
  point() { this._blip(880, 0.10, 'triangle', 0.12); },
  hit()   {
    this._blip(200, 0.35, 'sawtooth', 0.22, 60);
    setTimeout(() => this._blip(120, 0.4, 'square', 0.18, 40), 60);
  },
  click() { this._blip(660, 0.07, 'square', 0.12); }
};
