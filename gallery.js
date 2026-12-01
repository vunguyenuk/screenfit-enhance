(() => {
  'use strict';
  const groups = SCREENFIT_GROUPS;
  const source=JSON.parse(document.getElementById('screenfit-source').textContent);
  const beforeSource=JSON.parse(document.getElementById('screenfit-before-source').textContent);
  const total=groups.reduce((sum,group)=>sum+group.screens.length,0);
  document.getElementById('total-count').textContent=total+' giao diện';
  document.getElementById('inventory-count').textContent=groups.length+' luồng · '+total+' giao diện và trạng thái';
  const nav=document.getElementById('group-nav');
  const container=document.getElementById('screen-groups');
  let number=0;
  const pending=new WeakMap();
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){mount(entry.target,pending.get(entry.target));observer.unobserve(entry.target);}}),{rootMargin:'1000px 0px'});
  const seedSchedules=[{id:'morning',name:'Đọc sách buổi sáng',start:'06:00',end:'07:00',days:[0,1,2,3,4],enabled:true,icon:'sun',tone:'blue'},{id:'evening',name:'Bữa tối trọn vẹn',start:'18:30',end:'19:30',days:[0,1,2,3,4,5,6],enabled:false,icon:'leaf',tone:'mint'}];
  function mount(slot,screen){
    if(!screen||slot.querySelector('iframe'))return;
    const [,label,route,,mode]=screen;
    const config={route,mode,schedules:seedSchedules};
    const setup=`\nconst galleryPreview=${JSON.stringify(config)};\nlet previewRoute=galleryPreview.route;\n`;
    const init='state=initialState(); configureFlowPreview(galleryPreview);';
    const action='activateFlowPreview(galleryPreview);';
    let doc=(slot.dataset.version==='before'?beforeSource:source).replace("'use strict';","'use strict';"+setup);
    doc=doc.replace(/try\{const saved=JSON\.parse\(localStorage[\s\S]*?catch\{storageAvailable=false;\}/,'');
    doc=doc.replace(/function save\(\)\{try\{localStorage[\s\S]*?\nlet route=/,'function save(){}\nlet route=');
    doc=doc.replace("const key=location.hash.slice(1).split('?')[0]||'home';",'const key=previewRoute;');
    doc=doc.replace('if(location.hash!==`#${next}`)history.pushState(null,\'\',`#${next}`);','previewRoute=next;');
    doc=doc.replace(/function syncLocation\(\)[\s\S]*?(?=\$\('#mobile-navigation'\))/, '');
    doc=doc.replace('fitPreview();\nif(state.timer',init+'\nfitPreview();\nif(state.timer');
    doc=doc.replace(/render\(\);\s*<\/script>/, 'render();\n'+action+'\n<\/script>');
    doc=doc.replace('</head>',`<style>html,body{width:390px;min-width:390px;height:884px;min-height:884px;margin:0;padding:0;background:transparent;display:block;overflow:hidden;color-scheme:light}.presentation-brand,.presentation-note{display:none!important}.device{width:390px!important;height:884px!important;min-height:884px!important;border-radius:44px!important;zoom:1!important;transform:none!important;box-shadow:none!important}.dialog{max-height:calc(100dvh - 40px)}</style></head>`);
    const iframe=document.createElement('iframe');
    iframe.title=label;
    iframe.setAttribute('sandbox','allow-scripts allow-forms');
    iframe.srcdoc=doc;
    slot.replaceChildren(iframe);
  }
  for(const group of groups){
    const link=document.createElement('a');link.href='#'+group.id;link.textContent=group.name;const badge=document.createElement('b');badge.textContent=group.screens.length;link.append(badge);nav.append(link);
    const section=document.createElement('section');section.className='screen-group';section.id=group.id;
    const heading=document.createElement('h2');heading.className='group-heading';heading.textContent=group.name;const count=document.createElement('span');count.textContent=group.screens.length+' giao diện';heading.append(count);
    const description=document.createElement('p');description.className='group-description';description.textContent=group.description;
    const grid=document.createElement('div');grid.className='screen-grid';
    section.append(heading,description,grid);container.append(section);
    for(const screen of group.screens){
      const [id,label,route,help,mode]=screen;
      const item=document.createElement('article');item.className='screen-item';item.id=id;
      const meta=document.createElement('div');meta.className='screen-meta';
      const permalink=document.createElement('a');permalink.className='permalink';permalink.href='#'+id;
      const index=document.createElement('span');index.className='screen-number';index.textContent=String(++number).padStart(2,'0');
      const name=document.createElement('h3');name.className='screen-name';name.textContent=label;permalink.append(index,name);
      const code=document.createElement('code');code.textContent='Luồng: '+route+(mode?' · '+mode:'');
      const text=document.createElement('p');text.textContent=help;const evidence=document.createElement('span');evidence.className='evidence '+(screen[5]||'existing');evidence.textContent={observed:'Đã đối chiếu iPhone',feedback:'Bổ sung theo feedback',edge:'Trường hợp bổ sung',existing:'Đã có trong bản thiết kế'}[screen[5]||'existing'];meta.append(permalink,evidence,code,text);
      const space=document.createElement('div');space.className='phone-space';const phone=document.createElement('div');phone.className='phone';const loading=document.createElement('div');loading.className='phone-loading';loading.textContent=label;phone.append(loading);space.append(phone);item.append(meta,space);grid.append(item);
      pending.set(phone,screen);observer.observe(phone);
    }
  }
  const comparison=document.getElementById('comparison-groups');
  const currentScreens=groups.flatMap(g=>g.screens),oldScreens=BEFORE_GROUPS.flatMap(g=>g.screens);
  for(const [name,beforeId,afterId,note] of REVIEW_COMPARISONS){
    const section=document.createElement('section');section.className='comparison-group';
    const title=document.createElement('h2');title.textContent=name;
    const text=document.createElement('p');text.className='group-description';text.textContent=note;
    const row=document.createElement('div');row.className='comparison-pair';
    for(const [version,id,list] of [['before',beforeId,oldScreens],['after',afterId,currentScreens]]){
      const item=document.createElement('article');item.className='comparison-item';
      const label=document.createElement('h3');label.textContent=version==='before'?'Trước · bản thiết kế 88 trạng thái':'Sau · bổ sung feedback + màu Sleepyal';item.append(label);
      const screen=list.find(s=>s[0]===id);
      if(screen){const caption=document.createElement('p');caption.textContent=screen[1];item.append(caption);const space=document.createElement('div');space.className='phone-space';const phone=document.createElement('div');phone.className='phone';phone.dataset.version=version;space.append(phone);item.append(space);pending.set(phone,screen);observer.observe(phone);}
      else{const empty=document.createElement('div');empty.className='comparison-empty';empty.textContent='Chưa có trong bản thiết kế trước';item.append(empty);}
      row.append(item);
    }
    section.append(title,text,row);comparison.append(section);
  }
  document.addEventListener('click',event=>{const toggle=event.target.closest('[data-review-mode]');if(!toggle)return;const compare=toggle.dataset.reviewMode==='compare';container.hidden=compare;comparison.hidden=!compare;nav.hidden=compare;document.querySelectorAll('[data-review-mode]').forEach(b=>b.setAttribute('aria-pressed',b===toggle));if(compare){for(const slot of Array.from(comparison.querySelectorAll('.phone')).slice(0,2)){mount(slot,pending.get(slot));observer.unobserve(slot);}}});
  const size=document.getElementById('screen-size');
  document.addEventListener('click',event=>{
    const anchor=event.target.closest('a[href^="#"]');
    if(!anchor)return;
    const target=document.getElementById(anchor.getAttribute('href').slice(1));
    if(!target)return;
    const slots=target.matches('.screen-item')?target.querySelectorAll('.phone'):Array.from(target.querySelectorAll('.phone')).slice(0,4);
    for(const slot of slots){mount(slot,pending.get(slot));observer.unobserve(slot);}
  });
  function applySize(){const available=document.documentElement.clientWidth-(innerWidth<=700?32:64);const scale=Math.min(Number(size.value),available/410);document.documentElement.style.setProperty('--screen-scale',String(scale));document.getElementById('size-value').textContent=Math.round(scale*100)+'%';}
  size.addEventListener('input',applySize);window.addEventListener('resize',applySize);applySize();
  const sections=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){for(const a of nav.children){if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}},{rootMargin:'-10% 0px -65% 0px'});
  for(const section of container.children)sections.observe(section);
})();
