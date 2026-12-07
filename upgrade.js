const ar=document.documentElement.lang==='ar';
const tr=(en,arabic)=>ar?arabic:en;
const revisedStems=[["A voltage logger stores (time, voltage) pairs. Which quantity belongs on the horizontal axis when plotting x(t)?", "مسجل جهد يحفظ أزواج (زمن، جهد). أي كمية تضعها على المحور الأفقي لرسم x(t)؟"], ["An oscilloscope shows a zero-offset sine with amplitude 3 V. What is the full distance from its trough to its peak?", "راسم إشارة يعرض جيبًا بلا انحياز بسعة 3 V. ما المسافة الكاملة من القاع إلى القمة؟"], ["Four complete cycles fit in one second. How long does one cycle take?", "أربع دورات كاملة داخل ثانية واحدة. كم تستغرق الدورة الواحدة؟"], ["A unit-amplitude sine starts with phase π/2. What is its value at t=0?", "جيب بسعة واحدة وطور ابتدائي π/2. ما قيمته عند t=0؟"], ["Your ADC records 50 equally spaced samples per second. What delay separates neighboring samples?", "يسجل ADC خمسين عينة متساوية التباعد في الثانية. ما الفاصل بين عينتين متجاورتين؟"], ["A low-pass signal contains frequencies up to 10 Hz. Which listed sampling rate leaves a margin above the Nyquist boundary?", "إشارة منخفضة التمرير تصل تردداتها إلى 10 Hz. أي معدل يترك هامشًا فوق حد نايكويست؟"], ["You are validating binary source data before symbol mapping. Which listed value can be accepted as a bit?", "تتحقق من بيانات المصدر الثنائية قبل الترميز. أي قيمة من الخيارات تقبلها كبت؟"], ["The transmitter uses a=2b−1. What must it transmit when the input bit is zero?", "يستخدم المرسل a=2b−1. ما الرمز المطلوب عندما يكون بت الدخل صفرًا؟"], ["A BPSK symbol changes from +1 to −1 while the carrier frequency stays fixed. What phase change does this represent?", "يتحول رمز BPSK من +1 إلى −1 ويبقى تردد الحامل ثابتًا. ما فرق الطور الذي يمثله ذلك؟"], ["A noise generator expects variance, but your specification gives σ=2. What value should you supply?", "مولد ضوضاء يطلب التباين بينما المواصفة تعطي σ=2. ما القيمة التي تدخلها؟"], ["You must use a linear Eb/N0 in the noise equation. What linear value corresponds to 10 dB?", "تحتاج نسبة Eb/N0 خطية في معادلة الضوضاء. ما القيمة الموافقة لـ10 dB؟"], ["The receiver multiplies the received signal by a local carrier and accumulates it. What is the purpose?", "يضرب المستقبل الإشارة في حامل محلي ثم يجمعها. ما الهدف من ذلك؟"], ["The correlator produces z=−0.2. Using our zero-threshold mapping, which bit does the receiver decide?", "خرج الارتباط z=−0.2. وفق ترميزنا وعتبة الصفر، أي بت يقرره المستقبل؟"], ["After aligning transmitted and detected arrays, you count 10 mismatches among 1000 bits. What is BER as a fraction?", "بعد محاذاة البتات أحصيت 10 اختلافات من 1000 بت. ما BER ككسر عشري؟"], ["Your BER results span 0.1 down to 0.0001. Why is a logarithmic vertical axis useful?", "نتائج BER تمتد من 0.1 إلى 0.0001. لماذا يفيد المحور الرأسي اللوغاريتمي؟"], ["You completed the Python experiment but built no radio hardware. Which project description is accurate?", "أنجزت تجربة Python دون بناء عتاد راديو. أي وصف للمشروع دقيق؟"]];
lessons.forEach((l,i)=>{if(revisedStems[i])l.quiz[0][0]=revisedStems[i][ar?1:0];l.deep=lessonDepth[i][ar?'ar':'en'];l.quiz.push(...lessonDepth[i].questions.map(q=>q[ar?'ar':'en'])); l.quiz.forEach((q,j)=>{const shift=(i+j)%q[1].length;q[1]=q[1].slice(shift).concat(q[1].slice(0,shift));q[2]=(q[2]-shift+q[1].length)%q[1].length;});l.time+=10;});
function diagram(i) {
  if (i >= 6) {
    return `<div class="concept-flow" dir="${ar?'rtl':'ltr'}">${tr('Bits → Symbols → Channel → Decision → Errors','بتات ← رموز ← قناة ← قرار ← أخطاء')}</div>`;
  }
  const captions = [
    tr('A 2 V/s slope: at 3 s the signal is 6 V.', 'الميل 2 فولت لكل ثانية. عند 3 ثوانٍ يكون الجهد 6 فولت.'),
    tr('Blue: 1 V. Dashed amber: 3 V. Both peaks occur at the same times.', 'الأزرق: 1 V. الكهرماني المتقطع: 3 V. توقيت القمم واحد.'),
    tr('Blue: 2 Hz. Dashed amber: 5 Hz. Count the cycles in one second.', 'الأزرق: 2 Hz. الكهرماني المتقطع: 5 Hz. عد الدورات في ثانية واحدة.'),
    tr('Blue starts at 0 V. Dashed amber is 90° ahead and starts at +1 V.', 'الأزرق يبدأ عند صفر. الكهرماني المتقطع متقدم بـ90° ويبدأ عند +1 V.'),
    tr('At 20 Hz, the 20 amber samples are spaced 0.05 s apart.', 'عند 20 Hz، تتباعد العينات الكهرمانية العشرون بمقدار 0.05 ثانية.'),
    tr('Blue: 8 Hz. Dashed amber: inverted 2 Hz. At 10 samples/s, both curves pass through the same sample points.', 'الأزرق: 8 Hz. الكهرماني المتقطع: موجة 2 Hz مقلوبة. عند 10 عينات في الثانية تتطابق العينات على المنحنيين.')
  ];
  return `<figure class="concept-figure"><canvas id="lessonPlot" role="img" aria-label="${captions[i]}"></canvas><figcaption>${captions[i]}</figcaption></figure>`;
}

