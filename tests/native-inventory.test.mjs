import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const files=await Promise.all(['native-inventory.js','native-app.js','native-app.html','index.html'].map(f=>readFile(new URL('../'+f,import.meta.url),'utf8')));
const [inventory,app,html,gallery]=files;
const context=vm.createContext({document:{addEventListener(){}}});
vm.runInContext(inventory+'\n'+app.replace(/nativeRender\(\);\s*$/,'')+'\nglobalThis.nativeGroups=NATIVE_GROUPS;globalThis.nativeViews=nativeViews;',context);
const entries=context.nativeGroups.flatMap(g=>g.screens);
assert.equal(new Set(entries.map(e=>e[0])).size,entries.length);
for(const [id,,view] of entries){
 assert.ok(context.nativeViews[view],id+' has a renderer');
 const result=context.nativeViews[view]();
 assert.equal(typeof result.content,'string',id+' content is HTML');
 assert.ok(result.content.length>80,id+' is not an empty frame');
 assert.doesNotMatch([result.content,result.sheet,result.alert,result.menu].join(''),/<img\b|<image\b|data:image\//i,id+' contains no screenshot/image element');
}
assert.doesNotMatch(html,/<img\b|<image\b|data:image\//i,'native document uses only DOM/CSS/SVG');
assert.match(gallery,/screenfit-native-source/);
assert.match(gallery,/data-review-mode="native"/);
assert.match(html,/Ứng dụng đổi ngay/);
assert.match(html,/Mỗi cú có 8 đặc điểm/);
assert.match(html,/7 đặc điểm ngẫu nhiên/,'native copy discrepancy is preserved');
console.log(`${entries.length} native HTML states render across ${context.nativeGroups.length} groups; no app screenshots embedded.`);
