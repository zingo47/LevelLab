function model(preset='normal',p=6,q=2){
 const s={preset,t:0,v:50,u:0,p,q,a:1,min:50,max:50,on:0,events:[],rows:[]}
 const schedule=preset==='peak'?[[10,'q',q+2],[20,'q',q]]:preset==='failure'?[[18,'a',0],[28,'a',1]]:[]
 function event(label){s.events.unshift([s.t,label,s.v])}
 function rate(){let r=s.a*s.u*s.p-s.q;return s.v<=0?Math.max(0,r):r}
 function record(){s.rows.push([s.t,s.v,s.u,s.p,s.q,s.a,rate()])}
 function change(k,value){s[k]=value;event(k==='a'?(value?'Pump restored':'Pump failed'):k+' = '+value+' L/min');record()}
 function advance(end){
 end=Math.min(60,end)
 while(end-s.t>1e-9){
 let r=rate(),edge=r>0?80:s.u?0:20
 let hit=r===0?Infinity:s.t+(edge-s.v)/r
 let next=Math.min(end,hit,schedule[0]?.[0]??Infinity)
 let dt=next-s.t
 s.on+=dt*s.u*s.a;s.v+=r*dt;s.t=next
 if(Math.abs(next-hit)<1e-9){s.v=edge;if(edge===0)event('Tank empty');else{s.u=1-s.u;event(s.u?'Command ON':'Command OFF')}}
 s.min=Math.min(s.min,s.v);s.max=Math.max(s.max,s.v)
 if(schedule.length&&Math.abs(schedule[0][0]-next)<1e-9){let [,k,val]=schedule.shift();change(k,val)}
 record()
 }
 }
 event('Start OFF');record();return {s,advance,change,rate}
}

export default model