function drawLessonPlot(i) {
  if (i >= 6) return;
  const sine = (f, t) => Math.sin(2 * Math.PI * f * t);
  const waves = [
    [t => 2*t], [t => sine(1,t), t => 3*sine(1,t)],
    [t => sine(2,t), t => sine(5,t)],
    [t => sine(1,t), t => Math.cos(2*Math.PI*t)],
    [t => sine(3,t)], [t => sine(8,t), t => -sine(2,t)]
  ];
  const duration = i === 0 ? 5 : 1;
  responsivePlot($('#lessonPlot'), {
    xmax: duration, ymax: [12,4,2,2,2,2][i],
    ...(i === 0 ? {ymin: -1} : {}),
    xLabel: 't (s)', yLabel: 'x(t) (V)',
    draw({ctx,x,y,dark}) {
      const blue = dark ? '#8db4ff' : '#2157bd';
      const amber = dark ? '#ffbd66' : '#9c5600';
      waves[i].forEach((wave,j) => plotCurve(ctx,x,y,duration,wave,j ? amber : blue,Boolean(j)));
      const rate = i === 4 ? 20 : i === 5 ? 10 : 0;
      for (let n=0; n<rate; n++) {
        const time = n/rate;
        plotDot(ctx,x(time),y(waves[i][0](time)),3,amber);
      }
    }
  });
}
renderLesson=function(){const l=lessons[current];$('#app').innerHTML=`<section class="lesson-heading"><span class="tag">${l.group}</span><h1>${l.title}</h1><p>${tr('Understand the idea, work through an example, then reason through the questions.','افهم الفكرة، حل مثالًا، ثم اختبر طريقة تفكيرك بالأسئلة.')}</p><label>${tr('Choose a lesson','اختر درسًا')} <select id="jump">${lessons.map((x,i)=>`<option value="${i}" ${i===current?'selected':''}>${i+1}. ${x.title}</option>`).join('')}</select></label></section><div class="study-layout"><div><article class="card reading"><h2>${tr('Understand the concept','افهم المفهوم')}</h2><p>${l.body}</p><div class="formula" dir="ltr">${l.formula}</div><h3>${tr('Look a little deeper','تعمّق في الفكرة')}</h3>${l.deep.split(/(?<=\.)\s+/).map(t=>`<p>${t}</p>`).join('')}${diagram(current)}<div class="callout"><h3>${tr('A worked example','مثال محلول')}</h3><p>${l.example}</p></div><h3>${tr('Connect the idea to Python','اربط الفكرة ببايثون')}</h3><p>${l.task}</p><p>${tr('Before running the code, predict the axes, units and expected output. After running it, compare your prediction with the result below.','قبل التشغيل توقّع المحاور والوحدات والنتيجة. بعد التشغيل قارن توقعك بالنتيجة التالية.')}</p><p>${l.check}</p><div class="actions"><button class="secondary" onclick="markReview()">${tr('Mark for review','أحتاج مراجعة')}</button><button class="secondary" onclick="if(current===lessons.length-1)labMode='ofdm';view='lab';render()">${tr('Open experiment workspace','افتح مساحة التجارب')}</button></div></article><section class="card" id="quiz"><span class="tag">${tr('Reasoning check','اختبار الفهم والتحليل')}</span><h2>${tr('Explain, calculate, decide','فسّر واحسب وقرّر')}</h2><p>${tr('Four questions: foundations and deeper application. All lessons stay open.','أربعة أسئلة: أساسيات وتطبيق أعمق. كل الدروس تبقى مفتوحة.')}</p><form id="quizForm">${l.quiz.map((q,i)=>`<fieldset class="question"><legend>${i+1}. ${q[0]}</legend><div class="question-prep"><b>${tr('Before you answer','قبل أن تجيب')}</b><p>${i===0?l.body:i===1?l.example:i===2?l.deep:tr('Separate the physical model from the numerical result. Identify what is fixed, what changes, and which assumptions the conclusion needs. A single observation is not always enough to establish a general rule.','افصل النموذج الفيزيائي عن الناتج العددي. حدد الثابت والمتغير والافتراضات اللازمة للاستنتاج. الملاحظة الواحدة لا تكفي دائمًا لإثبات قاعدة عامة.')}</p><details><summary>${tr('Review the example','راجع المثال')}</summary><p>${l.example}</p><div class="formula" dir="ltr">${l.formula}</div></details></div>${q[1].map((a,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}" required><span>${a}</span></label>`).join('')}</fieldset>`).join('')}<button class="primary" type="submit">${tr('Check and explain my answers','صحّح إجاباتي واشرحها')}</button></form><div id="feedback" aria-live="polite"></div><div class="actions"><button class="secondary" onclick="go(${current-1})" ${current===0?'disabled':''}>${tr('Previous lesson','الدرس السابق')}</button><button class="primary" onclick="${current<lessons.length-1?`go(${current+1})`:"view='project';render()"}">${tr('Continue','متابعة')}</button></div></section><section class="card"><h2>${tr('How to solve the Python exercise','كيف تحل تمرين Python؟')}</h2><p>${l.task}</p><ol class="solution-steps"><li><strong>${tr('Identify the model','حدد النموذج')}</strong><p dir="ltr">${l.formula}</p></li><li><strong>${tr('Predict before coding','توقّع قبل البرمجة')}</strong><p>${l.example}</p></li><li><strong>${tr('Build and inspect','نفّذ وافحص')}</strong><p>${tr('Create the inputs, apply the equation, label the units, and inspect a small set of values before plotting.','أنشئ المدخلات وطبّق المعادلة وحدد الوحدات، وافحص قيمًا قليلة قبل الرسم.')}</p><details><summary>${tr('Reveal the solution and steps','اعرض الحل مع خطواته')}</summary><pre>${esc(pythonCode(l))}</pre><div class="actions"><button class="primary" onclick="download('lesson_${current+1}.py',pythonCode(lessons[current]))">${tr('Download Python exercise','تنزيل تمرين Python')}</button><button class="secondary" onclick="copyCode()">${tr('Copy code','نسخ الكود')}</button></div></details></li><li><strong>${tr('Verify and explain','تحقق وفسّر')}</strong><p>${l.check}</p><p>${tr('If your result differs, check units, array lengths, parentheses, and random seed. Change just one parameter and explain what remained unchanged.','إذا اختلف الناتج فافحص الوحدات وأطوال المصفوفات والأقواس والبذرة. غيّر معاملًا واحدًا وفسّر أيضًا ما لم يتغير.')}</p></li></ol><details><summary>${tr('Local Python setup','تجهيز Python محليًا')}</summary><p>${tr('Install Python, then install NumPy and Matplotlib. Download the exercise and run it locally.','ثبّت Python ثم NumPy وMatplotlib. نزّل التمرين وشغّله محليًا.')}</p><pre>python -m pip install numpy matplotlib\npython lesson_${current+1}.py</pre></details>${current>=14?`<a class="secondary" href="digital_communication.py" download>${tr('Download full BPSK simulation','تنزيل محاكاة BPSK الكاملة')}</a>`:''}</section></div><aside class="notebook card"><h2>${tr('Your notebook','دفتر ملاحظاتك')}</h2><p>${tr('Capture the rule, a worked example, and one question you still have.','دوّن القاعدة ومثالًا محلولًا وسؤالًا ما زال عندك.')}</p><textarea id="note" aria-label="${tr('Lesson notes','ملاحظات الدرس')}" placeholder="${tr('The idea in my own words…\nMy example…\nWhat I need to review…','الفكرة بأسلوبي…\nمثالي…\nما أحتاج مراجعته…')}"></textarea><p id="noteStatus" role="status">${tr('Saved locally on this browser','محفوظ محليًا في هذا المتصفح')}</p><button class="secondary" onclick="download('notes-lesson-${current+1}.txt',state.notes[current]||'')">${tr('Export this note','تصدير هذه الملاحظة')}</button></aside></div>`;
drawLessonPlot(current);
$('#jump').onchange=e=>go(Number(e.target.value));$('#note').value=state.notes[current]||'';$('#note').oninput=e=>{state.notes[current]=e.target.value;$('#noteStatus').textContent=save()?tr('Saved on this device','تم الحفظ على هذا الجهاز'):tr('Not saved — export your note','لم تُحفظ — صدّر ملاحظتك')};$('#quizForm').onsubmit=grade;
};
grade=function(e){e.preventDefault();let fd=new FormData(e.target),l=lessons[current],score=0;let fb=l.quiz.map((q,i)=>{let chosen=Number(fd.get('q'+i)),ok=chosen===q[2];if(ok)score++;return `<article class="answer-review"><b>${i+1}. ${ok?tr('Correct','صحيح'):tr('Review this idea','راجع هذه الفكرة')}</b><p>${tr('Your answer: ','إجابتك: ')}${esc(q[1][chosen])}</p><p>${tr('Correct answer: ','الإجابة الصحيحة: ')}${esc(q[1][q[2]])}</p><p>${q[3]}</p></article>`}).join('');state.attempts.push({lesson:current,score,total:l.quiz.length,date:new Date().toISOString()});if(score===l.quiz.length){if(!state.passed.includes(current))state.passed.push(current);state.review=state.review.filter(i=>i!==current)}else if(!state.review.includes(current))state.review.push(current);save();$('#feedback').innerHTML=`<div class="feedback"><h3>${score} / ${l.quiz.length}</h3>${fb}</div>`;updateLessonList();$('#feedback').scrollIntoView({behavior:'smooth',block:'start'});};
// Dedicated lab: scalable axes, sample stems, reference comparison and observation window.
// Defaults are shared by both languages and the reset button.
signalUI=function(){return `<div class="wave"><canvas id="signal" role="img" aria-label="${tr('Signal reference and sampled values with time and voltage axes','الإشارة المرجعية والعينات مع محوري الزمن والجهد')}"></canvas><p>${tr('Blue: continuous reference · Amber: samples','الأزرق: المرجع المستمر · الكهرماني: العينات')}</p></div><div class="lab-toggles"><label><input type="checkbox" id="refToggle" ${params.reference!==false?'checked':''}>${tr('Show reference','إظهار المرجع')}</label><label><input type="checkbox" id="stemToggle" ${params.stems!==false?'checked':''}>${tr('Sample stems','سيقان العينات')}</label></div><div class="controls">${[['A',tr('Amplitude','السعة'),'V',.5,5,.5],['f',tr('Frequency','التردد'),'Hz',1,20,1],['phase',tr('Phase','الطور'),'°',0,360,15],['fs',tr('Sampling rate','معدل العينات'),'Hz',4,120,1],['noise',tr('Noise standard deviation','الانحراف المعياري للضوضاء'),'V',0,2,.1],['duration',tr('Observation window','نافذة الرصد'),'s',.25,2,.25]].map(c=>`<label for="${c[0]}">${c[1]}<output id="out_${c[0]}">${params[c[0]]??1} ${c[2]}</output></label><input type="range" id="${c[0]}" data-unit="${c[2]}" min="${c[3]}" max="${c[4]}" step="${c[5]}" value="${params[c[0]]??1}">`).join('')}</div><div class="actions"><button class="secondary" onclick="Object.assign(params,{f:8,fs:10,noise:0,duration:1});renderLab()">${tr('Aliasing example','مثال الطي')}</button><button class="secondary" onclick="Object.assign(params,{f:3,fs:80,noise:.6,duration:1});renderLab()">${tr('Noise example','مثال الضوضاء')}</button></div><p id="signalReadout" role="status"></p>`};
drawSignal = function() {
  if (!$('#signal')) return;
  const duration = params.duration ?? 1;
  const signal = t => params.A * Math.sin(2*Math.PI*params.f*t + params.phase*Math.PI/180);
  const random = rng(42);
  const count = Math.ceil(duration * params.fs);
  const samples = Array.from({length:count}, (_,n) => {
    const t = n / params.fs;
    return {t, value:signal(t) + params.noise*normal(random)};
  });
  const bound = Math.ceil(Math.max(1, params.A, ...samples.map(s => Math.abs(s.value))) * 1.15);
  responsivePlot($('#signal'), {
    xmax: duration, ymax: bound, xLabel: 't (s)', yLabel: 'x(t) (V)',
    draw({ctx,x,y,dark}) {
      const amber = dark ? '#ffbd66' : '#9c5600';
      if (params.reference !== false) plotCurve(ctx,x,y,duration,signal,dark ? '#8db4ff' : '#2157bd');
      for (const sample of samples) {
        if (params.stems !== false) {
          ctx.strokeStyle = amber;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x(sample.t),y(0));
          ctx.lineTo(x(sample.t),y(sample.value));
          ctx.stroke();
        }
        plotDot(ctx,x(sample.t),y(sample.value),2.6,amber);
      }
    }
  });
  const alias = Math.abs(((params.f+params.fs/2)%params.fs)-params.fs/2);
  const boundary = params.fs <= 2*params.f
    ? tr(`At or below the Nyquist boundary. Folded frequency: ${alias.toFixed(1)} Hz.`,`عند حد نايكويست أو تحته. التردد المطوي ${alias.toFixed(1)} Hz.`)
    : tr('Above the Nyquist boundary for this tone.','فوق حد نايكويست لهذه النغمة.');
  $('#signalReadout').textContent = `T = ${(1/params.f).toFixed(3)} s · Ts = ${(1/params.fs).toFixed(4)} s · N = ${count} · fs/f = ${(params.fs/params.f).toFixed(2)}. `+boundary;
};
bindSignal=function(){document.querySelectorAll('.controls input').forEach(el=>el.oninput=()=>{params[el.id]=Number(el.value);$('#out_'+el.id).textContent=el.value+' '+el.dataset.unit;drawSignal()});$('#refToggle').onchange=e=>{params.reference=e.target.checked;drawSignal()};$('#stemToggle').onchange=e=>{params.stems=e.target.checked;drawSignal()};drawSignal()};
// Capture only temporary UI state for a language reload; durable progress stays in localStorage.
window.isharaCaptureSession=()=>{
  try{sessionStorage.setItem('ishara-session-v2',JSON.stringify({
    view:$('#detectivePlot')?'detective':view,current,params,labMode,bpskSettings,lastBpsk,ofdmSettings,lastOfdm,
    detectiveCase:window.isharaDetectiveCase?.()??0,
    answers:[...document.querySelectorAll('#quizForm input:checked')].map(el=>[el.name,el.value]),
    note:$('#note')?.value,scroll:window.scrollY
  }))}catch{}
};
let restoredSession;
try{restoredSession=JSON.parse(sessionStorage.getItem('ishara-session-v2')||'null');sessionStorage.removeItem('ishara-session-v2')}catch{}
if(restoredSession){
  const r=restoredSession;
  if(['learn','lab','dashboard','project'].includes(r.view))view=r.view;
  if(unlocked(r.current))current=r.current;
  if(r.params)params={...defaultSignalParams(),...r.params};
  if(['signal','bpsk','ofdm'].includes(r.labMode))labMode=r.labMode;
  if(r.bpskSettings)bpskSettings=r.bpskSettings;
  if(r.lastBpsk)lastBpsk=r.lastBpsk;
  if(validOfdmSettings(r.ofdmSettings))ofdmSettings={...r.ofdmSettings};
  if(r.lastOfdm&&validOfdmSettings(r.lastOfdm.p))lastOfdm=r.lastOfdm;
}
render();
if(restoredSession){
  if(view==='learn'){
    for(const [name,value] of restoredSession.answers||[]){const input=[...document.querySelectorAll('#quizForm input')].find(el=>el.name===name&&el.value===value);if(input)input.checked=true}
    if(typeof restoredSession.note==='string'&&$('#note')){$('#note').value=restoredSession.note;state.notes[current]=restoredSession.note;$('#noteStatus').textContent=save()?tr('Saved on this device','تم الحفظ على هذا الجهاز'):tr('Not saved — export your note','لم تُحفظ — صدّر ملاحظتك')}
  }
  window.addEventListener('ishara-ready',()=>{if(restoredSession.view==='detective')window.isharaOpenDetective?.(restoredSession.detectiveCase);requestAnimationFrame(()=>window.scrollTo(0,restoredSession.scroll||0))},{once:true});
}
