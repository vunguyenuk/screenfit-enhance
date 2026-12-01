(() => {
  'use strict';
  const groups = [
    {id:'main',name:'Màn hình chính',description:'Bốn mục trên thanh điều hướng dưới cùng.',screens:[
      ['home','Hôm nay','home','Tổng quan hôm nay, biểu đồ tuần, cam kết và lối vào phiên tập trung.'],
      ['schedule','Kế hoạch · chưa có lịch','schedule','Trạng thái ban đầu với các lịch gợi ý và nút tạo lịch mới.'],
      ['usage','Thống kê','usage','Chọn ngày, xem thời gian sử dụng và so sánh với mục tiêu.'],
      ['profile','Cá nhân','profile','Thú cưng, thành tích, bạn bè và thông tin cá nhân.']
    ]},
    {id:'planning',name:'Kế hoạch & giới hạn',description:'Cam kết ứng dụng, lịch tập trung và mục tiêu sử dụng.',screens:[
      ['commitments','Cam kết ứng dụng','commitments','Danh sách ứng dụng, số lượt đã mở và giới hạn mỗi ngày.'],
      ['commitments-form','Chỉnh cam kết ứng dụng','commitments','Chọn ứng dụng và thay đổi số lượt mở cho từng ứng dụng.','commitments'],
      ['schedule-populated','Kế hoạch · đã có lịch','schedule','Ví dụ có lịch đang bật và lịch đang tắt. Có thể chỉnh sửa, bật/tắt hoặc xóa.','seed-schedules'],
      ['schedule-new','Tạo lịch tập trung','schedule','Nhập tên, giờ bắt đầu/kết thúc và ngày lặp lại. Có kiểm tra trùng lịch.','new-schedule'],
      ['schedule-edit','Chỉnh sửa lịch tập trung','schedule','Biểu mẫu được điền sẵn từ lịch hiện có.','edit-schedule'],
      ['schedule-overnight','Lịch qua đêm','schedule','Phiên 22:00–06:00 ghi rõ thời lượng và kết thúc vào ngày hôm sau.','overnight'],
      ['goals','Mục tiêu sử dụng','goals','Mục tiêu dùng điện thoại mỗi ngày và thời gian đã dùng.'],
      ['goal-form','Điều chỉnh mục tiêu','goals','Thanh điều chỉnh từ 30 phút đến 8 giờ, theo bước 15 phút.','goal']
    ]},
    {id:'focus',name:'Phiên tập trung',description:'Từ chọn thời lượng đến kết quả khi hoàn tất một phiên.',screens:[
      ['focus-ready','Sẵn sàng tập trung','focus','Chọn phiên 5, 25 hoặc 50 phút rồi bắt đầu.'],
      ['focus-running','Đang tập trung','focus','Đồng hồ đếm ngược đang chạy; có thể tạm dừng hoặc kết thúc.','running'],
      ['focus-paused','Tạm dừng phiên','focus','Đồng hồ giữ nguyên thời gian còn lại; bấm Tiếp tục để chạy tiếp.','paused'],
      ['focus-complete','Hoàn tất phiên','focus','Ví dụ hoàn thành 25 phút, nhận 25 XP và duy trì chuỗi ngày.','completion'],
      ['focus-stop','Xác nhận kết thúc sớm','focus','Hỏi lại trước khi kết thúc phiên chưa hoàn thành.','stop-timer']
    ]},
    {id:'personal',name:'Cá nhân & kết nối',description:'Tiến độ cá nhân, thú cưng, người đồng hành, nhóm và các hộp thoại liên quan.',screens:[
      ['league','Thành tích','league','Giải Đồng, XP tích lũy, chuỗi ngày và dấu mốc cá nhân.'],
      ['pet','Thú cưng · đang ấp','pet','Tiến độ ấp trứng và cách tích lũy lửa.'],
      ['pet-hatched','Thú cưng · trứng đã nở','pet','Trạng thái khi tích lũy đủ 60 lửa.','hatched'],
      ['egg-info','Thông tin trứng','pet','Hộp thoại giải thích điều kiện nở trứng.','egg-info'],
      ['friends','Bạn bè & nhóm · trống','friends','Trạng thái chưa có người đồng hành và chưa có nhóm.'],
      ['friends-populated','Bạn bè & nhóm · có dữ liệu','friends','Ví dụ có người đồng hành và nhóm, lưu riêng trong khung này.','seed-friends'],
      ['companion-add','Thêm người đồng hành','friends','Nhập tên người đồng hành; bản trải nghiệm chưa gửi lời mời.','companion'],
      ['companion-edit','Chỉnh người đồng hành','friends','Đổi tên hoặc xóa khỏi danh sách.','edit-companion'],
      ['group-new','Tạo nhóm','friends','Đặt tên cho một nhóm mới.','group'],
      ['group-detail','Chi tiết nhóm','friends','Xem thành viên và XP trong nhóm minh họa.','group-detail'],
      ['group-edit','Chỉnh sửa nhóm','friends','Đổi tên hoặc xóa nhóm.','edit-group'],
      ['name','Chỉnh tên cá nhân','profile','Đổi tên hiển thị trong lời chào và thành tích.','name'],
      ['notifications','Thông báo','home','Lời nhắc cùng số lịch đang bật, XP và chuỗi ngày hiện tại.','notifications'],
      ['reset','Xác nhận đặt lại dữ liệu','profile','Xác nhận bắt đầu lại dữ liệu trải nghiệm trong khung điện thoại.','reset-demo']
    ]}
  ];
  const source=JSON.parse(document.getElementById('screenfit-source').textContent);
  const total=groups.reduce((sum,group)=>sum+group.screens.length,0);
  document.getElementById('total-count').textContent=total+' giao diện';
  document.getElementById('inventory-count').textContent='10 màn hình · '+total+' giao diện và trạng thái';
  const nav=document.getElementById('group-nav');
  const container=document.getElementById('screen-groups');
  let number=0;
  const pending=new WeakMap();
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){mount(entry.target,pending.get(entry.target));observer.unobserve(entry.target);}}),{rootMargin:'1000px 0px'});
  const seedSchedules=[{id:'morning',name:'Đọc sách buổi sáng',start:'06:00',end:'07:00',days:[0,1,2,3,4],enabled:true,icon:'sun',tone:'blue'},{id:'evening',name:'Bữa tối trọn vẹn',start:'18:30',end:'19:30',days:[0,1,2,3,4,5,6],enabled:false,icon:'leaf',tone:'mint'}];
  function mount(slot,screen){
    if(!screen)return;
    const [,label,route,,mode]=screen;
    const config={route,mode,schedules:seedSchedules};
    const setup=`\nconst galleryPreview=${JSON.stringify(config)};\nlet previewRoute=galleryPreview.route;\n`;
    const init=`
      state=initialState();
      if(['seed-schedules','edit-schedule','notifications'].includes(galleryPreview.mode))state.schedules=galleryPreview.schedules.map(r=>({...r,days:[...r.days]}));
      if(galleryPreview.mode==='overnight')state.schedules=[{...galleryPreview.schedules[0],name:'Nghỉ ngơi trọn đêm',start:'22:00',end:'06:00',days:[0,1,2,3,4,5,6]}];
      if(['seed-friends','edit-companion','group-detail','edit-group'].includes(galleryPreview.mode)){state.companions=['Minh Anh','Hoàng'];state.groups=[{id:'demo-group',name:'Hội bạn bớt lướt',code:'FOCUS25'}];}
      if(galleryPreview.mode==='hatched'){state.flames=60;state.focusMinutes=3600;state.xp=3600;state.streak=12;}
      if(['running','paused','stop-timer'].includes(galleryPreview.mode))state.timer={duration:25,endsAt:Date.now()+18*60000+42000,remaining:1122,paused:galleryPreview.mode==='paused'};
      if(galleryPreview.mode==='completion'){completedSession={minutes:25,xp:25};state.focusMinutes=25;state.xp=25;state.streak=1;}
    `;
    const action=`
      const mode=galleryPreview.mode;
      const clickAction=(action)=>document.querySelector('[data-action="'+action+'"]').click();
      if(mode==='edit-schedule')scheduleForm(state.schedules[0]);
      else if(mode==='edit-companion')companionEditor(0);
      else if(mode==='edit-group')groupEditor('demo-group');
      else if(['commitments','new-schedule','goal','stop-timer','egg-info','companion','group','group-detail','name','notifications','reset-demo'].includes(mode))clickAction(mode);
    `;
    let doc=source.replace("'use strict';","'use strict';"+setup);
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
    iframe.setAttribute('sandbox','allow-scripts');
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
      const code=document.createElement('code');code.textContent=mode?'app.js / screens.js · '+route+' · '+mode:'screens.js · '+route;
      const text=document.createElement('p');text.textContent=help;meta.append(permalink,code,text);
      const space=document.createElement('div');space.className='phone-space';const phone=document.createElement('div');phone.className='phone';const loading=document.createElement('div');loading.className='phone-loading';loading.textContent=label;phone.append(loading);space.append(phone);item.append(meta,space);grid.append(item);
      pending.set(phone,screen);observer.observe(phone);
    }
  }
  const size=document.getElementById('screen-size');
  function applySize(){const available=document.documentElement.clientWidth-(innerWidth<=700?32:64);const scale=Math.min(Number(size.value),available/410);document.documentElement.style.setProperty('--screen-scale',String(scale));document.getElementById('size-value').textContent=Math.round(scale*100)+'%';}
  size.addEventListener('input',applySize);window.addEventListener('resize',applySize);applySize();
  const sections=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){for(const a of nav.children){if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}},{rootMargin:'-10% 0px -65% 0px'});
  for(const section of container.children)sections.observe(section);
})();
