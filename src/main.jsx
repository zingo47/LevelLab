import React,{useState as state,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Sun,Moon,Waves,SlidersHorizontal,ChartSpline,Activity,History,Workflow,Play,Pause,RotateCcw,SkipForward,Download,Languages,TriangleAlert,TrendingUp,Timer,StepForward,ArrowDownLeft,ArrowUpRight,ShieldCheck,Power,Zap,Check,Maximize,Minimize} from 'lucide-react'
import model from './model'
let ar=true,T=(a,b)=>ar?a:b,F=n=>+n.toFixed(2),L=()=>T('لتر','L'),R=()=>T('لتر/د','L/min'),M=()=>T('د','min')
function Help({s}){
let [box,set]=state(null);useEffect(()=>{let hide=()=>set(null);window.addEventListener('scroll',hide);return()=>window.removeEventListener('scroll',hide)},[])
function show(e){let b=e.currentTarget.getBoundingClientRect();set({left:Math.max(10,Math.min(innerWidth-270,b.left-120)),...(b.top>145?{bottom:innerHeight-b.top+8}:{top:b.bottom+8})})}
return <span className="help" tabIndex="0" role="button" aria-label={s} onPointerEnter={show} onFocus={show} onClick={show} onPointerLeave={()=>set(null)} onBlur={()=>set(null)} onKeyDown={e=>e.key==='Escape'&&set(null)}>!{box&&<span role="tooltip" style={box}>{s}</span>}</span>
}
function Head({icon:I,name,tip,children}){return <div className="row"><h2><I size={19}/>{name}<Help s={tip}/></h2>{children}</div>}
function Tank({s,run}){
let y=240-s.v*1.95,flow=s.u*s.a,lit=flow?'#50fdd3':s.a?'#8da8c1':'#ff826f'
return <svg viewBox="0 0 410 275" dir="ltr" className={'tank '+(run?'moving':'')}>
<defs>
<linearGradient id="glass"><stop stopColor="#c5eeff" stopOpacity=".32"/><stop offset=".09" stopColor="#86cefa" stopOpacity=".10"/><stop offset=".22" stopColor="white" stopOpacity=".18"/><stop offset=".48" stopColor="#addfff" stopOpacity=".04"/><stop offset=".91" stopColor="#469abe" stopOpacity=".22"/><stop offset="1" stopColor="white" stopOpacity=".43"/></linearGradient>
<linearGradient id="liquid" x2="0.26" y2="1"><stop stopColor="#10cee9"/><stop offset=".6" stopColor="#0786ea"/><stop offset="1" stopColor="#165cc2"/></linearGradient>
<linearGradient id="metal"><stop stopColor="#39597d"/><stop offset=".22" stopColor="#a2bbce"/><stop offset=".55" stopColor="#486682"/><stop offset="1" stopColor="#163854"/></linearGradient>
<radialGradient id="top"><stop stopColor="#06bbef"/><stop offset="1" stopColor="#71f0ff"/></radialGradient>
</defs>
<ellipse cx="205" cy="251" rx="130" ry="21" fill="#031326" opacity=".62"/>
<path d="M44 124V89Q44 74 59 74H101M308 221H385" fill="none" stroke="#425e7d" strokeWidth="14"/>
<path d="M44 124V89Q44 74 59 74H101M308 221H385" fill="none" stroke="#8faac6" strokeWidth="5"/>
<path d="M44 124V89Q44 74 59 74H101" stroke={flow?lit:'none'} strokeWidth="5" className="pipe" fill="none"/>
<path d="M308 221H385" stroke={s.q&&(s.v>0||flow)?'#63dbff':'none'} strokeWidth="5" className="pipe"/>
<circle cx="44" cy="138" r="23" fill="#0f2844" stroke={lit} strokeWidth="2"/>
<g transform="translate(44 138)"><g className={flow?'spin':''}>{[0,120,240].map(n=><path key={n} transform={'rotate('+n+')'} d="M0 0Q-13 -10 -2 -16Q10 -15 0 0" fill={lit}/>)}</g></g>
<ellipse cx="205" cy="244" rx="104" ry="19" fill="url(#metal)"/>
<path d="M101 45V240a104 18 0 0 0 208 0V45" fill="#142e51"/>
{flow>0&&<path d={'M104 74Q132 74 132 '+Math.max(y,74)} stroke="#65fffb" fill="none" strokeWidth="5" className="pipe"/>}
{s.v>0&&<><path d={'M101 '+y+'V240a104 18 0 0 0 208 0V'+y+'Z'} fill="url(#liquid)"/><ellipse cx="205" cy={y} rx="104" ry="18" fill="url(#top)" stroke="#96faff"/></>}
<path d="M101 45V240a104 18 0 0 0 208 0V45Z" fill="url(#glass)" stroke="#9ac9ee" strokeOpacity=".7"/>
<ellipse cx="205" cy="45" rx="104" ry="18" fill="#25496a" stroke="#a4d5f5" strokeWidth="2"/><ellipse cx="205" cy="45" rx="93" ry="13" fill="#142f4c" stroke="#587392"/>
{Array.from({length:21},(_,i)=><path key={i} d={'M113 '+(45+i*9.75)+'h'+(i%4?6:15)} stroke="#deefff" opacity=".72"/>)}
{[20,80].map(n=><g key={n} transform={'translate(0 '+(240-n*1.95)+')'}><path d="M130 0H335" stroke="#ffd287" strokeDasharray="4 4"/><text x="340" y="5" fill="#ffe3af">{n} {L()}</text></g>)}
<g textAnchor="middle" fill="white"><text x="205" y="155" fontSize="36" fontWeight="750" style={{paintOrder:'stroke',stroke:'#13477855',strokeWidth:5}}>{F(s.v)}%</text><text x="44" y="181" fill={lit}>{s.u?T('تشغيل','ON'):T('فصل','OFF')}</text></g>
</svg>}
function Chart({data,preview}){
let [hover,H]=state(null),x=t=>48+t*10,y=v=>196-v*1.68,z=u=>276-u*43,rows=data.rows
let line='',cmd='',actual=''
for(let [t,v,u,p,q,a] of rows){line+=(line?'L':'M')+x(t)+' '+y(v);cmd+=cmd?'H'+x(t)+'V'+z(u):'M48 '+z(u);actual+=actual?'H'+x(t)+'V'+z(u*a):'M48 '+z(u*a)}
let end=x(data.t),h=hover!=null?Math.min(data.t,hover):data.t,r=rows.findLast(i=>i[0]<=h),val=F(r[1]+(h-r[0])*r[6]),px=x(h)
return <svg className="chart" dir="ltr" viewBox="0 0 673 314" onPointerMove={e=>{let b=e.currentTarget.getBoundingClientRect();H(Math.max(0,((e.clientX-b.left)*673/b.width-48)/10))}} onPointerLeave={()=>H(null)}>
<defs><linearGradient id="fill" x2="0" y2="1"><stop stopColor="#1785fc" stopOpacity=".25"/><stop offset="1" stopColor="#1785fc" stopOpacity=".02"/></linearGradient></defs>
{[0,20,50,80,100].map(n=><g key={n}><text x="33" textAnchor="end" y={y(n)+4}>{n}</text><path d={'M48 '+y(n)+'H648'} stroke={n===20||n===80?'#e4a050':'var(--grid,#dce6ef)'} strokeDasharray="4 4"/></g>)}
{Array.from({length:13},(_,i)=><g key={i}><path d={'M'+x(i*5)+' 26V281'} stroke="var(--grid,#e9eef4)"/><text x={x(i*5)} y="302" textAnchor="middle">{i*5}</text></g>)}
<text x="5" y="13">{L()}</text><text x="5" y="236">{T('عمل','ON')}</text><text x="5" y="280">{T('فصل','OFF')}</text><text x="4" y="303">{M()}</text>
<path d={line+'V196H48Z'} fill="url(#fill)"/>
<g fill="none" strokeWidth="3" strokeLinejoin="round" strokeDasharray={preview?'8 4':undefined}><path d={line} stroke="var(--volume,#1072ef)"/><path d={cmd} stroke="var(--command,#00a58a)"/><path d={actual} stroke="var(--actual,#884ede)" strokeWidth="2.4" transform="translate(0 5)"/></g>
<path d={'M'+px+' 24V282'} stroke="#65809d" strokeDasharray="3 4"/><circle cx={px} cy={y(val)} r="5" fill="var(--volume,#1072ef)" stroke="white" strokeWidth="2"/>
{hover!=null&&<g transform={'translate('+Math.min(477,px+7)+' 3)'}><rect width="178" height="25" rx="6" fill="#153352"/><text x="89" textAnchor="middle" y="17" fill="white">{F(h)} {M()} · {val} {L()}</text></g>}</svg>}

