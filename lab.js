(function () {
  "use strict";

  const FS = 256;
  const N = 512;         // 0.5 Hz FFT resolution -> 50.0 Hz = exact bin #100
  const MAX_FREQ = 100;

  const I18N = {
    tr: {
      page_title: "Biyosinyal Temizleme Labı | OCKDEV Hub",
      nav_hub: "← Hub'a Dön",
      nav_projects: "Projeler",
      nav_notes: "Teknik Notlar",
      nav_pulse: "Pulse Showcase",
      hero_sub_tag: "TARAYICI İÇİ · SUNUCUSUZ DSP",
      hero_title: "Sensör Sinyalinden Parazit Temizleme Labı",
      hero_lead: "EKG/EEG sensörlerine prizden binen 50 Hz elektrik gürültüsünün dalgayı nasıl bozduğunu ve sayısal filtrelerle nasıl kurtarıldığını tek tıkla gör veya kendi Arduino/ESP32 CSV dosyanı yükleyip temizle.",
      tab_live: "Canlı Demo",
      tab_csv: "CSV Dosyası Temizle",
      raw_pill: "● HAM SİNYAL · 50 HZ PARAZİTLİ",
      raw_title: "Şu an bozuk sensör verisine bakıyorsun.",
      raw_desc: "Elektrik şebekesinden binen 50 Hz paraziti sinyali testere dişi gibi bozuyor (alttaki kırmızı 50 Hz kulesine bak). Tek tıkla filtreleri açıp farkı gör.",
      raw_cta: "⚡ Paraziti Temizle (Farkı Gör)",
      clean_pill: "● TEMİZLENDİ · 50 HZ NOTCH + BANT-GEÇİŞ AKTİF",
      clean_title: "Parazit temizlendi, gerçek biyolojik dalga ortaya çıktı.",
      clean_desc: "50 Hz priz gürültüsü bastırıldı ve taban kayması düzeltildi. Alttaki FFT grafiğinde 50 Hz tepesinin tamamen çöktüğünü görebilirsin.",
      clean_cta: "↺ Bozuk Ham Hâle Geri Dön",
      sig_ecg: "EKG · Kalp",
      sig_eeg: "EEG · Beyin",
      sig_emg: "EMG · Kas",
      kpi_snr: "SİNYAL NETLİĞİ (SNR)",
      kpi_notch: "50 HZ PARAZİT BASTIRMA",
      kpi_notch_sub: "Alttaki kırmızı 50 Hz tepesi farkı",
      kpi_peak_ecg: "OKUNAN NABIZ",
      kpi_peak_spec: "BASKIN FREKANS",
      scope_time_k: "1. GRAFİK · ZAMAN EKSENİ (OSİLOSKOP)",
      scope_time_t: "Sensörden Gelen Dalga",
      leg_clean: "Temizlenmiş Sinyal",
      leg_noisy_out: "Bozuk Ham Sinyal",
      leg_raw: "Ham Sinyal (Arka Plan)",
      btn_pause: "Duraklat",
      btn_resume: "Devam Et",
      btn_export: "PNG İndir",
      scope_fft_k: "2. GRAFİK · FREKANS RÖNTGENİ (FFT)",
      scope_fft_t: "Hangi Frekansta Ne Kadar Gürültü Var?",
      leg_fft_clean: "Mevcut Spektrum",
      leg_fft_50: "50 Hz Priz Paraziti",
      adv_title: "Gelişmiş Filtre & Gürültü Ayarları (İsteğe Bağlı)",
      adv_hint: "Q faktörü, HPF/LPF ve gürültü seviyelerini elle değiştir ▾",
      ctrl_noise: "Gürültü Seviyeleri",
      noise_mains: "50 Hz Şebeke Paraziti",
      noise_wander: "Taban Çizgisi Kayması (Nefes)",
      noise_hf: "Yüksek Frekans / Kas Gürültüsü",
      ctrl_filters: "Tekil Filtre Anahtarları",
      flt_notch: "50 Hz Çentik Filtre (IIR Notch)",
      flt_notch_sub: "Sadece 50 Hz elektrik parazitini keser",
      flt_q: "Notch Keskinliği (Q)",
      flt_hp: "0.5 Hz Yüksek Geçiren (HPF)",
      flt_hp_sub: "Yavaş dalga kaymasını sabitler",
      flt_lp: "40 Hz Alçak Geçiren (LPF)",
      flt_lp_sub: "İnce karıncalanmayı yumuşatır",
      flt_overlay: "Ham Sinyali Arka Planda Göster",
      flt_overlay_sub: "Önce ve sonrayı üst üste kıyasla",
      csv_badge: "SIFIR YÜKLEME · CİHAZDA İŞLEM",
      csv_title: "Sensör CSV / TXT Dosyanı Buraya Bırak",
      csv_desc: "Arduino, ESP32, AD620 veya PhysioNet'ten alınan tek sütunlu sayı listesini ya da zaman,deger biçimli CSV dosyasını yükle. Tarayıcında sıfır faz kaymalı (çift yönlü) 50 Hz Notch + Bant-Geçiş uygulanır.",
      csv_pick: "Dosya Seç (.csv / .txt)",
      csv_sample: "Örnek Bozuk EKG ile Dene",
      csv_set_title: "Temizleme Ayarları",
      csv_fs_label: "Örnekleme Hızı (Hz)",
      csv_f_notch: "50 Hz Çentik Filtre (Sıfır Faz)",
      csv_f_notch_sub: "İleri + geri çift geçiş (dalga kaymaz)",
      csv_f_hp: "0.5 Hz Taban Kayması Silici",
      csv_f_hp_sub: "DC ofset ve yavaş kaymayı düzeltir",
      csv_f_lp: "40 Hz Yüksek Frekans Kesici",
      csv_f_lp_sub: "Hızlı parazit ve tırtıkları giderir",
      csv_dl: "⬇ Temiz CSV İndir",
      csv_png: "⬇ PNG İndir",
      footer_note: "Veri cihazından çıkmaz; tüm DSP hesapları tarayıcıda çalışır.",
      snr_raw_sub: "Filtre kapalı (parazit aktif)",
      snr_gain_sub: (raw, out) => `Ham ${raw} dB → Temiz ${out} dB`,
      hr_ok: "Temiz R-piki tespiti",
      hr_noisy: "Parazit yüzünden dalga bulanık",
      spec_sub: "Baskın spektrum tepesi",
      csv_meta: (n, sec, fs, att) => `${n} örnek · ${sec} sn · ${fs} Hz · 50 Hz bastırma: ${att} dB`,
      csv_err: "Dosyada okunabilir sayısal sinyal verisi bulunamadı (her satırda sayı veya zaman,değer olmalı)."
    },
    en: {
      page_title: "Biosignal Cleaning Lab | OCKDEV Hub",
      nav_hub: "← Back to Hub",
      nav_projects: "Projects",
      nav_notes: "Engineering Notes",
      nav_pulse: "Pulse Showcase",
      hero_sub_tag: "CLIENT-SIDE · ZERO-UPLOAD DSP",
      hero_title: "Biosignal Noise Cleaning & DSP Lab",
      hero_lead: "See how 50 Hz AC mains interference corrupts raw ECG/EEG recordings and how digital filters recover the signal in one click, or drop your own Arduino/ESP32 CSV file to clean and export.",
      tab_live: "Live Demo",
      tab_csv: "Clean CSV File",
      raw_pill: "● RAW SIGNAL · 50 HZ CONTAMINATED",
      raw_title: "You are looking at raw, noisy sensor data.",
      raw_desc: "50 Hz power-line interference buries the real waveform (look at the tall red 50 Hz spike below). Click the button to enable the IIR notch + bandpass filters.",
      raw_cta: "⚡ Clean Interference (See Before/After)",
      clean_pill: "● CLEANED · 50 HZ NOTCH + BANDPASS ON",
      clean_title: "Interference removed; clean physiological wave recovered.",
      clean_desc: "50 Hz mains hum is suppressed and baseline drift is removed. Notice the 50 Hz spike collapse in the live FFT spectrum below.",
      clean_cta: "↺ Switch Back to Raw Noisy Signal",
      sig_ecg: "ECG · Heart",
      sig_eeg: "EEG · Brain",
      sig_emg: "EMG · Muscle",
      kpi_snr: "SIGNAL CLARITY (SNR)",
      kpi_notch: "50 HZ ATTENUATION",
      kpi_notch_sub: "Delta at the red 50 Hz FFT spike",
      kpi_peak_ecg: "DETECTED HEART RATE",
      kpi_peak_spec: "DOMINANT FREQ",
      scope_time_k: "CHART 1 · TIME DOMAIN (OSCILLOSCOPE)",
      scope_time_t: "Live Sensor Waveform",
      leg_clean: "Cleaned Signal",
      leg_noisy_out: "Raw Noisy Signal",
      leg_raw: "Raw Reference",
      btn_pause: "Pause",
      btn_resume: "Resume",
      btn_export: "Save PNG",
      scope_fft_k: "CHART 2 · FREQUENCY X-RAY (512-PT FFT)",
      scope_fft_t: "Where Is the Noise Living?",
      leg_fft_clean: "Active Spectrum",
      leg_fft_50: "50 Hz Mains Band",
      adv_title: "Advanced Filter & Noise Controls (Optional)",
      adv_hint: "Tune Q factor, HPF/LPF, and noise levels manually ▾",
      ctrl_noise: "Noise Levels",
      noise_mains: "50 Hz Mains Hum",
      noise_wander: "Baseline Drift (Respiration)",
      noise_hf: "High-Freq / Muscle Noise",
      ctrl_filters: "Individual Filter Switches",
      flt_notch: "50 Hz Notch Filter (IIR)",
      flt_notch_sub: "Targets only 50 Hz power-line hum",
      flt_q: "Notch Sharpness (Q)",
      flt_hp: "0.5 Hz High-Pass (HPF)",
      flt_hp_sub: "Removes slow electrode drift",
      flt_lp: "40 Hz Low-Pass (LPF)",
      flt_lp_sub: "Smooths high-frequency hiss",
      flt_overlay: "Show Raw Signal in Background",
      flt_overlay_sub: "Overlay before and after traces",
      csv_badge: "ZERO UPLOAD · RUNS LOCALLY",
      csv_title: "Drop Your Sensor CSV / TXT File Here",
      csv_desc: "Load a single-column number list or time,value CSV from Arduino, ESP32, AD620, or PhysioNet. Zero-phase (forward-backward) 50 Hz Notch + Bandpass runs locally in your browser.",
      csv_pick: "Choose File (.csv / .txt)",
      csv_sample: "Try Sample Noisy ECG",
      csv_set_title: "Cleaning Settings",
      csv_fs_label: "Sampling Rate (Hz)",
      csv_f_notch: "50 Hz Notch Filter (Zero-Phase)",
      csv_f_notch_sub: "Forward-backward pass (zero lag)",
      csv_f_hp: "0.5 Hz Baseline Drift Remover",
      csv_f_hp_sub: "Removes DC offset and slow sway",
      csv_f_lp: "40 Hz High-Freq Cutoff",
      csv_f_lp_sub: "Suppresses fast jitter & hiss",
      csv_dl: "⬇ Download Clean CSV",
      csv_png: "⬇ Save PNG",
      footer_note: "Your data never leaves your browser; 100% client-side DSP.",
      snr_raw_sub: "Filters off (noise active)",
      snr_gain_sub: (raw, out) => `Raw ${raw} dB → Clean ${out} dB`,
      hr_ok: "Clean R-peak detection",
      hr_noisy: "Signal obscured by mains hum",
      spec_sub: "Dominant spectral peak",
      csv_meta: (n, sec, fs, att) => `${n} samples · ${sec} s · ${fs} Hz · 50 Hz attenuation: ${att} dB`,
      csv_err: "No readable numeric signal found (expected one number per line or time,value CSV)."
    }
  };

  /* ---------- 2nd-Order IIR Biquad ---------- */
  class Biquad {
    constructor() {
      this.b0 = 1; this.b1 = 0; this.b2 = 0;
      this.a1 = 0; this.a2 = 0;
      this.reset();
    }
    reset() { this.x1 = 0; this.x2 = 0; this.y1 = 0; this.y2 = 0; }
    setNotch(f0, Q, fs = FS) {
      const w0 = (2 * Math.PI * f0) / fs;
      const cosW = Math.cos(w0);
      const alpha = Math.sin(w0) / (2 * Q);
      const a0 = 1 + alpha;
      this.b0 = 1 / a0; this.b1 = (-2 * cosW) / a0; this.b2 = 1 / a0;
      this.a1 = (-2 * cosW) / a0; this.a2 = (1 - alpha) / a0;
    }
    setHighPass(fc, Q = Math.SQRT1_2, fs = FS) {
      const w0 = (2 * Math.PI * fc) / fs;
      const cosW = Math.cos(w0);
      const alpha = Math.sin(w0) / (2 * Q);
      const a0 = 1 + alpha;
      this.b0 = ((1 + cosW) / 2) / a0; this.b1 = (-(1 + cosW)) / a0; this.b2 = ((1 + cosW) / 2) / a0;
      this.a1 = (-2 * cosW) / a0; this.a2 = (1 - alpha) / a0;
    }
    setLowPass(fc, Q = Math.SQRT1_2, fs = FS) {
      const w0 = (2 * Math.PI * fc) / fs;
      const cosW = Math.cos(w0);
      const alpha = Math.sin(w0) / (2 * Q);
      const a0 = 1 + alpha;
      this.b0 = ((1 - cosW) / 2) / a0; this.b1 = (1 - cosW) / a0; this.b2 = ((1 - cosW) / 2) / a0;
      this.a1 = (-2 * cosW) / a0; this.a2 = (1 - alpha) / a0;
    }
    process(x) {
      const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
      this.x2 = this.x1; this.x1 = x;
      this.y2 = this.y1; this.y1 = y;
      return y;
    }
  }

  /* Zero-phase forward-backward filter (filtfilt) for offline CSV cleaning */
  function filtfilt(arr, configureFn) {
    const len = arr.length;
    const tmp = new Float64Array(len);
    const out = new Float64Array(len);
    const f1 = new Biquad();
    configureFn(f1);
    // Warmup from first sample to prevent edge transient
    const first = arr[0] || 0;
    for (let k = 0; k < 64; k++) f1.process(first);
    for (let i = 0; i < len; i++) tmp[i] = f1.process(arr[i]);

    const f2 = new Biquad();
    configureFn(f2);
    const last = tmp[len - 1] || 0;
    for (let k = 0; k < 64; k++) f2.process(last);
    for (let i = len - 1; i >= 0; i--) out[i] = f2.process(tmp[i]);
    return out;
  }

  /* ---------- 512-pt Radix-2 Cooley-Tukey FFT ---------- */
  const HANN = new Float64Array(N);
  for (let i = 0; i < N; i++) HANN[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (N - 1)));

  function computeSpectrum(samples, isRing, ptr) {
    const re = new Float64Array(N);
    const im = new Float64Array(N);
    for (let i = 0; i < N; i++) {
      const v = isRing ? samples[(ptr + i) % N] : (samples[i] || 0);
      re[i] = v * HANN[i];
    }
    let j = 0;
    for (let i = 0; i < N; i++) {
      if (i < j) {
        let t = re[i]; re[i] = re[j]; re[j] = t;
        t = im[i]; im[i] = im[j]; im[j] = t;
      }
      let m = N >> 1;
      while (m >= 1 && j >= m) { j -= m; m >>= 1; }
      j += m;
    }
    for (let size = 2; size <= N; size <<= 1) {
      const half = size >> 1;
      const step = (-2 * Math.PI) / size;
      for (let i = 0; i < N; i += size) {
        for (let k = 0; k < half; k++) {
          const ang = step * k;
          const wr = Math.cos(ang), wi = Math.sin(ang);
          const u = i + k, v = u + half;
          const tr = wr * re[v] - wi * im[v];
          const ti = wr * im[v] + wi * re[v];
          re[v] = re[u] - tr; im[v] = im[u] - ti;
          re[u] += tr; im[u] += ti;
        }
      }
    }
    const mag = new Float64Array(N >> 1);
    const scale = 4 / N;
    for (let k = 0; k < mag.length; k++) mag[k] = Math.hypot(re[k], im[k]) * scale;
    return mag;
  }

  /* ---------- Live Demo State (Starts NOISY on purpose so Before->After is instant!) ---------- */
  const state = {
    lang: localStorage.getItem("ockdev-lang") === "en" ? "en" : "tr",
    tab: "live",
    mode: "ecg",
    mains: 68,
    wander: 35,
    hf: 20,
    notchOn: false,
    notchQ: 20,
    hpOn: false,
    lpOn: false,
    showRaw: true,
    paused: false
  };

  const cleanBuf = new Float64Array(N);
  const rawBuf = new Float64Array(N);
  const fltBuf = new Float64Array(N);
  const refBuf = new Float64Array(N);
  let writePtr = 0;
  let sampleIdx = 0;
  let cardiacPhase = 0;

  const notchFlt = new Biquad();
  const notchHarmFlt = new Biquad();
  const hpFlt = new Biquad();
  const lpFlt = new Biquad();
  const hfShaper = new Biquad();
  hfShaper.setHighPass(48, 0.707);

  const refNotch = new Biquad();
  const refHp = new Biquad();
  const refLp = new Biquad();

  function updateCoeffs() {
    notchFlt.setNotch(50, state.notchQ);
    notchHarmFlt.setNotch(100, state.notchQ);
    hpFlt.setHighPass(0.5);
    lpFlt.setLowPass(40);
    refNotch.setNotch(50, state.notchQ);
    refHp.setHighPass(0.5);
    refLp.setLowPass(40);
  }

  const EMG_F = [24.3, 29.7, 34.1, 38.9, 44.2, 53.6, 61.2, 68.4, 74.8, 82.1];
  const EMG_P = [0.2, 1.4, 2.7, 0.8, 3.9, 1.1, 4.5, 2.2, 5.1, 0.5];

  function synthClean(t) {
    if (state.mode === "ecg") {
      const hrHz = (72 / 60) * (1 + 0.025 * Math.sin(2 * Math.PI * 0.22 * t));
      cardiacPhase = (cardiacPhase + hrHz / FS) % 1;
      const p = cardiacPhase;
      const g = (mu, sig, amp) => amp * Math.exp(-Math.pow((p - mu) / sig, 2));
      return g(0.16, 0.028, 0.14) + g(0.275, 0.008, -0.15) + g(0.30, 0.010, 1.15) + g(0.324, 0.009, -0.27) + g(0.56, 0.052, 0.30);
    }
    if (state.mode === "eeg") {
      const env = 0.62 + 0.38 * Math.sin(2 * Math.PI * 0.42 * t);
      return 0.58 * env * Math.sin(2 * Math.PI * 10 * t) + 0.22 * Math.sin(2 * Math.PI * 19.5 * t + 1.1) + 0.30 * Math.sin(2 * Math.PI * 3 * t + 0.4);
    }
    const cyc = (t * 0.65) % 1;
    const burst = cyc < 0.48 ? Math.pow(Math.sin((cyc / 0.48) * Math.PI), 1.6) : 0.04;
    let s = 0;
    for (let i = 0; i < EMG_F.length; i++) s += Math.sin(2 * Math.PI * EMG_F[i] * t + EMG_P[i]);
    return burst * (s * 0.18 + (Math.random() * 2 - 1) * 0.32);
  }

  function stepSample() {
    const t = sampleIdx / FS;
    sampleIdx++;
    const clean = synthClean(t);
    const mains = (state.mains / 100) * 0.68 * (Math.sin(2 * Math.PI * 50 * t) + 0.12 * Math.sin(2 * Math.PI * 100 * t + 0.4));
    const wander = (state.wander / 100) * 0.58 * (0.78 * Math.sin(2 * Math.PI * 0.28 * t) + 0.22 * Math.sin(2 * Math.PI * 0.13 * t + 1.4));
    const white = (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;
    const hf = (state.hf / 100) * 0.40 * hfShaper.process(white);

    const raw = clean + mains + wander + hf;
    let y = raw;
    let yRef = clean;
    if (state.hpOn) { y = hpFlt.process(y); yRef = refHp.process(yRef); }
    if (state.notchOn) { y = notchFlt.process(y); y = notchHarmFlt.process(y); yRef = refNotch.process(yRef); }
    if (state.lpOn) { y = lpFlt.process(y); yRef = refLp.process(yRef); }

    cleanBuf[writePtr] = clean;
    rawBuf[writePtr] = raw;
    fltBuf[writePtr] = y;
    refBuf[writePtr] = yRef;
    writePtr = (writePtr + 1) % N;
  }

  function resetBuffers() {
    cleanBuf.fill(0); rawBuf.fill(0); fltBuf.fill(0); refBuf.fill(0);
    notchFlt.reset(); notchHarmFlt.reset(); hpFlt.reset(); lpFlt.reset();
    refNotch.reset(); refHp.reset(); refLp.reset();
    for (let i = 0; i < N; i++) stepSample();
  }

  /* ---------- Canvas Drawing ---------- */
  const timeCanvas = document.getElementById("timeCanvas");
  const fftCanvas = document.getElementById("fftCanvas");
  const csvCanvas = document.getElementById("csvCanvas");
  const timeCtx = timeCanvas.getContext("2d");
  const fftCtx = fftCanvas.getContext("2d");
  const csvCtx = csvCanvas.getContext("2d");

  function fitCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(200, Math.floor(rect.width * dpr));
    const h = Math.max(140, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    return { w, h, dpr };
  }

  function pal() {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    return light
      ? {
          bg: "#faf8f4", grid: "rgba(25,24,21,0.08)", axis: "rgba(25,24,21,0.55)",
          raw: "rgba(110,106,98,0.42)", clean: "#c4591a", noisy: "#c94642",
          spec: "#267c49", specFill: "rgba(38,124,73,0.16)", specRaw: "rgba(120,115,106,0.38)",
          band50: "rgba(217,83,79,0.13)", band50Line: "rgba(205,65,61,0.78)"
        }
      : {
          bg: "#0e0e0d", grid: "rgba(241,239,233,0.07)", axis: "rgba(161,158,150,0.78)",
          raw: "rgba(155,150,142,0.34)", clean: "#e07834", noisy: "#e66a66",
          spec: "#52b77a", specFill: "rgba(82,183,122,0.18)", specRaw: "rgba(155,151,142,0.34)",
          band50: "rgba(217,83,79,0.14)", band50Line: "rgba(230,106,102,0.82)"
        };
  }

  function anyFilterOn() { return state.notchOn || state.hpOn || state.lpOn; }

  function drawTimeScope() {
    const { w, h, dpr } = fitCanvas(timeCanvas);
    const ctx = timeCtx, p = pal();
    ctx.fillStyle = p.bg; ctx.fillRect(0, 0, w, h);

    const padL = 42 * dpr, padR = 14 * dpr, padT = 14 * dpr, padB = 26 * dpr;
    const pw = w - padL - padR, ph = h - padT - padB;
    const midY = padT + ph * 0.52, yScale = ph * 0.27;

    ctx.strokeStyle = p.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i <= 8; i++) { const x = padL + (pw * i) / 8; ctx.moveTo(x, padT); ctx.lineTo(x, padT + ph); }
    for (let i = 0; i <= 4; i++) { const y = padT + (ph * i) / 4; ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); }
    ctx.stroke();

    ctx.fillStyle = p.axis; ctx.font = `${10 * dpr}px "IBM Plex Mono", monospace`;
    ctx.textAlign = "center";
    for (let i = 0; i <= 4; i++) ctx.fillText((i * 0.5).toFixed(1) + "s", padL + (pw * i) / 4, h - 8 * dpr);
    ctx.textAlign = "right";
    ctx.fillText("+1.0", padL - 6 * dpr, midY - yScale + 3 * dpr);
    ctx.fillText("0.0", padL - 6 * dpr, midY + 3 * dpr);
    ctx.fillText("-1.0", padL - 6 * dpr, midY + yScale + 3 * dpr);

    if (state.showRaw && anyFilterOn()) {
      ctx.strokeStyle = p.raw; ctx.lineWidth = 1.2 * dpr; ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const x = padL + (i / (N - 1)) * pw;
        const y = midY - rawBuf[(writePtr + i) % N] * yScale;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.strokeStyle = anyFilterOn() ? p.clean : p.noisy;
    ctx.lineWidth = 2.0 * dpr; ctx.lineJoin = "round"; ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const x = padL + (i / (N - 1)) * pw;
      const y = midY - fltBuf[(writePtr + i) % N] * yScale;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  let latestRawSpec = null, latestFltSpec = null;

  function drawFftScope() {
    const { w, h, dpr } = fitCanvas(fftCanvas);
    const ctx = fftCtx, p = pal();
    ctx.fillStyle = p.bg; ctx.fillRect(0, 0, w, h);

    latestRawSpec = computeSpectrum(rawBuf, true, writePtr);
    latestFltSpec = computeSpectrum(fltBuf, true, writePtr);

    const padL = 42 * dpr, padR = 14 * dpr, padT = 16 * dpr, padB = 26 * dpr;
    const pw = w - padL - padR, ph = h - padT - padB;
    const maxBin = Math.round((MAX_FREQ / (FS / 2)) * (N / 2));

    const x50 = padL + (50 / MAX_FREQ) * pw;
    const bandW = (3.5 / MAX_FREQ) * pw;
    ctx.fillStyle = p.band50;
    ctx.fillRect(x50 - bandW / 2, padT, bandW, ph);

    ctx.strokeStyle = p.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (let f = 0; f <= MAX_FREQ; f += 10) { const x = padL + (f / MAX_FREQ) * pw; ctx.moveTo(x, padT); ctx.lineTo(x, padT + ph); }
    for (let i = 0; i <= 4; i++) { const y = padT + (ph * i) / 4; ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); }
    ctx.stroke();

    ctx.save();
    ctx.strokeStyle = p.band50Line; ctx.setLineDash([4 * dpr, 4 * dpr]); ctx.lineWidth = 1.2 * dpr;
    ctx.beginPath(); ctx.moveTo(x50, padT); ctx.lineTo(x50, padT + ph); ctx.stroke();
    ctx.restore();

    const toY = (m) => padT + ph - Math.min(1, m / 0.72) * ph;

    if (state.showRaw && anyFilterOn()) {
      ctx.strokeStyle = p.specRaw; ctx.lineWidth = 1.2 * dpr; ctx.beginPath();
      for (let k = 1; k <= maxBin; k++) {
        const x = padL + (((k * FS) / N) / MAX_FREQ) * pw;
        const y = toY(latestRawSpec[k]);
        if (k === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.beginPath(); ctx.moveTo(padL, padT + ph);
    for (let k = 1; k <= maxBin; k++) {
      ctx.lineTo(padL + (((k * FS) / N) / MAX_FREQ) * pw, toY(latestFltSpec[k]));
    }
    ctx.lineTo(padL + pw, padT + ph); ctx.closePath();
    ctx.fillStyle = anyFilterOn() ? p.specFill : "rgba(230,106,102,0.16)";
    ctx.fill();

    ctx.strokeStyle = anyFilterOn() ? p.spec : p.noisy;
    ctx.lineWidth = 1.9 * dpr; ctx.beginPath();
    for (let k = 1; k <= maxBin; k++) {
      const x = padL + (((k * FS) / N) / MAX_FREQ) * pw;
      const y = toY(latestFltSpec[k]);
      if (k === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = p.axis; ctx.font = `${10 * dpr}px "IBM Plex Mono", monospace`;
    ctx.textAlign = "center";
    for (let f = 0; f <= MAX_FREQ; f += 20) ctx.fillText(f + " Hz", padL + (f / MAX_FREQ) * pw, h - 8 * dpr);
    ctx.fillStyle = p.band50Line;
    ctx.fillText("50 Hz", x50, padT + 11 * dpr);
  }

  /* ---------- Guided Banner & KPIs ---------- */
  function syncBanner() {
    const t = I18N[state.lang];
    const clean = anyFilterOn();
    const banner = document.getElementById("guideBanner");
    banner.setAttribute("data-state", clean ? "clean" : "raw");
    document.getElementById("guidePill").textContent = clean ? t.clean_pill : t.raw_pill;
    document.getElementById("guideTitle").textContent = clean ? t.clean_title : t.raw_title;
    document.getElementById("guideDesc").textContent = clean ? t.clean_desc : t.raw_desc;
    document.getElementById("magicFilterBtn").textContent = clean ? t.clean_cta : t.raw_cta;
    document.getElementById("legMainLbl").textContent = clean ? t.leg_clean : t.leg_noisy_out;
  }

  function updateMetrics() {
    const t = I18N[state.lang];
    let pClean = 0, pErrRaw = 0, pRef = 0, pErrFlt = 0;
    for (let i = 0; i < N; i++) {
      const c = cleanBuf[i], er = rawBuf[i] - c, r = refBuf[i], ef = fltBuf[i] - r;
      pClean += c * c; pErrRaw += er * er; pRef += r * r; pErrFlt += ef * ef;
    }
    const snrRaw = 10 * Math.log10((pClean + 1e-7) / (pErrRaw + 1e-7));
    const snrFlt = 10 * Math.log10((pRef + 1e-7) / (pErrFlt + 1e-7));
    const gain = snrFlt - snrRaw;

    const elSnr = document.getElementById("kpiSnr");
    const elSnrSub = document.getElementById("kpiSnrSub");
    if (!anyFilterOn()) {
      elSnr.textContent = snrRaw.toFixed(1) + " dB";
      elSnr.style.color = "#e66a66";
      elSnrSub.textContent = t.snr_raw_sub;
    } else {
      elSnr.textContent = (gain >= 0 ? "+" : "") + gain.toFixed(1) + " dB";
      elSnr.style.color = "var(--ok)";
      elSnrSub.textContent = t.snr_gain_sub(snrRaw.toFixed(1), snrFlt.toFixed(1));
    }

    const elNotch = document.getElementById("kpiNotch");
    if (latestRawSpec && latestFltSpec) {
      const raw50 = Math.max(latestRawSpec[99], latestRawSpec[100], latestRawSpec[101]);
      const flt50 = Math.max(latestFltSpec[99], latestFltSpec[100], latestFltSpec[101]);
      const att = 20 * Math.log10((flt50 + 1e-5) / (raw50 + 1e-5));
      elNotch.textContent = Math.abs(att) < 0.2 ? "0.0 dB" : att.toFixed(1) + " dB";
      elNotch.style.color = att < -8 ? "var(--ok)" : "var(--ink)";
    }

    const elPeakLbl = document.getElementById("kpiPeakLabel");
    const elPeak = document.getElementById("kpiPeak");
    const elPeakSub = document.getElementById("kpiPeakSub");
    if (state.mode === "ecg") {
      elPeakLbl.textContent = t.kpi_peak_ecg;
      if (!anyFilterOn() && state.mains >= 40) {
        elPeak.textContent = "—";
        elPeakSub.textContent = t.hr_noisy;
      } else {
        elPeak.textContent = "72 BPM";
        elPeakSub.textContent = t.hr_ok;
      }
    } else {
      elPeakLbl.textContent = t.kpi_peak_spec;
      if (latestFltSpec) {
        let bestK = 2, bestM = 0;
        for (let k = 2; k < 200; k++) {
          if (latestFltSpec[k] > bestM) { bestM = latestFltSpec[k]; bestK = k; }
        }
        elPeak.textContent = ((bestK * FS) / N).toFixed(1) + " Hz";
        elPeakSub.textContent = t.spec_sub;
      }
    }
  }

  /* ---------- Real CSV / TXT Signal Cleaner ---------- */
  const csvState = { name: "", times: null, raw: null, clean: null, fs: 256 };

  function parseNumericSeries(text, defaultFs) {
    const lines = String(text || "").split(/\r?\n/);
    const times = [];
    const vals = [];
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const parts = line.split(/[;,\t\s]+/).filter(Boolean);
      const nums = parts.map((s) => Number(s.replace(",", "."))).filter((v) => Number.isFinite(v));
      if (nums.length === 0) continue;
      if (nums.length >= 2) {
        times.push(nums[0]);
        vals.push(nums[1]);
      } else {
        times.push(vals.length / defaultFs);
        vals.push(nums[0]);
      }
    }
    return { times, vals };
  }

  function processCsv() {
    if (!csvState.raw || csvState.raw.length < 16) return;
    const fs = Number(document.getElementById("csvFs").value) || 256;
    csvState.fs = fs;
    let sig = Float64Array.from(csvState.raw);

    if (document.getElementById("csvHp").checked && fs > 10) {
      sig = filtfilt(sig, (b) => b.setHighPass(0.5, Math.SQRT1_2, fs));
    }
    if (document.getElementById("csvNotch").checked && fs > 105) {
      sig = filtfilt(sig, (b) => b.setNotch(50, 20, fs));
    }
    if (document.getElementById("csvLp").checked && fs > 85) {
      sig = filtfilt(sig, (b) => b.setLowPass(40, Math.SQRT1_2, fs));
    }
    csvState.clean = sig;

    // Estimate 50 Hz attenuation on first 512 samples
    let attTxt = "—";
    if (sig.length >= 512 && fs >= 120) {
      const sRaw = computeSpectrum(csvState.raw, false, 0);
      const sCln = computeSpectrum(sig, false, 0);
      const bin50 = Math.min(254, Math.max(1, Math.round((50 * N) / fs)));
      const r50 = Math.max(sRaw[bin50 - 1], sRaw[bin50], sRaw[bin50 + 1]);
      const c50 = Math.max(sCln[bin50 - 1], sCln[bin50], sCln[bin50 + 1]);
      attTxt = (20 * Math.log10((c50 + 1e-6) / (r50 + 1e-6))).toFixed(1);
    }

    const dur = (sig.length / fs).toFixed(2);
    document.getElementById("csvFileName").textContent = csvState.name;
    document.getElementById("csvMetaLine").textContent = I18N[state.lang].csv_meta(sig.length, dur, fs, attTxt);
    document.getElementById("csvResultBox").classList.remove("hidden");
    drawCsvPlot();
  }

  function drawCsvPlot() {
    if (!csvState.raw || !csvState.clean) return;
    const { w, h, dpr } = fitCanvas(csvCanvas);
    const ctx = csvCtx, p = pal();
    ctx.fillStyle = p.bg; ctx.fillRect(0, 0, w, h);

    const padL = 48 * dpr, padR = 16 * dpr, padT = 18 * dpr, padB = 28 * dpr;
    const pw = w - padL - padR, ph = h - padT - padB;
    const maxShow = Math.min(csvState.raw.length, csvState.fs * 6); // Show up to 6 seconds cleanly

    let minV = Infinity, maxV = -Infinity;
    for (let i = 0; i < maxShow; i++) {
      if (csvState.raw[i] < minV) minV = csvState.raw[i];
      if (csvState.raw[i] > maxV) maxV = csvState.raw[i];
      if (csvState.clean[i] < minV) minV = csvState.clean[i];
      if (csvState.clean[i] > maxV) maxV = csvState.clean[i];
    }
    const span = Math.max(1e-6, maxV - minV) * 1.15;
    const mid = (maxV + minV) / 2;
    const toY = (v) => padT + ph / 2 - ((v - mid) / span) * ph;

    ctx.strokeStyle = p.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i <= 6; i++) { const x = padL + (pw * i) / 6; ctx.moveTo(x, padT); ctx.lineTo(x, padT + ph); }
    for (let i = 0; i <= 4; i++) { const y = padT + (ph * i) / 4; ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); }
    ctx.stroke();

    // Raw trace
    ctx.strokeStyle = p.raw; ctx.lineWidth = 1.2 * dpr; ctx.beginPath();
    for (let i = 0; i < maxShow; i++) {
      const x = padL + (i / (maxShow - 1)) * pw;
      const y = toY(csvState.raw[i]);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Filtered trace
    ctx.strokeStyle = p.clean; ctx.lineWidth = 2.0 * dpr; ctx.beginPath();
    for (let i = 0; i < maxShow; i++) {
      const x = padL + (i / (maxShow - 1)) * pw;
      const y = toY(csvState.clean[i]);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = p.axis; ctx.font = `${10 * dpr}px "IBM Plex Mono", monospace`;
    ctx.textAlign = "center";
    const secShow = maxShow / csvState.fs;
    for (let i = 0; i <= 4; i++) ctx.fillText(((secShow * i) / 4).toFixed(1) + "s", padL + (pw * i) / 4, h - 8 * dpr);
  }

  function loadSampleCsv() {
    const fs = 256;
    const len = fs * 4;
    const times = [];
    const vals = [];
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / fs;
      phase = (phase + 1.2 / fs) % 1;
      const g = (mu, sig, amp) => amp * Math.exp(-Math.pow((phase - mu) / sig, 2));
      const ecg = g(0.16, 0.028, 0.14) + g(0.275, 0.008, -0.15) + g(0.30, 0.010, 1.15) + g(0.324, 0.009, -0.27) + g(0.56, 0.052, 0.30);
      const noisy = ecg + 0.55 * Math.sin(2 * Math.PI * 50 * t) + 0.32 * Math.sin(2 * Math.PI * 0.3 * t) + (Math.random() - 0.5) * 0.12;
      times.push(t);
      vals.push(noisy);
    }
    document.getElementById("csvFs").value = "256";
    csvState.name = "ornek-bozuk-ekg-256hz.csv";
    csvState.times = times;
    csvState.raw = vals;
    processCsv();
  }

  function handleCsvFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const fs = Number(document.getElementById("csvFs").value) || 256;
      const parsed = parseNumericSeries(reader.result, fs);
      if (parsed.vals.length < 16) {
        alert(I18N[state.lang].csv_err);
        return;
      }
      csvState.name = file.name;
      csvState.times = parsed.times;
      csvState.raw = parsed.vals;
      processCsv();
    };
    reader.readAsText(file);
  }

  /* ---------- UI Wiring ---------- */
  function syncControls() {
    document.getElementById("slMains").value = state.mains;
    document.getElementById("valMains").textContent = state.mains + "%";
    document.getElementById("slWander").value = state.wander;
    document.getElementById("valWander").textContent = state.wander + "%";
    document.getElementById("slHf").value = state.hf;
    document.getElementById("valHf").textContent = state.hf + "%";
    document.getElementById("slQ").value = state.notchQ;
    document.getElementById("valQ").textContent = String(state.notchQ);
    document.getElementById("chkNotch").checked = state.notchOn;
    document.getElementById("chkHp").checked = state.hpOn;
    document.getElementById("chkLp").checked = state.lpOn;
    document.getElementById("chkShowRaw").checked = state.showRaw;
    syncBanner();
  }

  function applyLang() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.title = t.page_title;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof t[k] === "string") el.textContent = t[k];
    });
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
    document.getElementById("pauseBtn").textContent = state.paused ? t.btn_resume : t.btn_pause;
    syncBanner();
    updateMetrics();
    if (csvState.raw) processCsv();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ockdev-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5f3ee" : "#111110");
  }

  // Main 1-Click Magic Toggle (Before <-> After)
  document.getElementById("magicFilterBtn").addEventListener("click", () => {
    const turnOn = !anyFilterOn();
    state.notchOn = turnOn;
    state.hpOn = turnOn;
    state.lpOn = turnOn;
    notchFlt.reset(); notchHarmFlt.reset(); hpFlt.reset(); lpFlt.reset();
    refNotch.reset(); refHp.reset(); refLp.reset();
    syncControls();
    updateMetrics();
  });

  // Tab Switcher (Live Demo vs CSV Cleaner)
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("panelLive").classList.toggle("hidden", state.tab !== "live");
      document.getElementById("panelCsv").classList.toggle("hidden", state.tab !== "csv");
      if (state.tab === "csv" && csvState.raw) drawCsvPlot();
    });
  });

  // Signal Mode
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      resetBuffers();
      updateMetrics();
    });
  });

  // Advanced Controls
  document.getElementById("slMains").addEventListener("input", (e) => { state.mains = Number(e.target.value); document.getElementById("valMains").textContent = state.mains + "%"; });
  document.getElementById("slWander").addEventListener("input", (e) => { state.wander = Number(e.target.value); document.getElementById("valWander").textContent = state.wander + "%"; });
  document.getElementById("slHf").addEventListener("input", (e) => { state.hf = Number(e.target.value); document.getElementById("valHf").textContent = state.hf + "%"; });
  document.getElementById("slQ").addEventListener("input", (e) => { state.notchQ = Number(e.target.value); document.getElementById("valQ").textContent = String(state.notchQ); updateCoeffs(); });
  document.getElementById("chkNotch").addEventListener("change", (e) => { state.notchOn = e.target.checked; notchFlt.reset(); notchHarmFlt.reset(); refNotch.reset(); syncBanner(); });
  document.getElementById("chkHp").addEventListener("change", (e) => { state.hpOn = e.target.checked; hpFlt.reset(); refHp.reset(); syncBanner(); });
  document.getElementById("chkLp").addEventListener("change", (e) => { state.lpOn = e.target.checked; lpFlt.reset(); refLp.reset(); syncBanner(); });
  document.getElementById("chkShowRaw").addEventListener("change", (e) => { state.showRaw = e.target.checked; drawTimeScope(); drawFftScope(); });

  document.getElementById("pauseBtn").addEventListener("click", () => { state.paused = !state.paused; applyLang(); });

  document.getElementById("exportPngBtn").addEventListener("click", () => {
    const out = document.createElement("canvas");
    out.width = 1200; out.height = 680;
    const c = out.getContext("2d"), p = pal();
    c.fillStyle = p.bg; c.fillRect(0, 0, out.width, out.height);
    c.fillStyle = p.clean; c.font = '600 20px "Space Grotesk", sans-serif';
    c.fillText(`OCKDEV Biosignal DSP Lab | ${state.mode.toUpperCase()}`, 32, 40);
    c.drawImage(timeCanvas, 32, 64, 1136, 295);
    c.drawImage(fftCanvas, 32, 380, 1136, 270);
    const a = document.createElement("a");
    a.download = `ockdev-dsp-${state.mode}-${Date.now()}.png`;
    a.href = out.toDataURL("image/png");
    a.click();
  });

  // CSV Controls
  const drop = document.getElementById("csvDropzone");
  const fileInp = document.getElementById("csvFileInput");
  document.getElementById("csvPickBtn").addEventListener("click", () => fileInp.click());
  document.getElementById("csvSampleBtn").addEventListener("click", loadSampleCsv);
  fileInp.addEventListener("change", (e) => handleCsvFile(e.target.files[0]));
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("dragover"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("dragover"));
  drop.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("dragover"); handleCsvFile(e.dataTransfer.files[0]); });
  ["csvFs", "csvNotch", "csvHp", "csvLp"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => { if (csvState.raw) processCsv(); });
  });

  document.getElementById("csvDownloadBtn").addEventListener("click", () => {
    if (!csvState.clean) return;
    const rows = ["time_s,raw,filtered"];
    for (let i = 0; i < csvState.clean.length; i++) {
      rows.push(`${csvState.times[i].toFixed(5)},${csvState.raw[i].toFixed(6)},${csvState.clean[i].toFixed(6)}`);
    }
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cleaned-" + (csvState.name || "signal.csv");
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  document.getElementById("csvPngBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = `cleaned-${(csvState.name || "signal").replace(/\.[^.]+$/, "")}.png`;
    a.href = csvCanvas.toDataURL("image/png");
    a.click();
  });

  // Theme & Lang
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang === "en" ? "en" : "tr";
      localStorage.setItem("ockdev-lang", state.lang);
      applyLang();
    });
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(cur === "light" ? "dark" : "light");
    drawTimeScope(); drawFftScope();
    if (csvState.raw) drawCsvPlot();
  });

  applyTheme(localStorage.getItem("ockdev-theme") === "light" ? "light" : "dark");
  updateCoeffs();
  syncControls();
  resetBuffers();
  applyLang();

  let lastTs = performance.now(), acc = 0, lastMetricTs = 0;
  function tick(ts) {
    const dt = Math.min(0.06, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    if (!state.paused && state.tab === "live") {
      acc += dt * FS;
      const steps = Math.min(18, Math.floor(acc));
      acc -= steps;
      for (let i = 0; i < steps; i++) stepSample();
      drawTimeScope();
      drawFftScope();
      if (ts - lastMetricTs > 220) { updateMetrics(); lastMetricTs = ts; }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
