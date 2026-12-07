window.addEventListener('ishara-ready', () => {
  const arabic = document.documentElement.lang === 'ar';
  const t = (en, ar) => arabic ? ar : en;
  const button = document.createElement('button');
  button.textContent = t('⌕ Signal detective', '⌕ محقق الإشارات');
  document.querySelector('nav').append(button);
  // Completion shares the main progress object, including its backup.
  let challenge = 0;
  const names = [t('Amplitude','السعة'),t('Frequency','التردد'),t('Phase','الطور')];
  const explanations = [
    t('The peak rises from 1 V to 2 V while the period stays at 0.5 s. Only amplitude changes.','ترتفع القمة من 1 إلى 2 فولت، بينما يبقى الزمن الدوري 0.5 ثانية. تغيرت السعة فقط.'),
    t('The second wave completes four cycles instead of two in one second. Frequency doubles and the period halves.','تكمل الموجة الثانية أربع دورات بدل دورتين في ثانية. تضاعف التردد وانخفض الزمن الدوري إلى النصف.'),
    t('The second wave starts at its positive peak instead of zero. Both waves have the same amplitude and frequency, with a 90° phase difference.','تبدأ الموجة الثانية من القمة الموجبة بدل الصفر. السعة والتردد متساويان، وفرق الطور 90 درجة.')
  ];
  let revealed = false;
  function draw() {
    responsivePlot(document.getElementById('detectivePlot'), {
      xmax: 1, ymax: 2.5, xLabel: 't (s)', yLabel: 'x(t) (V)',
      draw({ctx,x,y,dark,left}) {
        plotCurve(ctx,x,y,1,t => Math.sin(4*Math.PI*t),dark ? '#8db4ff' : '#2157bd');
        const amplitude = challenge === 0 ? 2 : 1;
        const frequency = challenge === 1 ? 4 : 2;
        const phase = challenge === 2 ? Math.PI/2 : 0;
        plotCurve(ctx,x,y,1,t => amplitude*Math.sin(2*Math.PI*frequency*t+phase),dark ? '#ffbd66' : '#9c5600',true);
        if (revealed) {
          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? '#d0daeb' : '#35455d';
          ctx.fillText(challenge===0?'A: 1 V → 2 V':challenge===1?'f: 2 Hz → 4 Hz':'φ: 0° → 90°',left+64,15);
        }
      }
    });
  }
  function render() {
    revealed=false;
    document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b===button));
    document.getElementById('app').innerHTML = `<section class="hero"><div><h1>${t('Signal detective','محقق الإشارات')}</h1><p>${t('Compare the reference and changed wave. Identify the one property that changed.','قارن الموجة المرجعية بالموجة المعدّلة، وحدد الخاصية الوحيدة التي تغيرت.')}</p></div></section><section class="card wide"><div class="actions">${names.map((_,i)=>`<button class="secondary" data-case="${i}">${t('Challenge','التحدي')} ${i+1} ${state.detective.includes(i)?'✓':''}</button>`).join('')}</div><h2 style="margin-top:22px">${t('What changed?','ما الذي تغير؟')}</h2><div class="wave"><small>${t('Voltage (V) · blue solid: reference · amber dashed: changed','الجهد (V) · أزرق متصل: المرجع · كهرماني متقطع: المعدّلة')}</small><canvas id="detectivePlot" style="height:240px" aria-label="${t('Two sine waves compared over one second','مقارنة موجتين جيبيتين خلال ثانية')}"></canvas><small>${t('Time (s)','الزمن (ث)')}</small></div><div class="actions">${names.map((name,i)=>`<button class="primary" data-answer="${i}">${name}</button>`).join('')}</div><div id="detectiveFeedback" aria-live="polite"></div><p class="sub">${t('Completed challenges are saved in this browser.','تُحفظ التحديات المكتملة في هذا المتصفح.')}</p></section>`;
    document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{challenge=Number(b.dataset.case);render()});
    document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
      const correct=Number(b.dataset.answer)===challenge;
      revealed=correct;
      if(correct&&!state.detective.includes(challenge)){
        state.detective.push(challenge);
        save();
      }
      const feedback=document.getElementById('detectiveFeedback');
      feedback.className='feedback'+(correct?'':' error');
      feedback.style.marginTop='18px';
      feedback.textContent=correct?'✓ '+explanations[challenge]:t('Try again. Compare peak height, cycle count and the value at time zero.','حاول مرة أخرى. قارن ارتفاع القمة وعدد الدورات والقيمة عند الزمن صفر.');
      document.querySelectorAll('[data-case]').forEach(b=>{const i=Number(b.dataset.case);b.textContent=t('Challenge','التحدي')+' '+(i+1)+(state.detective.includes(i)?' ✓':'')});
      draw();
    });
    draw();
  }
  window.isharaDetectiveCase=()=>challenge;
  window.isharaOpenDetective=i=>{challenge=Number.isInteger(i)&&i>=0&&i<3?i:0;render()};
  button.onclick=render;
  window.addEventListener('resize',draw);
}, {once: true});
