(() => {
  'use strict';
  const groups = SCREENFIT_GROUPS;
  const source=JSON.parse(document.getElementById('screenfit-source').textContent);
  const beforeSource=JSON.parse(document.getElementById('screenfit-before-source').textContent);
  const nativeSource=JSON.parse(document.getElementById('screenfit-native-source').textContent);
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
    if(slot.dataset.version==='native'){
      const iframe=document.createElement('iframe');iframe.title=screen[1];iframe.setAttribute('sandbox','allow-scripts allow-forms');
      iframe.srcdoc=nativeSource.replace("/* NATIVE_SCREEN */'homeWeek'",JSON.stringify(screen[4]));slot.replaceChildren(iframe);return;
    }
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
  const nativeContainer=document.getElementById('native-screen-groups'),nativeNav=document.getElementById('native-nav');
  const nativeTotal=NATIVE_GROUPS.reduce((sum,g)=>sum+g.screens.length,0);
  let nativeNumber=0;
  for(const group of NATIVE_GROUPS){
    const link=document.createElement('a');link.href='#'+group.id;link.textContent=group.name;const badge=document.createElement('b');badge.textContent=group.screens.length;link.append(badge);nativeNav.append(link);
    const section=document.createElement('section');section.className='screen-group';section.id=group.id;
    const heading=document.createElement('h2');heading.className='group-heading';heading.textContent=group.name;const count=document.createElement('span');count.textContent=group.screens.length+' màn / trạng thái';heading.append(count);
    const description=document.createElement('p');description.className='group-description';description.textContent=group.description;
    const grid=document.createElement('div');grid.className='screen-grid';section.append(heading,description,grid);nativeContainer.append(section);
    for(const entry of group.screens){
      const [id,label,view,note,earlier]=entry;const screen=[id,label,'native',note,view];
      const article=document.createElement('article');article.className='screen-item native-screen-item';article.id=id;
      const meta=document.createElement('div');meta.className='screen-meta';const permalink=document.createElement('a');permalink.href='#'+id;permalink.className='permalink';
      const index=document.createElement('span');index.className='screen-number';index.textContent=String(++nativeNumber).padStart(2,'0');
      const title=document.createElement('h3');title.className='screen-name';title.textContent=label;permalink.append(index,title);
      const evidence=document.createElement('span');evidence.className='evidence observed';evidence.textContent=earlier==='earlier'?'Đã xem trước trong phiên làm việc':'Đã xem trên Phone Mirroring';
      const tag=document.createElement('code');tag.textContent='HTML / CSS / SVG · '+view;
      const description=document.createElement('p');description.textContent=note;meta.append(permalink,evidence,tag,description);
      const space=document.createElement('div');space.className='phone-space';const phone=document.createElement('div');phone.className='phone';phone.dataset.version='native';
      const loading=document.createElement('div');loading.className='phone-loading';loading.textContent=label;phone.append(loading);space.append(phone);article.append(meta,space);grid.append(article);pending.set(phone,screen);observer.observe(phone);
    }
  }
  const pendingSection=document.createElement('section');pendingSection.className='native-pending screen-group';pendingSection.id='native-pending';
  const pendingHeading=document.createElement('h2');pendingHeading.className='group-heading';pendingHeading.textContent='Các màn chưa quan sát được';
  const pendingIntro=document.createElement('p');pendingIntro.className='group-description';pendingIntro.textContent='Các nhánh này chưa có khung HTML xác nhận từ app thật. Không gộp với '+nativeTotal+' màn đã dựng.';
  pendingSection.append(pendingHeading,pendingIntro);
  for(const [label,reason] of NATIVE_PENDING){const row=document.createElement('div');row.className='native-pending-row';const h=document.createElement('h3');h.textContent=label;const p=document.createElement('p');p.textContent=reason;row.append(h,p);pendingSection.append(row);}nativeContainer.append(pendingSection);
  const appComparison=document.getElementById('app-comparison-groups'),appCompareNav=document.getElementById('app-compare-nav');
  const newById=new Map(currentScreens.map(s=>[s[0],s]));
  const matchById=new Map(NATIVE_COMPARISONS.map(([id,newId,note])=>[id,{newId,note}]));
  const matchedNew=new Set(NATIVE_COMPARISONS.map(m=>m[1]).filter(Boolean));
  function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text)node.textContent=text;return node;}
  function preview(screen,version){
    const space=el('div','phone-space'),phone=el('div','phone');phone.dataset.version=version;
    phone.append(el('div','phone-loading',screen[1]));space.append(phone);pending.set(phone,screen);observer.observe(phone);return space;
  }
  function comparisonNav(id,label,count){const a=el('a','',label);a.href='#'+id;a.append(el('b','',String(count)));appCompareNav.append(a);}
  const overview=el('div','version-overview');
  for(const [label,count,note] of [
    ['01 · App hiện tại',nativeTotal+' màn đã quan sát','Dựng HTML từ Phone Mirroring; giữ giao diện xanh và sáu tab. Minh họa được vẽ lại bằng SVG.'],
    ['02 · Thiết kế mới',total+' màn / trạng thái','Hướng Sleepyal: nền xanh nhạt, thẻ sáng, điều hướng và nút chính màu đen.']
  ]){const item=el('div','version-summary');item.append(el('h2','',label),el('strong','',count),el('p','',note));overview.append(item);}
  appComparison.append(overview);
  const orderedNativeGroups=[NATIVE_GROUPS.find(g=>g.id==='native-onboarding'),...NATIVE_GROUPS.filter(g=>g.id!=='native-onboarding')];
  let pairNumber=0;
  for(const group of orderedNativeGroups){
    const section=el('section','screen-group app-comparison-flow');section.id='vs-'+group.id;
    comparisonNav(section.id,group.name,group.screens.length);
    const heading=el('h2','group-heading',group.name);heading.append(el('span','',group.screens.length+' cặp đối chiếu'));
    section.append(heading,el('p','group-description',group.description));const flowGrid=el('div','app-comparison-grid');section.append(flowGrid);
    for(const entry of group.screens){
      const [id,label,view,note]=entry,match=matchById.get(id),after=newById.get(match.newId);
      const pair=el('article','app-comparison-row');pair.id='vs-'+id;
      const title=el('h3','pair-heading'),anchor=el('a','permalink');anchor.href='#'+pair.id;anchor.append(el('span','screen-number',String(++pairNumber).padStart(2,'0')),document.createTextNode(label));title.append(anchor);
      pair.append(title,el('p','pair-note',match.note));
      const row=el('div','app-comparison-pair');row.tabIndex=0;row.setAttribute('role','region');row.setAttribute('aria-label','Đối chiếu '+label+' · cuộn ngang để xem hai phiên bản');pair.append(el('p','compare-scroll-hint','Cuộn ngang để xem hai phiên bản ở kích thước lớn.'));
      const before=el('div','app-comparison-lane current-lane');before.append(el('h4','lane-label','App hiện tại'),el('p','lane-caption',label),preview([id,label,'native',note,view],'native'));
      const next=el('div','app-comparison-lane new-lane');next.append(el('h4','lane-label','Thiết kế mới'),el('p','lane-caption',after?after[1]:'Chưa có màn tương đương'));
      if(after)next.append(preview(after,'after'));else next.append(el('div','comparison-empty','Chưa có bước xác nhận chặn tất cả ứng dụng trong bản mới.'));
      row.append(before,next);pair.append(row);
      const details=el('details','pair-details');details.append(el('summary','','Ghi chú từng phiên bản'));
      details.append(el('p','','App hiện tại: '+note),el('p','','Thiết kế mới: '+(after?after[3]:'Cần thiết kế thêm bước xác nhận.')));pair.append(details);flowGrid.append(pair);
    }
    appComparison.append(section);
  }
  const extras=el('section','screen-group comparison-additions');extras.id='vs-additions';
  const extraCount=currentScreens.filter(s=>!matchedNew.has(s[0])).length;
  comparisonNav(extras.id,'Màn mới bổ sung',extraCount);
  const extraTitle=el('h2','group-heading','Các màn còn lại của thiết kế mới');extraTitle.append(el('span','',extraCount+' màn / trạng thái'));
  extras.append(extraTitle,el('p','group-description','Các màn này chưa được ghép với một trong '+nativeTotal+' màn app hiện tại đã quan sát. Có màn bổ sung theo feedback và có nhánh app thật chưa mở được; không có nghĩa app hiện tại thiếu toàn bộ các màn này.'));
  for(const group of groups){
    const screens=group.screens.filter(s=>!matchedNew.has(s[0]));if(!screens.length)continue;
    const block=el('div','addition-group');block.append(el('h3','',group.name+' · '+screens.length));
    const grid=el('div','screen-grid');
    for(const screen of screens){
      const item=el('article','screen-item');item.id='vs-new-'+screen[0];
      const meta=el('div','screen-meta');const a=el('a','permalink');a.href='#'+item.id;a.append(el('h4','screen-name',screen[1]));
      meta.append(a,el('span','evidence feedback','Thiết kế mới · chưa ghép cặp'),el('p','',screen[3]));
      item.append(meta,preview(screen,'after'));grid.append(item);
    }block.append(grid);extras.append(block);
  }
  const limitations=el('details','comparison-limitations');limitations.append(el('summary','','Các nhánh app hiện tại chưa xác minh'));
  for(const [label,reason] of NATIVE_PENDING)limitations.append(el('p','',label+': '+reason));extras.append(limitations);appComparison.append(extras);
  const originalHeading=document.querySelector('.intro h1').textContent,originalDescription=document.querySelector('.intro>p').textContent;
  function selectReviewMode(mode){
    const isNative=mode==='native',compare=mode==='compare',appCompare=mode==='app-compare';appComparison.hidden=!appCompare;appCompareNav.hidden=!appCompare;container.hidden=isNative||compare||appCompare;nativeContainer.hidden=!isNative;comparison.hidden=!compare;nav.hidden=isNative||compare||appCompare;nativeNav.hidden=!isNative;
    document.querySelectorAll('[data-review-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.reviewMode===mode));document.querySelector('.palette-strip').hidden=mode!=='all';document.querySelector('.evidence-legend').hidden=isNative||compare||appCompare;
    document.getElementById('total-count').textContent=appCompare?nativeTotal+' hiện tại / '+total+' mới':isNative?nativeTotal+' màn app hiện tại':compare?REVIEW_COMPARISONS.length+' cặp đối chiếu':total+' giao diện mới';
    document.getElementById('inventory-count').textContent=appCompare?nativeTotal+' màn hiện tại theo '+NATIVE_GROUPS.length+' luồng · '+extraCount+' màn mới chưa ghép':isNative?NATIVE_GROUPS.length+' nhóm · '+nativeTotal+' màn / trạng thái đã quan sát':compare?'Mốc trước: bản HTML 88 trạng thái':groups.length+' luồng · '+total+' giao diện và trạng thái';
    document.querySelector('.intro h1').textContent=appCompare?'App hiện tại / Thiết kế mới':isNative?'Màn hình app hiện tại · HTML':compare?'Đối chiếu thiết kế trước / sau':originalHeading;
    document.querySelector('.intro>p').textContent=appCompare?'Đặt hai phiên bản cạnh nhau theo từng luồng để xem những gì giữ lại, thay đổi hoặc còn thiếu. Mỗi khung là HTML có thể cuộn và thao tác, không phải ảnh chụp. Ghi chú nêu rõ các cặp khác trạng thái hoặc đã chuyển vị trí.':isNative?'Dựng lại bằng HTML từ app ScreenFit trên Phone Mirroring. Cuộn và bấm trực tiếp trong từng khung; không dùng ảnh chụp app. Minh họa trứng, cú và cúp được vẽ lại bằng SVG. Các màn chưa quan sát được được ghi riêng ở cuối trang.':compare?'So sánh bản thiết kế HTML 88 trạng thái đã lưu trước feedback với bản đã bổ sung. Mốc trước này không phải app iPhone hiện tại.':originalDescription;
    const appLink=document.querySelector('.intro-meta>a');appLink.href=isNative?'native-app.html':'app.html';appLink.textContent=isNative?'Mở bản dựng app hiện tại':'Mở bản trải nghiệm';
    const panel=appCompare?appComparison:isNative?nativeContainer:compare?comparison:container;for(const slot of Array.from(panel.querySelectorAll('.phone')).slice(0,2)){mount(slot,pending.get(slot));observer.unobserve(slot);}
  }
  document.addEventListener('click',event=>{const toggle=event.target.closest('[data-review-mode]');if(toggle){selectReviewMode(toggle.dataset.reviewMode);applySize();history.replaceState(null,'',toggle.dataset.reviewMode==='app-compare'?'#vs':toggle.dataset.reviewMode==='native'?'#native-home':toggle.dataset.reviewMode==='compare'?'#compare':'#top');}});
  const initialHash=location.hash.slice(1);selectReviewMode(!initialHash||initialHash==='vs'||initialHash.startsWith('vs-')?'app-compare':initialHash==='compare'?'compare':initialHash.startsWith('n-')||initialHash.startsWith('native-')?'native':'all');
  const size=document.getElementById('screen-size');
  document.addEventListener('click',event=>{
    const anchor=event.target.closest('a[href^="#"]');
    if(!anchor)return;
    const target=document.getElementById(anchor.getAttribute('href').slice(1));
    if(!target)return;
    const slots=target.matches('.screen-item')?target.querySelectorAll('.phone'):Array.from(target.querySelectorAll('.phone')).slice(0,4);
    for(const slot of slots){mount(slot,pending.get(slot));observer.unobserve(slot);}
  });
  function applySize(){document.documentElement.style.scrollPaddingTop=(document.querySelector('.top').offsetHeight+16)+'px';const available=document.documentElement.clientWidth-(innerWidth<=700?32:64);const scale=Math.min(Number(size.value),available/410);document.documentElement.style.setProperty('--screen-scale',String(scale));document.documentElement.style.setProperty('--single-screen-scale',String(scale));const compareScale=Math.min(Number(size.value),Math.max(.4,(available-(innerWidth>=1200?80:28))/(innerWidth>=1200?1640:820)));appComparison.style.setProperty('--screen-scale',String(compareScale));document.getElementById('size-value').textContent=Math.round((document.querySelector('[data-review-mode="app-compare"]').getAttribute('aria-pressed')==='true'?compareScale:scale)*100)+'%';}
  size.addEventListener('input',applySize);window.addEventListener('resize',applySize);applySize();
  const sections=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){for(const a of nav.children){if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}},{rootMargin:'-10% 0px -65% 0px'});
  for(const section of container.children)sections.observe(section);
  const compareSections=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)for(const a of appCompareNav.children){if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}},{rootMargin:'-15% 0px -70% 0px'});
  for(const section of appComparison.querySelectorAll(':scope > section'))compareSections.observe(section);
  const initialTarget=document.getElementById(initialHash);if(initialTarget&&!initialTarget.closest('[hidden]')){for(const slot of Array.from(initialTarget.querySelectorAll('.phone')).slice(0,4)){mount(slot,pending.get(slot));observer.unobserve(slot);}requestAnimationFrame(()=>initialTarget.scrollIntoView());}
})();