function App(){
const [night,setNight]=state(()=>{try{return localStorage.getItem('levelLab.theme')!=='light'}catch{return true}})
React.useLayoutEffect(()=>{document.documentElement.dataset.theme=night?'dark':'light';try{localStorage.setItem('levelLab.theme',night?'dark':'light')}catch{}},[night])

let [arab,A]=state(true),[config,C]=state(['normal',6,2]),[m,B]=state(()=>model()),[run,go]=state(false),[speed,S]=state(3),[,paint]=state(0),[full,D]=state(false)
ar=arab
const themeName=night?T('الوضع الفاتح','Light mode'):T('الوضع الداكن','Dark mode')
let [preset,p,q]=config,s=m.s,done=s.t>=60,ready=!run&&!s.t,preview=React.useMemo(()=>{let n=model(...config);n.advance(60);return n.s},[config])
function refresh(){paint(v=>v+1)}
function init(c=config){go(false);C(c);B(model(...c))}
function step(t){go(false);m.advance(t);refresh()}
useEffect(()=>{document.documentElement.dir=arab?'rtl':'ltr';document.documentElement.lang=arab?'ar':'en'},[arab])
useEffect(()=>{let cb=()=>D(!!document.fullscreenElement);document.addEventListener('fullscreenchange',cb);return()=>document.removeEventListener('fullscreenchange',cb)},[])
useEffect(()=>{if(!run)return;let start=performance.now();let id=setInterval(()=>{let now=performance.now();m.advance(s.t+(now-start)*speed/1000);start=now;if(s.t>=60)go(false);refresh()},70);return()=>clearInterval(id)},[m,run,speed])
function csv(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['time_min,volume_L,command,capacity_Lpm,demand_Lpm,available,net_Lpm,actual_on\n'+s.rows.map(r=>[...r,r[2]*r[5]].map(x=>+x.toFixed(6)).join(',')).join('\n')]));a.download='LevelLab-'+preset+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
let labels={normal:T('تشغيل عادي','Normal'),peak:T('ذروة الاستهلاك','Peak demand'),failure:T('عطل المضخة','Pump failure')}
let msg=preset==='normal'?T('استهلاك ثابت طوال الساعة.','Constant demand for one hour.'):preset==='peak'?T('يرتفع الطلب إلى '+(q+2)+' لتر/د من الدقيقة 10 إلى 20.','Demand rises to '+(q+2)+' L/min from minute 10 to 20.'):T('تتعطل المضخة من الدقيقة 18 إلى 28 ثم تعود للعمل.','Pump offline from minute 18 to 28, then restored.')
let error=!s.a||s.v<20||s.u&&m.rate()<=0
let status=!s.a?T('عطل بالمضخة','Pump fault'):s.v<20?T('مخزون منخفض','Low reserve'):s.u&&m.rate()<=0?T('تدفق غير كافٍ','Insufficient flow'):s.u?T('تعبئة','Filling'):s.q?T('تفريغ','Draining'):T('مستقر','Stable')
let ev={'Start OFF':'البداية • فصل','Command ON':'أمر تشغيل','Command OFF':'أمر فصل','Tank empty':'الخزان فارغ','Pump failed':'تعطلت المضخة','Pump restored':'عودة المضخة'}
let stat=ready?preview:s,ok=stat.min>=20&&stat.max<=80
return <><header><div className="wrap row"><div className="brand" dir="ltr"><i><Waves/></i>Level<span>Lab</span><small>AI 414</small></div><div className="flex"><button className="theme" title={themeName} aria-label={themeName} onClick={()=>setNight(!night)}>{night?<Sun/>:<Moon/>}</button><button className="lang"  onClick={()=>A(!arab)}><Languages size={17}/>{T('English','العربية')}</button>{document.fullscreenEnabled&&<button title={T('ملء الشاشة','Fullscreen')} onClick={()=>full?document.exitFullscreen():document.documentElement.requestFullscreen()}>{full?<Minimize/>:<Maximize/>}</button>}</div></div></header>
<main className="wrap"><div className="row intro"><div><h1>{T('التحكم الذكي في خزان المياه','Smart water tank control')}</h1><small>{T('محاكاة نظام هجين بحلقة تحكم مغلقة','Closed-loop hybrid system simulation')}</small></div><div className="clock"><Timer/>{F(s.t)} / 60 {M()}<span className={run?'live':''}>{run?T('مباشر','Live'):done?T('اكتملت','Complete'):ready?T('جاهز','Ready'):T('متوقف','Paused')}</span></div></div>
<section className="setup">
<Head icon={SlidersHorizontal} name={T('إعداد التجربة','Experiment setup')} tip={T('اختر السيناريو وحدد التدفقات قبل البدء. تغيير السيناريو يعيد الساعة للصفر.','Choose inputs before starting. Selecting a scenario restarts at zero.')}>
<div className="tabs">{[Activity,TrendingUp,TriangleAlert].map((I,i)=>{let k=Object.keys(labels)[i];return <button title={[T('يظل الطلب ثابتًا','Demand remains constant'),T('يزيد الطلب من الدقيقة 10 إلى 20','Demand increases from minute 10 to 20'),T('تتوقف المضخة من الدقيقة 18 إلى 28','Pump fails from minute 18 to 28')][i]} key={k} className={preset===k?'chosen':''} onClick={()=>init([k,p,q])}><I/>{labels[k]}</button>})}</div></Head>
<div className="controls">{[q,p].map((v,i)=><div key={i}><div className="row"><b>{i?T('قدرة المضخة','Pump capacity'):T('الاستهلاك الأساسي','Base demand')} <Help s={i?T('كمية المياه الداخلة كل دقيقة عندما تكون المضخة سليمة وتعمل.','Inflow per minute when the pump is healthy and on.'):T('طلب المبنى في الدقيقة. في الذروة يزيد بمقدار لترين.','Outflow requested per minute. Peak demand adds 2 L/min.')}/></b><strong>{v} {R()}</strong></div><input aria-label={i?'P':'q'} type="range" disabled={!ready} min={i} max={i?10:8} value={v} style={{'--val':(v-i)/(i?9:8)*100+'%'}} onChange={e=>init(i?[preset,+e.target.value,q]:[preset,p,+e.target.value])}/></div>)}
<div><b>{T('سرعة العرض','Playback')} <Help s={T('عدد دقائق المحاكاة في كل ثانية حقيقية.','Simulated minutes per real second.')}/></b><div className="speeds" dir="ltr">{[1,3,10].map(v=><button key={v} className={speed===v?'selected':''} onClick={()=>S(v)}>{v}×</button>)}</div></div></div>
<div className="row bottom"><small>{ready?msg:T('لضبط التدفقات من جديد، اضغط إعادة الضبط.','Reset to edit flow settings.')} {ready&&p<=q&&T('تنبيه: القدرة لا تتجاوز الطلب.','Warning: capacity does not exceed demand.')}</small>
<div className="flex actions"><button className="primary" onClick={()=>{if(done)init();go(!run)}}>{run?<Pause/>:<Play fill="currentColor"/>}{run?T('إيقاف مؤقت','Pause'):done?T('تشغيل مجددًا','Replay'):s.t?T('متابعة','Resume'):T('ابدأ المحاكاة','Start simulation')}</button>
<button onClick={()=>init()}><RotateCcw/>{T('إعادة الضبط','Reset')}</button>
<button disabled={done} onClick={()=>step(s.t+1)}><StepForward/><bdi dir="ltr">+1</bdi> {M()}</button>
<button disabled={done} onClick={()=>step(60)}><SkipForward/>{T('للنهاية','Finish')}</button><Help s={T('ابدأ أو أوقف مؤقتًا. تقدم دقيقة واحدة أو احسب ما تبقى فورًا. إعادة الضبط تحفظ إعداداتك.','Run, pause, step a minute or jump to the end. Reset keeps your settings.')}/></div></div></section>
<div className="grid">
<section className="dark"><Head icon={Waves} name={T('الخزان','Live tank')} tip={T('سعة الخزان 100 لتر. الخطان الذهبيان حدّا التشغيل والفصل. رمز المروحة يعكس العمل الفعلي.','100 L capacity. Gold lines mark switching thresholds. The rotor shows actual operation.')}><span className={'badge '+(error?'bad':'')}>{status}</span></Head>
<Tank s={s} run={run}/><div className="flows">{[[ArrowDownLeft,T('الداخل','Inflow'),s.a*s.u*s.p,T('تدفق المضخة الفعلي.','Actual pumped flow.')],[ArrowUpRight,T('الخارج','Outflow'),s.v?s.q:Math.min(s.q,s.u*s.a*s.p),T('عند نفاد المياه لا يتعدى الخارج كمية الداخل.','At empty, outflow cannot exceed inflow.')],[Activity,T('الصافي','Net flow'),m.rate(),T('الداخل ناقص الخارج. السالب يعني أن الخزان يفرغ.','Inflow minus outflow. Negative means draining.')]].map(([I,n,v,h])=><div key={n}><small><I/>{n} <Help s={h}/></small><b><bdi dir="ltr">{v}</bdi> {R()}</b></div>)}</div>
</section>
<section><Head icon={ChartSpline} name={T('المخطط الزمني','Timing diagram')} tip={T('المحور الأفقي بالدقائق. مرّر المؤشر لمعرفة الحجم. الخط المتقطّع توقع قبل البدء والمتصل قياس المحاكاة.','Time in minutes. Hover for volume. Dashed lines preview the run. Solid lines show simulated history.')}><button disabled={!s.t} title={T('تحميل سجل القياسات','Export recorded values')} onClick={csv}><Download/>CSV</button></Head>
<div className="legend">{[T('المخزون','Volume'),T('أمر التشغيل','Command'),T('التشغيل الفعلي','Actual pump')].map((n,i)=><span key={n}><i style={{background:['var(--volume,#1072ef)','var(--command,#00a58a)','var(--actual,#884ede)'][i]}}/>{n}</span>)}{ready&&<em>{T('معاينة الرسم والمؤشرات','Projected chart & metrics')}</em>}</div>
<Chart data={ready?preview:s} preview={ready}/>
<div className="stats">{[[T('نطاق الحجم','Volume range'),F(stat.min)+' – '+F(stat.max)+' '+L(),T('في المعاينة نعرض نطاق الساعة المتوقّع، وبعد البداية نعرض أقل وأعلى قيمة مسجّلة.','Forecast range before starting, then recorded minimum and maximum.')],[T('زمن التشغيل','Pump runtime'),F(stat.on)+' '+M(),T('مجموع الدقائق التي ضخت فيها المضخة فعلاً.','Minutes of actual pumping, excluding faults.')],[T('حدود المخزون','Band check'),ok?T('ضمن الحدود','Within band'):T('تجاوز الحدود','Violated'),T('يتذكر أي خروج عن نطاق 20 إلى 80 لتر خلال التجربة كلها.','Flags any excursion outside 20–80 L, even after recovery.')]].map(([n,v,h],i)=><div key={n}><small>{n} <Help s={h}/></small><b className={i===2?ok?'pass':'red':''}>{v}</b></div>)}</div></section>
</div>
<div className="grid lower"><section><Head icon={Workflow} name={T('نموذج الحالات الهجين','Hybrid automaton')} tip={T('نبدأ من 50 لتر والمضخة مفصولة. في النطاق بين 20 و80 يبقى الأمر السابق. يتغير معدل التدفق عند الانتقال وتظل كمية المياه مستمرة.','Initially OFF at 50 L. Between thresholds the controller retains its state. A transition changes the rate without resetting volume.')}/>
<div className="fsm" dir="ltr"><div className={!s.u?'current':''}>{T('فصل','OFF')} · u = 0<br/>dV/dt = −q</div><center>V ≤ 20<br/>⟶<br/>⟵<br/>V ≥ 80</center><div className={s.u?'current':''}>{T('تشغيل','ON')} · u = 1<br/>dV/dt = aP − q</div></div>
<div className="row"><small>{T('جاهزية المضخة','Availability')} · a = {s.a} <Help s={T('a يساوي صفر عند العطل. P قدرة المضخة وq الطلب وu أمر التشغيل.','a is zero during a fault. P is capacity, q demand and u command.')}/></small><button disabled={done||ready} title={T("متاح بعد بدء التجربة","Available once started")} onClick={()=>{m.change('a',1-s.a);refresh()}}><Zap/>{s.a?T('محاكاة عطل','Inject fault'):T('إصلاح المضخة','Repair pump')}</button></div></section>
<section><Head icon={History} name={T('سجل الأحداث','Event history')} tip={T('أحدث انتقال في الأعلى، ومعه وقت حدوثه وحجم المياه وقتها.','Newest first, with event time and volume at the transition.')}/><div className="events">{s.events.map(([t,n,v],i)=><div key={i}><span>{F(t)} {M()}</span><b>{ar?ev[n]||n.replace('L/min','لتر/د').replace('q =','الطلب'):n}</b><span>{F(v)} {L()}</span></div>)}</div></section></div>
</main></>}
createRoot(document.getElementById('root')).render(<App/>)

