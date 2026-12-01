import {readFile,writeFile} from 'node:fs/promises';
const base=new URL('./',import.meta.url);
let html=await readFile(new URL('shell.html',base),'utf8');
let css=await readFile(new URL('styles.css',base),'utf8');
const portrait=await readFile(new URL('assets/avatar.jpg',base));
css=css.replace('/* PROFILE_PHOTO */',()=>`:root{--profile-photo:url("data:image/jpeg;base64,${portrait.toString('base64')}")}`);
const js=await readFile(new URL('app.js',base),'utf8');
const views=await readFile(new URL('screens.js',base),'utf8');
const ux=await readFile(new URL('ux.js',base),'utf8');
const {readdir}=await import('node:fs/promises');
const symbols=[];
for(const name of (await readdir(new URL('assets/icons/',base))).filter(n=>n.endsWith('.svg'))){const raw=await readFile(new URL('assets/icons/'+name,base),'utf8');symbols.push(`<symbol id="i-${name.slice(0,-4)}" viewBox="0 0 24 24">${raw.match(/<svg[^>]*>([\s\S]*?)<\/svg>/)[1]}</symbol>`);}
html=html.replace('<!-- STYLES -->',()=>`<style id="screenfit-styles">\n${css}\n</style>`);
html=html.replace('<!-- ICONS -->',()=>`<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">${symbols.join('')}</svg>`);
html=html.replace('<!-- APP -->',()=>`<script id="screenfit-app">\n${ux}\n${views}\n${js}\n</script>`);
await writeFile(new URL('app.html',base),html);
console.log('Built self-contained app.html — no server or installation needed.');
await import('./build-gallery.mjs');
