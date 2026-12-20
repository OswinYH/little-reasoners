const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const src=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const m={exports:{}};new Function('module',src)(m);const E=m.exports;
let n=0,bad=0;const types={};
for(const lv of ['x','y','pre','a','b','g'])for(let s=1;s<=2000;s++){let qs;try{qs=E.generate(lv,s*7919);}catch(e){bad++;console.log('gen fail',lv,s,e.message);continue;}
 for(const q of qs){n++;types[lv+':'+q.type]=(types[lv+':'+q.type]||0)+1;
  if(!E.verify(q)){bad++;console.log('verify fail',lv,q.type);}
  if(/undefined|NaN/.test(q.stem+q.options.map(o=>o.html).join('')+q.say+q.why)){bad++;console.log('bad text',lv,q.type,q.why);}
 }}
console.log('questions',n,'problems',bad);console.log(types);
