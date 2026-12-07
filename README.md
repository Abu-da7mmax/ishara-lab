# Ishara | Digital Communications Lab

Ishara is a bilingual educational website for learning digital communications through interactive plots, short quizzes, and Python exercises.

[Open the live lab](https://ishara-lab.pages.dev)

## Try an experiment in 30 seconds

Open the live lab and choose **Signal lab → BPSK channel and BER → Run experiment and save result**. Increase **Eb/N0**, run it again, and compare the measured and theoretical bit error rates.

## Explore the lab

- Study 17 open lessons with worked examples, four quiz questions per lesson, and downloadable Python exercises.
- Adjust amplitude, frequency, phase, sampling rate, and noise in the interactive signal lab.
- Compare measured and theoretical BER for BPSK over an AWGN channel.
- Explore OFDM with BPSK subcarriers, IDFT/DFT, cyclic prefix, a two-tap channel, AWGN, equalization, BER and EVM.
- Identify waveform changes in Signal Detective and track your progress locally.

The interface supports English, Arabic, and dark mode. Progress and notes are stored in the browser. Use **My progress** to export or restore lesson progress, quiz history, experiment results, and notes. Signal Detective progress is included in new backups; old backups are still accepted.

## Run the website locally

Run this command from the repository root, then visit http://localhost:8000.

```sh
python -m http.server 8000
```

## Run the Python simulation

```sh
python -m pip install -r requirements.txt
python digital_communication.py
```

The simulation writes `ber_results.csv` and `ber_curve.png` to the working directory. It assumes ideal synchronization and models noise at the symbol decision stage.

## Implementation

The website uses HTML, CSS, JavaScript, and Canvas. The downloadable simulation uses Python, NumPy, and Matplotlib. The live site is hosted on Cloudflare Pages.

## Publish to Cloudflare Pages

For a manual upload, use a clean checkout of the exact commit on main whose **Project checks** passed. Make a ZIP with the root HTML, CSS, JavaScript and Python simulation files so that index.html is at the archive root. Upload it to the existing ishara-lab Pages project. Check the live signal plot, BPSK plot and Signal Detective in both languages after deployment.

## Browser regression tests

Run `npm install --no-save --package-lock=false playwright@1.58.2`, `npx playwright install chromium`, then `node tests/lab-smoke.mjs`. To check production, set `ISHARA_BASE_URL=https://ishara-lab.pages.dev/` before running the same test. Tests use isolated browser storage and do not modify server data.
