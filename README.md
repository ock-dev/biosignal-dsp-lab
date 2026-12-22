# biosignal-dsp-lab

Dependency-free, client-side biosignal filtering and spectrum bench written in plain JavaScript and Canvas.

Live demo: [hub.ockdev.com/lab](https://hub.ockdev.com/lab/)

## What it does

- **Live Demo (ECG / EEG / EMG):** Starts unfiltered with injected 50 Hz AC mains interference, baseline wander (0.28 Hz), and high-frequency noise so the before/after effect of digital filtering is immediately visible.
- **2nd-Order IIR Biquad Filters:** Direct Form I 50 Hz notch (tunable Q factor, plus 100 Hz 2nd harmonic notch), 0.5 Hz Butterworth high-pass, and 40 Hz Butterworth low-pass.
- **512-Point Radix-2 FFT:** Runs at `fs = 256 Hz` with a Hann window, giving exact `0.5 Hz` bin width so `50.0 Hz` lands on integer bin `k = 100`.
- **Offline CSV / TXT Cleaner:** Accepts single-column or `time,value` recordings (Arduino, ESP32, AD820/AD8232, Sleep-EDF), applies zero-phase forward-backward filtering (`filtfilt`), plots raw vs. cleaned traces, and exports cleaned CSV and PNG snapshots entirely in the browser.

## Run locally

No build step or dependencies required. Open `index.html` directly in a browser or serve with any static server:

```bash
python -m http.server 8080
```

## License

MIT
