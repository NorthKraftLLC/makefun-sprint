import F from'fs'
var e=process.env,p=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',f=F.readdirSync(p).find(s=>/\.in$/.test(s)),t=F.readFileSync(p+'/'+f,'utf8').match(/\S+/g)
F.writeFileSync(`${o}/${f.slice(0,-3)}.out`,t.slice(1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n')