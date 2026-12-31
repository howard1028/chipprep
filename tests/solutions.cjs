const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {drills,cHeader,bank,sources}=vm.runInNewContext(['data','practice','chapters','labs'].map(n=>fs.readFileSync('docs/'+n+'.js','utf8')).join('\n')+';({drills,cHeader,bank,sources})')
const group=lang=>drills.filter(d=>d.lang===lang)
fs.mkdirSync('tmp',{recursive:true})
for (const d of drills) {
 assert(d.name && d.prompt && d.alt && d.why && d.code && d.test && d.example)
 for(const k of d.src)assert(sources[k],d.name+' has bad source '+k)
}
assert.equal(new Set(drills.map(d=>d.name)).size,drills.length)
const c=group('C')
assert.equal(c.filter(d=>d.other).length,20)
for(const d of c.filter(d=>d.other)){
 assert.notEqual(d.code,d.other)
 assert.equal(d.group==='bugs',!!d.broken)
}
function suite(alt){
 return [cHeader,'#include <stdio.h>', ...new Set(c.map(d=>d.fixture).filter(Boolean).map(f=>f.split('\n')).flat()),...c.map(d=>alt && d.other || d.code),'int main(void){',...c.map(d=>'{'+d.test+'}'), 'puts("C cases passed: '+c.length+' ('+(alt?'second':'first')+')");return 0;}'].join('\n')
}
fs.writeFileSync('tmp/alternate.c',suite(true))
fs.writeFileSync('tmp/solutions.c',suite(false))
fs.writeFileSync('tmp/solutions.py',group('Python').map(d=>d.code+'\n'+d.test+'\n').join('\n')+'\nprint("Python cases passed:",'+group('Python').length+')')
fs.writeFileSync('tmp/solutions.sv',group('SV').map(d=>d.code).join('\n')+'\n')
console.log({drills:drills.length,quiz:bank.length,sources:Object.keys(sources).length})
