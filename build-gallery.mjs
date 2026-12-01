import {readFile,writeFile} from 'node:fs/promises';
const base=new URL('./',import.meta.url);
const [shell,css,js,app]=await Promise.all(['gallery-shell.html','gallery.css','gallery.js','app.html'].map(file=>readFile(new URL(file,base),'utf8')));
const encoded=JSON.stringify(app).replaceAll('<','\\u003c');
const html=shell.replace('<!-- GALLERY_STYLES -->',()=>'<style>\n'+css+'\n</style>').replace('<!-- APP_SOURCE -->',()=>encoded).replace('<!-- GALLERY_SCRIPT -->',()=>'<script>\n'+js+'\n</script>');
await Promise.all(['index.html','screens.html'].map(file=>writeFile(new URL(file,base),html)));
console.log('Built index.html and screens.html ('+Math.round(Buffer.byteLength(html)/1024)+' KB) — self-contained screen gallery.');
