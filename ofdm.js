// One bilingual lesson, appended so existing progress IDs do not move.
const ofdmArabic=document.documentElement.lang==='ar';
const ot=(en,ar)=>ofdmArabic?ar:en;
const ofdmPython=`N = 16
rng = np.random.default_rng(42)
X = 2*rng.integers(0, 2, N) - 1
x = np.fft.ifft(X)
cp = 4
delay = 3
echo = 0.5
# Two consecutive OFDM symbols; a cyclic prefix protects the second.
prev = np.fft.ifft(2*rng.integers(0, 2, N)-1)
frame = np.concatenate([prev[-cp:] if cp else prev[:0], prev, x[-cp:] if cp else x[:0], x])
h = np.zeros(delay+1); h[0] = 1; h[delay] = echo
r = np.convolve(frame, h)
start = N + 2*cp
Y = np.fft.fft(r[start:start+N])
Z = Y/np.fft.fft(h, N)
print("BER:", np.mean((Z.real >= 0) != (X >= 0)))
print("RMS EVM:", np.sqrt(np.mean(np.abs(Z-X)**2)))
plt.plot(np.arange(N), X, "o", label="Transmitted")
plt.plot(np.arange(N), Z.real, "x", label="Equalized")
plt.xlabel("Subcarrier index")
plt.ylabel("BPSK symbol")
plt.legend()`;
lessons.push({
 title:ot('OFDM: orthogonal subcarriers','OFDM: الحوامل الفرعية المتعامدة'),
 group:ot('Multicarrier systems','أنظمة متعددة الحوامل'), time:15,
 body:ot('Orthogonal frequency-division multiplexing transmits many narrowband subcarriers simultaneously. The useful symbol interval Tu determines the subcarrier spacing Δf = 1/Tu. A discrete inverse Fourier transform produces a composite waveform, and a Fourier transform separates the carriers at the receiver.','يرسل OFDM عدة حوامل فرعية ضيقة النطاق في الوقت نفسه. تحدد مدة الرمز المفيد Tu التباعد Δf = 1/Tu. يحول التحويل العكسي لفورييه الرموز إلى موجة مركبة، ويفصلها تحويل فورييه في المستقبل.'),
 formula:'x[n] = (1/N) Σₖ X[k] exp(j2πkn/N) · Δf = 1/Tu',
 example:ot('For N=16, sample rate 240 kHz and CP=4 samples, Tu=66.67 µs, Δf=15 kHz, and total symbol duration is 83.33 µs. A 3-sample echo fits within the cyclic prefix.','عند N=16 ومعدل عينات 240 kHz وبادئة دورية 4 عينات، تكون Tu=66.67 µs والتباعد 15 kHz ومدة الرمز الكلية 83.33 µs. يقع تأخر 3 عينات داخل البادئة.'),
 task:ot('Run the two-symbol Python example. Compare CP=4 and CP=2 for a three-sample echo; compare equalized symbols to the original data.','شغّل مثال بايثون ذي الرمزين. قارن بادئة طولها 4 ثم 2 عند تأخر 3 عينات؛ وقارن الرموز بعد المعادلة مع البيانات الأصلية.'),
 check:ot('With a sufficiently long CP and no noise, the recovered symbols should match the originals to numerical precision. An insufficient CP can introduce ISI/ICI and increase EVM even if no bits flip.','مع بادئة كافية ودون ضوضاء، تتطابق الرموز المستعادة مع الأصلية ضمن الدقة العددية. قد تسبب البادئة القصيرة تداخل الرموز والحوامل وترفع EVM حتى دون أخطاء بتات.'),
 code:ofdmPython,
 quiz:[
  [ot('What is the ideal spacing between subcarriers?','ما التباعد المثالي بين الحوامل الفرعية؟'),['1/Tu','2/Tu','Tu'],0,ot('The spacing 1/Tu makes the complex exponentials orthogonal over Tu.','التباعد 1/Tu يجعل الحوامل متعامدة خلال Tu.')],
  [ot('Which operation combines the subcarriers at the transmitter?','أي عملية تجمع الحوامل الفرعية في المرسل؟'),['DFT','IDFT','BER'],1,ot('The IDFT (usually implemented as IFFT) synthesizes the time waveform.','يولد IDFT، المنفذ غالبًا بخوارزمية IFFT، الموجة الزمنية.')]
 ]
});
window.lessonDepth.push({
 en:'Orthogonality means the inner product between distinct integer-spaced complex tones over the useful interval is zero. In a sampled model, the IDFT and DFT form an inverse pair. A cyclic prefix copies the end of each symbol to its front. If its length is at least the channel memory, removing the prefix makes the useful interval behave as circular convolution; the DFT then yields Y[k] = H[k]X[k] + W[k]. A one-tap equalizer divides each bin by H[k], assuming the channel is known. When the prefix is too short, interference from the previous symbol breaks that relationship. A prefix costs useful throughput. Real systems such as Wi-Fi and 5G NR also use pilots, synchronization, coding, guard bands and practical FFT implementations.',
 ar:'التعامد يعني أن الضرب الداخلي بين حاملين مختلفين ذوي تباعد صحيح خلال الفترة المفيدة يساوي صفرًا. يشكل IDFT وDFT زوج تحويل عكسي. تنسخ البادئة الدورية نهاية الرمز إلى بدايته. إذا بلغ طولها ذاكرة القناة على الأقل، يصبح الالتفاف في الفترة المفيدة دائريًا بعد حذف البادئة؛ وبالتالي Y[k] = H[k]X[k] + W[k]. يقسم المعادل أحادي المعامل كل حامل على H[k] بافتراض معرفة القناة. إذا قصرت البادئة يحدث تداخل من الرمز السابق ويختل هذا النموذج. تقلل البادئة نسبة الزمن المفيد. تستخدم أنظمة Wi-Fi و5G NR أيضًا رموزًا مرجعية وتزامنًا وترميزًا ونطاقات حراسة وتحويل FFT عمليًا.',
 questions:[
 {en:['A channel has a delayed echo at sample 3. Which CP length is sufficient?',['2','3','0'],1,'The prefix must be at least the channel memory.'],ar:['يوجد صدى متأخر 3 عينات. ما طول البادئة الكافي؟',['2','3','0'],1,'يجب ألا تقل البادئة عن ذاكرة القناة.']},
 {en:['What does a longer cyclic prefix cost, all else equal?',['Useful-symbol efficiency','Subcarrier orthogonality in the ideal case','The number of FFT bins'],0,'More samples are spent on redundancy.'],ar:['ما تكلفة زيادة طول البادئة الدورية مع ثبات باقي المعلمات؟',['كفاءة الزمن المفيد','تعامد الحوامل في الحالة المثالية','عدد حاويات FFT'],0,'تزداد العينات المخصصة للتكرار.']}
 ]
});
// Complex baseband, BPSK on every bin; direct DFT for small educational N.
function ofdmTransform(v,inverse=false){
 const n=v.length;
 return Array.from({length:n},(_,k)=>{
  let re=0,im=0;
  for(let m=0;m<n;m++){const a=(inverse?1:-1)*2*Math.PI*k*m/n,c=Math.cos(a),s=Math.sin(a);re+=v[m][0]*c-v[m][1]*s;im+=v[m][0]*s+v[m][1]*c}
  return [re/(inverse?n:1),im/(inverse?n:1)];
 });
}
let ofdmSettings={N:16,cp:4,delay:3,echo:.5,snr:null},lastOfdm=null;
function validOfdmSettings(p){return !!p&&[8,16,32].includes(p.N)&&[0,2,4,8].includes(p.cp)&&[1,3,6].includes(p.delay)&&[0,.25,.5,.75].includes(p.echo)&&[null,5,15,30].includes(p.snr)}
function validOfdmRun(r){return validOfdmSettings(r)&&Number.isInteger(r.errors)&&r.errors>=0&&r.errors<=r.N&&Number.isFinite(r.ber)&&r.ber===r.errors/r.N&&Number.isFinite(r.evm)&&r.evm>=0}
function ofdmSimulate(p){
 if(!validOfdmSettings(p))throw Error('Invalid OFDM settings');
 const {N,cp,delay,echo,snr}=p,r=rng(42);
 const X=Array.from({length:N},()=>[r()>.5?1:-1,0]),prev=Array.from({length:N},()=>[r()>.5?1:-1,0]);
 const x=ofdmTransform(X,true),previous=ofdmTransform(prev,true);
 const prefix=v=>cp?[...v.slice(-cp),...v]:v;
 const tx=[...prefix(previous),...prefix(x)],start=N+2*cp;
 const noiseless=Array.from({length:N},(_,i)=>{
  const k=start+i,a=tx[k],b=tx[k-delay]||[0,0];
  return [a[0]+echo*b[0],a[1]+echo*b[1]];
 });
 const power=noiseless.reduce((sum,z)=>sum+z[0]**2+z[1]**2,0)/N;
 const sigma=snr===null?0:Math.sqrt(power/(2*10**(snr/10)));
 const Y=ofdmTransform(noiseless.map(z=>[z[0]+sigma*normal(r),z[1]+sigma*normal(r)]));
 const Z=Y.map(([a,b],k)=>{const angle=-2*Math.PI*k*delay/N,c=1+echo*Math.cos(angle),d=echo*Math.sin(angle),den=c*c+d*d;return [(a*c+b*d)/den,(b*c-a*d)/den]});
 const errors=Z.filter((z,k)=>(z[0]>=0)!==(X[k][0]>=0)).length;
 const evm=Math.sqrt(Z.reduce((sum,z,k)=>sum+(z[0]-X[k][0])**2+z[1]**2,0)/N);
 return {X,x,Z,errors,ber:errors/N,evm};
}
function renderOfdmContent(){
 const option=(key,values,format=v=>String(v))=>values.map(v=>'<option value="'+String(v)+'" '+(ofdmSettings[key]===v?'selected':'')+'>'+format(v)+'</option>').join('');
 return '<section class="card wide"><h2>'+ot('OFDM multicarrier experiment','تجربة OFDM متعددة الحوامل')+'</h2><p>'+ot('Transmit two deterministic BPSK-loaded OFDM symbols through a two-tap complex baseband channel. Remove the cyclic prefix, apply the DFT, and equalize with the known channel response. The direct DFT is used for clarity, not speed.','أرسل رمزين OFDM محملين بـ BPSK عبر قناة قاعدية مركبة ذات مسارين. احذف البادئة الدورية وطبق DFT وعادل باستخدام استجابة القناة المعروفة. يستخدم DFT المباشر للتوضيح لا للسرعة.')+'</p><div class="stages"><span>BPSK</span><span>IDFT</span><span>CP</span><span>'+ot('Channel','القناة')+'</span><span>DFT</span><span>'+ot('Equalize','المعادلة')+'</span></div><div class="ofdm-controls">'+
 [['N',ot('Subcarriers N','عدد الحوامل N'),[8,16,32]],['cp',ot('Cyclic prefix (samples)','البادئة الدورية (عينات)'),[0,2,4,8]],['delay',ot('Echo delay (samples)','تأخر الصدى (عينات)'),[1,3,6]],['echo',ot('Echo amplitude','سعة الصدى'),[0,.25,.5,.75]],['snr',ot('Received time-domain SNR','نسبة الإشارة للضوضاء زمنيًا'),[null,5,15,30]]].map(([key,label,values])=>'<label for="ofdm-'+key+'">'+label+'<select id="ofdm-'+key+'" data-ofdm="'+key+'">'+option(key,values,v=>v===null?ot('No noise','دون ضوضاء'):key==='snr'?v+' dB':String(v))+'</select></label>').join('')+
 '</div><div class="actions"><button class="primary" id="ofdmRun">'+ot('Run and save OFDM','شغّل واحفظ OFDM')+'</button><button class="secondary" id="ofdmReset">'+ot('Reset defaults','إعادة القيم')+'</button></div><p id="ofdmStatus" role="status" hidden></p><div id="ofdmResult"></div><div class="callout">'+ot('Try CP=4 with delay=3 and no noise, then shorten CP to 2. Compare EVM. BER is based on one small symbol and is not a reliable long-run estimate. All bins carry BPSK; there are no pilots, coding or guard bands. Perfect timing and channel knowledge are assumed.','جرّب بادئة 4 وتأخر 3 دون ضوضاء، ثم قصّر البادئة إلى 2 وقارن EVM. يعتمد BER على رمز صغير واحد ولا يمثل تقديرًا طويل الأمد موثوقًا. جميع الحوامل BPSK دون رموز مرجعية أو ترميز أو نطاقات حراسة. يفترض تزامنًا ومعرفة مثاليين للقناة.')+'</div></section>';
}
function bindOfdm(){
 const status=document.getElementById('ofdmStatus');
 for(const el of document.querySelectorAll('[data-ofdm]'))el.onchange=()=>{ofdmSettings[el.dataset.ofdm]=el.value==='null'?null:Number(el.value);markOfdmStale()};
 document.getElementById('ofdmReset').onclick=()=>{ofdmSettings={N:16,cp:4,delay:3,echo:.5,snr:null};lastOfdm=null;renderLab()};
 document.getElementById('ofdmRun').onclick=()=>{
  const p={...ofdmSettings},sim=ofdmSimulate(p);
  const result={type:'ofdm',...p,errors:sim.errors,ber:sim.ber,evm:sim.evm,date:new Date().toISOString()};
  state.runs.push(result);const saved=save();lastOfdm={p,sim,saved};showOfdm(lastOfdm);markOfdmStale();
 };
 if(lastOfdm){showOfdm(lastOfdm);markOfdmStale()}
}
function markOfdmStale(){const status=document.getElementById('ofdmStatus');if(!status||!lastOfdm)return;const stale=Object.keys(ofdmSettings).some(k=>ofdmSettings[k]!==lastOfdm.p[k]);status.hidden=!stale;status.textContent=stale?ot('Settings changed; run again to update the result.','تغيرت الإعدادات؛ أعد التشغيل لتحديث النتيجة.'):''}
function showOfdm({p,sim,saved}){
  const cpOK=p.echo===0||p.cp>=p.delay,eff=(100*p.N/(p.N+p.cp)).toFixed(1);
  document.getElementById('ofdmResult').innerHTML='<p dir="ltr">N = '+p.N+' · CP = '+p.cp+' · d = '+p.delay+' · h = '+p.echo+' · SNR = '+(p.snr===null?'∞':p.snr)+' dB</p><div class="stats"><div class="stat"><small>BER</small><b dir="ltr">'+sim.errors+'/'+p.N+' = '+sim.ber.toFixed(3)+'</b></div><div class="stat"><small>RMS EVM</small><b dir="ltr">'+(100*sim.evm).toFixed(2)+'%</b></div><div class="stat"><small>'+ot('Useful time efficiency','كفاءة الزمن المفيد')+'</small><b dir="ltr">'+eff+'%</b></div></div><p>'+ (cpOK?ot('Prefix covers channel memory.','البادئة تغطي ذاكرة القناة.'):ot('Prefix is shorter than channel memory: ISI/ICI may occur.','البادئة أقصر من ذاكرة القناة: قد يحدث تداخل الرموز والحوامل.'))+' · '+(saved?ot('Result saved.','حُفظت النتيجة.'):ot('Not saved; export a backup.','لم تُحفظ؛ صدّر نسخة احتياطية.'))+'</p><div class="wave"><p>'+ot('Transmit waveform: blue real, amber imaginary (prefix included)','الموجة المرسلة: الأزرق حقيقي، الكهرماني تخيلي (مع البادئة)')+'</p><canvas id="ofdmTime" role="img" aria-label="'+ot('Complex OFDM waveform versus sample','موجة OFDM المركبة مقابل العينة')+'"></canvas></div><div class="wave"><p>'+ot('Recovered constellation: blue received symbols; amber ideal BPSK points','كوكبة الاستقبال: أزرق رموز مستقبلة؛ كهرماني نقاط BPSK المثالية')+'</p><canvas id="ofdmConstellation" role="img" aria-label="'+ot('Equalized OFDM constellation','كوكبة OFDM بعد المعادلة')+'"></canvas></div>';
  const tx=p.cp?[...sim.x.slice(-p.cp),...sim.x]:sim.x;
  const max=Math.max(.1,...tx.flat().map(Math.abs))*1.15;
  responsivePlot(document.getElementById('ofdmTime'),{xmax:tx.length-1,ymax:max,integer:true,xLabel:'n',yLabel:'x[n]',draw({ctx,x,y,dark}){[0,1].forEach(j=>{const color=j?(dark?'#ffbd66':'#9c5600'):(dark?'#8db4ff':'#2157bd');ctx.strokeStyle=color;ctx.beginPath();tx.forEach((z,i)=>i?ctx.lineTo(x(i),y(z[j])):ctx.moveTo(x(i),y(z[j])));ctx.stroke();tx.forEach((z,i)=>plotDot(ctx,x(i),y(z[j]),2,color))})}});
  const bound=Math.max(1.25,...sim.Z.flat().map(Math.abs))*1.1;
  // Signed I/Q axes.
  responsivePlot(document.getElementById('ofdmConstellation'),{xmin:-bound,xmax:bound,ymax:bound,xLabel:'I',yLabel:'Q',draw({ctx,x,y,dark}){[-1,1].forEach(v=>plotDot(ctx,x(v),y(0),5,dark?'#ffbd66':'#9c5600'));sim.Z.forEach(z=>plotDot(ctx,x(z[0]),y(z[1]),3,dark?'#8db4ff':'#2157bd'))}});
}
