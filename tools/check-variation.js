const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const src=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];const m={exports:{}};new Function('module',src)(m);const E=m.exports;
for(const lv of E.LEVELS.map(l=>l.id)){let ov=0,tot=0,orderSame=0,mixSame=0;const N=100;
 for(let i=0;i<N;i++){const seen=[];let prev=null;
  for(let k=0;k<5;k++){const t=E.generate(lv,(i*97+k*13+7)>>>0,new Set(seen));
   if(prev){const sp=new Set(seen);ov+=t.filter(q=>sp.has(q.sig)).length;tot+=t.length;
     if(prev.map(q=>q.type).join()==t.map(q=>q.type).join())orderSame++;
     const cnt=a=>{const c={};a.forEach(q=>c[q.type]=(c[q.type]||0)+1);return JSON.stringify(Object.entries(c).sort());};if(cnt(prev)==cnt(t))mixSame++;}
   seen.push(...t.map(q=>q.sig));prev=t;}}
 console.log(lv,'repeats vs all earlier tests (5 redos):',(100*ov/tot).toFixed(2)+'%','| same type order:',(100*orderSame/(N*4)).toFixed(1)+'%','| same type mix:',(100*mixSame/(N*4)).toFixed(0)+'%');}
