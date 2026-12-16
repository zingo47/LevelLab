const fs=require('fs'),assert=require('assert')
const model=Function(fs.readFileSync('model.js','utf8').split('export default')[0]+';return model')();for(let name of ['normal','peak','failure']){
let m=model(name);m.advance(60);let s=m.s;console.log(name,s.events,s.min,s.max,s.on,s.v)
for(let dt of [.033,.7,1,3.4]){
let n=model(name);while(n.s.t<59.999999)n.advance(n.s.t+dt)
for(let k of ['v','min','max','on'])assert(Math.abs(s[k]-n.s[k])<1e-6)
}
}
for(let [id,expected] of Object.entries({normal:[15,30,20,80,15,20],peak:[12.5,31.25,20,80,18.75,22.5],failure:[15,45,12,80,20,50]})){
 let m=model(id);m.advance(60);let s=m.s
 let times=s.events.filter(e=>e[1].startsWith('Command')).reverse().map(e=>e[0])
 assert.deepStrictEqual([...times.slice(0,2),s.min,s.max,s.on,s.v],expected)
}
for(let p=1;p<=10;p++)for(let q=0;q<=8;q++){
 let m=model();m.change('p',p);m.change('q',q);m.advance(60)
 assert(m.s.min>=0&&m.s.max<=80)
 if(p>=q)assert(m.s.min>=20)
 if(!q)assert.equal(m.s.v,50)
 if(q===p)assert.equal(m.s.v,20)
}
console.log('PASS: 3 presets, 12 playback comparisons and 90 flow combinations')
for(const id of ['normal','peak','failure'])for(let p=1;p<=10;p++)for(let q=0;q<=8;q++){
 let m=model(id,p,q);m.advance(60)
 assert(m.s.q===q&&m.s.min>=0&&m.s.max<=80)
 let n=model(id,p,q);for(let i=1;i<=240;i++)n.advance(i/4)
 for(let k of ['v','min','max','on'])assert(Math.abs(n.s[k]-m.s[k])<1e-6)
}
console.log('270 scenario/flow combinations passed')
