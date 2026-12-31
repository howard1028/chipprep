const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {drills,cHeader,bank,sources}=vm.runInNewContext(['data','practice'].map(n=>fs.readFileSync('docs/'+n+'.js','utf8')).join('\n')+';({drills,cHeader,bank,sources})')
const group=lang=>drills.filter(d=>d.lang===lang)
fs.mkdirSync('tmp',{recursive:true})
for (const d of drills) {
 assert(d.name && d.prompt && d.alt && d.why && d.code && d.test && d.example)
 for(const k of d.src)assert(sources[k],d.name+' has bad source '+k)
}
assert.equal(new Set(drills.map(d=>d.name)).size,drills.length)
const c=group('C')
fs.writeFileSync('tmp/solutions.c',[cHeader,'#include <stdio.h>',...c.map(d=>d.code),'int main(void){',...c.map(d=>'{'+d.test+'}'), 'puts("C cases passed: '+c.length+'");return 0;}'].join('\n'))
fs.writeFileSync('tmp/solutions.py',group('Python').map(d=>d.code+'\n'+d.test+'\n').join('\n')+'\nprint("Python cases passed:",'+group('Python').length+')')
fs.writeFileSync('tmp/solutions.sv',group('SV').map(d=>d.code).join('\n')+'\n')
console.log({drills:drills.length,quiz:bank.length,sources:Object.keys(sources).length})
