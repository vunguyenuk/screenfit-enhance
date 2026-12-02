import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const files=await Promise.all(['screen-inventory.js','review-inventory.js','native-inventory.js','native-comparisons.js','index.html'].map(f=>readFile(new URL('../'+f,import.meta.url),'utf8')));
const context=vm.createContext({});
vm.runInContext(files.slice(0,4).join('\n')+'\nglobalThis.result={groups:SCREENFIT_GROUPS,native:NATIVE_GROUPS,pairs:NATIVE_COMPARISONS};',context);
const {groups,native,pairs}=context.result;
const nativeIds=new Set(native.flatMap(g=>g.screens.map(s=>s[0])));
const newIds=new Set(groups.flatMap(g=>g.screens.map(s=>s[0])));
assert.equal(pairs.length,nativeIds.size,'every observed native screen has a comparison row');
assert.equal(new Set(pairs.map(p=>p[0])).size,pairs.length,'no duplicate comparison rows');
for(const [id,target,note] of pairs){assert.ok(nativeIds.has(id),id);assert.ok(target===null||newIds.has(target),id+' has a real redesigned target');assert.ok(note.length>30,id+' states the relationship');}
assert.equal(pairs.find(p=>p[0]==='n-schedule-confirm')[1],null,'missing confirmation is disclosed, not matched to an unrelated screen');
const matched=new Set(pairs.map(p=>p[1]).filter(Boolean));
const extra=[...newIds].filter(id=>!matched.has(id));
assert.equal(matched.size+extra.length,newIds.size,'all redesigned states covered by pairs or additions');
assert.match(files[4],/data-review-mode="app-compare"/);
assert.match(files[4],/const NATIVE_COMPARISONS=/,'standalone gallery embeds comparison map');
console.log(`${pairs.length} native comparison rows, ${matched.size} distinct redesigned targets, ${extra.length} additional redesigned states; no invalid mappings.`);
