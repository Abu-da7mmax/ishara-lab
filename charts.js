// Draw in CSS pixels, regardless of language direction or screen density.
function responsivePlot(canvas, { xmax, xmin = 0, ymax, ymin = -ymax, xLabel, yLabel, integer = false, draw }) {
  if (!canvas) return;
  canvas.plotObserver?.disconnect();
  const paint = () => {
    if (!canvas.isConnected) { canvas.plotObserver?.disconnect(); return; }
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 110 || height < 110) return;
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ctx.direction = 'ltr';
    ctx.font = '12px system-ui, sans-serif';
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = dark ? '#d0daeb' : '#35455d';
    const ticks = Array.from({length: 5}, (_, i) => ymin + (ymax - ymin) * i / 4);
    const number = v => String(Number(v.toFixed(3)));
    const left = Math.max(36, ...ticks.map(v => ctx.measureText(number(v)).width + 12));
    const right = width - 22, top = 26, bottom = height - 45;
    const x = v => left + (v-xmin) / (xmax-xmin) * (right - left);
    const y = v => bottom - (v - ymin) / (ymax - ymin) * (bottom - top);
    const line = (x1,y1,x2,y2) => {
      ctx.beginPath();
      ctx.moveTo(x1,y1);
      ctx.lineTo(x2,y2);
      ctx.stroke();
    };
    ctx.fillStyle = label;
    for (const v of ticks) {
      ctx.strokeStyle = v === 0 ? label : '#8292a44d';
      line(left, y(v), right, y(v));
      ctx.textAlign = 'right';
      ctx.fillText(number(v), left - 7, y(v) + 4);
    }
    const divisions = width < 340 ? 3 : 4;
    for (let i = 0; i <= divisions; i++) {
      const v = integer ? Math.round(xmin + (xmax-xmin) * i / divisions) : xmin + (xmax-xmin) * i / divisions;
      ctx.strokeStyle = '#8292a44d';
      line(x(v), top, x(v), bottom);
      ctx.textAlign = 'center';
      ctx.fillText(number(v), x(v), bottom + 17);
    }
    ctx.textAlign = 'left';
    ctx.fillText(yLabel, left, 15);
    ctx.textAlign = 'center';
    ctx.fillText(xLabel, (left + right) / 2, height - 8);
    draw({ctx, x, y, dark, bottom, left, right});
  };
  canvas.plotPaint = paint;
  paint();
  canvas.plotObserver = new ResizeObserver(paint);
  canvas.plotObserver.observe(canvas);
}

new MutationObserver(() => {
  document.querySelectorAll('canvas').forEach(canvas => canvas.plotPaint?.());
}).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});

function plotCurve(ctx, x, y, duration, wave, color, dashed = false) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.setLineDash(dashed ? [6, 4] : []);
  ctx.beginPath();
  for (let i = 0; i <= 1200; i++) {
    const time = duration * i / 1200;
    if (i === 0) ctx.moveTo(x(time), y(wave(time)));
    else ctx.lineTo(x(time), y(wave(time)));
  }
  ctx.stroke();
  ctx.setLineDash([]);
}

function plotDot(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function plotBpsk(points, arabic) {
  const canvas = document.getElementById('berCanvas');
  const bound = Math.ceil(Math.max(1, ...points.map(p => Math.abs(p.value))) * 1.15);
  responsivePlot(canvas, {
    xmax: points.length, ymax: bound, integer: true,
    xLabel: arabic ? 'رقم الرمز' : 'Symbol number',
    yLabel: arabic ? 'قيمة الرمز المستقبَل' : 'Received symbol value',
    draw({ctx, x, y, dark}) {
      for (const [i, p] of points.entries()) {
        const color = p.error ? (dark ? '#ff9b81' : '#b3402b') : (dark ? '#91b4ff' : '#245ac6');
        if (p.error) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x(i+1)-3, y(p.value)-3);
          ctx.lineTo(x(i+1)+3, y(p.value)+3);
          ctx.moveTo(x(i+1)+3, y(p.value)-3);
          ctx.lineTo(x(i+1)-3, y(p.value)+3);
          ctx.stroke();
        } else plotDot(ctx, x(i+1), y(p.value), 2.3, color);
      }
    }
  });
}

function experimentTable(runs, arabic) {
  if (!runs.length) return `<p class="sub">${arabic ? 'احفظ تجربة من المختبر لبدء السجل.' : 'Save a lab run to start the log.'}</p>`;
  const value = n => Number.isFinite(n) ? String(n) : '—';
  const ber = n => Number.isFinite(n) ? n.toExponential(3) : '—';
  const rows = runs.slice(-10).reverse().map(run => {
    const bpsk = run.type === 'bpsk';
    const ofdm = run.type === 'ofdm';
    const title = ofdm ? 'OFDM' : bpsk ? 'BPSK' : (arabic ? 'إشارة' : 'Signal');
    const date = new Date(run.date).toLocaleDateString(arabic ? 'ar-SA' : 'en');
    const details = ofdm
      ? [`N = ${value(run.N)} · CP = ${value(run.cp)} · d = ${value(run.delay)}`, `SNR = ${run.snr===null?'∞':value(run.snr)} dB · h = ${value(run.echo)}`, `BER = ${ber(run.ber)} · EVM = ${value(Math.round(run.evm*10000)/100)}%`]
      : bpsk
      ? [`Eb/N0 = ${value(run.db)} dB`, `${arabic ? 'الأخطاء' : 'Errors'}: <bdi dir="ltr">${value(run.errors)} / ${value(run.N)}</bdi>`,
        `${arabic ? 'BER المقاسة' : 'Measured BER'}: <bdi dir="ltr">${ber(run.ber)}</bdi>`, `${arabic ? 'BER النظرية' : 'Theoretical BER'}: <bdi dir="ltr">${ber(run.theory)}</bdi>`]
      : [`A = ${value(run.A)} V · f = ${value(run.f)} Hz`, `fs = ${value(run.fs)} Hz · φ = ${value(run.phase)}°`,
        `σ = ${value(run.noise)} V · Tobs = ${value(run.duration ?? 1)} s`];
    return `<tr><th scope="row">${title}<br><small>${date}</small></th><td>${details.map(v => `<div dir="auto">${v}</div>`).join('')}</td></tr>`;
  }).join('');
  return `<table class="experiment-table"><thead><tr><th scope="col">${arabic ? 'التجربة' : 'Run'}</th><th scope="col">${arabic ? 'الإعدادات والنتائج' : 'Settings and results'}</th></tr></thead><tbody>${rows}</tbody></table>`;
}
