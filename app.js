'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const safe = escapeHTML;
const STORE = 'screenfit-sleepyal-v2';
const navigation = [
  ['home','house','Hôm nay','Hôm nay'],
  ['schedule','calendar-days','Kế hoạch','Kế hoạch'],
  ['usage','chart-no-axes-column','Thống kê','Thống kê'],
  ['profile','circle-user-round','Cá nhân','Cá nhân']
];
const routeTitles={home:'Hôm nay',schedule:'Kế hoạch',usage:'Thống kê',profile:'Cá nhân',league:'Xếp hạng',pet:'Thú cưng',friends:'Bạn bè',commitments:'Cam kết ứng dụng',goals:'Mục tiêu sử dụng',focus:'Phiên tập trung',...flowTitles};
const routeParents={league:'profile',pet:'profile',friends:'profile',commitments:'home',goals:'usage',streak:'home',...flowParents};
const secondaryOrigins={};
function primaryRoute(key){const seen=new Set();while(routeParents[key]&&!seen.has(key)){seen.add(key);key=routeParents[key];}return key;}
function secondaryBack(){const destination=secondaryOrigins[route]||routeParents[route];return `<button class="section-back" data-action="navigate" data-route="${destination}">${icon('chevron-left')}<span>${routeTitles[destination]}</span></button>`;}
const catalog = [
  {id:'discord',name:'Discord',symbol:'d',used:0,minutes:8},
  {id:'messenger',name:'Messenger',symbol:'m',used:0,minutes:16},
  {id:'facebook',name:'Facebook',symbol:'f',used:0,minutes:11},
  {id:'meet',name:'Google Meet',symbol:'M',used:0,minutes:13},
  {id:'zalo',name:'Zalo',symbol:'Zalo',used:0,minutes:28}
];
const suggestions = [
  {name:'Buổi sáng cho mình',start:'06:00',end:'08:30',icon:'sun',tone:'blue',xp:25},
  {name:'Tập trung làm việc',start:'09:30',end:'17:00',icon:'book-open',tone:'mint',xp:25},
  {name:'Bữa tối trọn vẹn',start:'18:30',end:'19:30',icon:'leaf',tone:'',xp:10},
  {name:'Thư giãn trước giờ ngủ',start:'22:00',end:'23:00',icon:'moon',tone:'blue',xp:10}
];
function initialState(){return {name:'Vu',goal:120,xp:0,streak:0,focusMinutes:0,flames:0,commitments:catalog.slice(0,4).map(a=>({id:a.id,limit:5,sessionMinutes:10})),schedules:[],groups:[],companions:[],timer:null,selectedDuration:25,lastFocusDay:null,screenTimeAllowed:false,onboardingComplete:false,commitmentSigned:false,streakHistory:[],flowChoice:null,appScopes:{focus:{mode:'all',apps:[],allowed:[]},goal:{mode:'specific',apps:['discord','messenger','facebook','meet'],allowed:[]}},features:{social:false},eggs:[{id:'egg-first',rarity:0,r:10,progress:18}],activeEgg:'egg-first',owls:[],mainOwl:null,questClaimed:false,proActive:false,notificationPrefs:{streak:true,egg:true,limit:true}};}
let state=initialState();
let storageAvailable=true;
try{const saved=JSON.parse(localStorage.getItem(STORE));if(saved&&Array.isArray(saved.commitments)&&Array.isArray(saved.schedules)&&Array.isArray(saved.groups)&&Array.isArray(saved.companions)){state={...state,...saved};state.goal=Math.min(480,Math.max(30,Number(state.goal)||120));}}catch{storageAvailable=false;}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));}catch{if(storageAvailable){storageAvailable=false;toast('Trình duyệt không cho lưu. Bạn vẫn có thể thử trong phiên này.');}}}
let route='home';
let usageDay=6;
let chartDay=6;
let focusReturnRoute='home';
let pendingUndo=null;
let completedSession=null;
const scrollPositions={};
let currentForm=null;
let selectedDays=[0,1,2,3,4];
let toastTimeout;
const timeLabel = minutes => minutes<60?`${minutes} phút`:`${Math.floor(minutes/60)} giờ${minutes%60?` ${minutes%60} phút`:''}`;
const timeShort = minutes => minutes<60?`${minutes}m`:`${Math.floor(minutes/60)}h ${String(minutes%60).padStart(2,'0')}m`;
const id = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
function toast(message){pendingUndo=null;$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>$('#toast').classList.remove('visible'),3600);}
function button(label,action,extra='',klass=''){return `<button class="button ${klass}" data-action="${action}" ${extra}>${label}</button>`;}
function avatar(){return `<span class="avatar">${safe(state.name.charAt(0).toUpperCase())}</span>`;}
function appIcon(app){return `<span class="app-icon ${safe(app.id)}" aria-hidden="true">${safe(app.symbol)}</span>`;}
const views={home,schedule,usage,league,pet,friends,profile,focus,commitments:commitmentsScreen,goals:goalsScreen,...flowViews};
function render(){
  const key=location.hash.slice(1).split('?')[0]||'home';
  route=views[key]?key:'home';
  $('#page').innerHTML=(routeParents[route]?secondaryBack():'')+views[route]();
  const label=routeTitles[route];
  document.title=`${label} · ScreenFit`;
  document.querySelector('.device').dataset.screen=route;
  document.querySelector('.device').classList.toggle('focus-mode',route==='focus');
  $$('[data-nav]').forEach(el=>{const active=el.dataset.nav===primaryRoute(route);el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
  $('#profile-button').innerHTML=avatar();
  $('#header-streak-count').textContent=state.streak+' ngày';
  $('#header-xp-count').textContent=state.xp+' XP';
  updateFlowChrome();
}
function navigate(next){
  if(!views[next])return;
  if($('#dialog').open)closeDialog();
  scrollPositions[route]=$('#app-scroll').scrollTop;
  if(next==='focus'&&route!=='focus')focusReturnRoute=route;
  if(routeParents[next]&&route!==next&&route!=='focus')secondaryOrigins[next]=routeParents[route]?routeParents[next]:route;
  if(location.hash!==`#${next}`)history.pushState(null,'',`#${next}`);
  render();
  $('#app-scroll').scrollTo({top:scrollPositions[next]||0,behavior:'instant'});
  $('#page').focus({preventScroll:true});
}
function openDialog(title,subtitle,body,onSubmit){const dialog=$('#dialog');currentForm=onSubmit;$('#dialog-content').innerHTML=`<div class="dialog-header"><div><h2 id="dialog-title">${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div><button type="button" class="icon-button" data-action="close-dialog" aria-label="Đóng">${icon('x')}</button></div>${body}`;dialog.showModal();}
const errorMarkup='<p class="form-error" id="form-error" role="alert"></p>';
function formError(text){const error=$('#form-error');if(!error)return;error.textContent=text;error.tabIndex=-1;error.focus();error.scrollIntoView({block:'nearest'});}
function closeDialog(){$('#dialog').close();currentForm=null;}
function baselineScheduleForm(preset=null){
 selectedDays=preset?.days?[...preset.days]:[0,1,2,3,4];
 openDialog(preset?.id?'Chỉnh sửa lịch tập trung':'Tạo lịch tập trung','Chọn thời gian và ngày bạn muốn dành riêng cho mình.',`<div class="form-field"><label for="routine-name">Tên lịch</label><input id="routine-name" name="name" required maxlength="50" placeholder="Ví dụ: Đọc sách buổi sáng" value="${safe(preset?.name||'')}"></div><div class="field-pair"><div class="form-field"><label for="start-time">Bắt đầu</label><input id="start-time" type="time" name="start" required value="${preset?.start||'09:00'}"></div><div class="form-field"><label for="end-time">Kết thúc</label><input id="end-time" type="time" name="end" required value="${preset?.end||'10:00'}"></div></div><p id="schedule-time-hint" class="form-hint" aria-live="polite"></p><span class="field-label">Lặp lại vào</span><div class="day-presets"><button type="button" data-action="day-preset" data-preset="weekday">Thứ 2–6</button><button type="button" data-action="day-preset" data-preset="all">Hàng ngày</button><button type="button" data-action="day-preset" data-preset="weekend">Cuối tuần</button></div><div class="day-options" role="group" aria-label="Ngày lặp lại">${['T2','T3','T4','T5','T6','T7','CN'].map((d,i)=>`<button type="button" data-action="form-day" data-day="${i}" aria-label="${['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'][i]}" aria-pressed="${selectedDays.includes(i)}">${d}</button>`).join('')}</div>${errorMarkup}<button class="button full" type="submit">Lưu lịch</button><p class="dialog-note">Lịch được lưu trên trình duyệt. Chặn ứng dụng theo lịch cần bản ScreenFit trên iPhone.</p>`,data=>{const name=String(data.get('name')).trim(),start=data.get('start'),end=data.get('end');if(!name)return formError('Nhập tên cho lịch tập trung.');if(!selectedDays.length)return formError('Chọn ít nhất một ngày lặp lại.');if(start===end)return formError('Giờ bắt đầu và kết thúc cần khác nhau.');const record={...preset,id:preset?.id||id(),name,start,end,days:[...selectedDays].sort(),enabled:preset?.enabled??true,icon:preset?.icon||'calendar-days',tone:preset?.tone||'blue'};const conflict=conflictingSchedule(record,state.schedules);if(record.enabled&&conflict)return formError(`Khoảng giờ này trùng với “${conflict.name}” (${conflict.start}–${conflict.end}). Chọn giờ hoặc ngày khác.`);if(preset?.id)state.schedules=state.schedules.map(r=>r.id===preset.id?record:r);else state.schedules.push(record);save();closeDialog();render();toast('Đã lưu lịch tập trung.');});
 updateScheduleHint();refreshDayPresets();
}
function legacyCommitmentsForm(focusedApp=null){
 openDialog('Cam kết dùng ứng dụng','Chọn ứng dụng trước, rồi đặt số lượt mở phù hợp với bạn.',`<p class="selection-count" id="commitment-selection"></p><div class="commitment-options">${catalog.map(app=>{const commitment=state.commitments.find(c=>c.id===app.id);return `<div class="commitment-option ${commitment?'is-selected':''}"><label class="check-row" for="choose-${app.id}">${appIcon(app)}<span>${app.name}</span><input id="choose-${app.id}" type="checkbox" name="app" value="${app.id}" ${commitment?'checked':''} aria-label="Chọn ${app.name}"></label><div class="limit-control" id="limit-panel-${app.id}" ${commitment?'':'hidden'}><label for="limit-${app.id}">Lượt mở mỗi ngày</label><div class="number-stepper"><button type="button" data-action="step-limit" data-app="${app.id}" data-delta="-1" aria-label="Giảm giới hạn ${app.name}">−</button><input id="limit-${app.id}" type="number" min="1" max="100" inputmode="numeric" name="limit-${app.id}" aria-label="Giới hạn ${app.name}" value="${commitment?.limit||10}" ${commitment?'required':'disabled'}><button type="button" data-action="step-limit" data-app="${app.id}" data-delta="1" aria-label="Tăng giới hạn ${app.name}">+</button></div></div></div>`;}).join('')}</div>${errorMarkup}<button class="button full" type="submit">Lưu cam kết</button>`,data=>{const commitments=data.getAll('app').map(app=>({id:app,limit:Number(data.get(`limit-${app}`))}));if(commitments.some(c=>!Number.isInteger(c.limit)||c.limit<1||c.limit>100))return formError('Giới hạn cần là số nguyên từ 1 đến 100 lượt.');state.commitments=commitments;save();closeDialog();render();toast(`Đã lưu cam kết cho ${commitments.length} ứng dụng.`);});
 updateCommitmentCount();
 if(focusedApp&&$(`#limit-${focusedApp}`)&&!$(`#limit-${focusedApp}`).disabled)$(`#limit-${focusedApp}`).focus();
}
function baselineGoalForm(){openDialog('Thêm thời gian cho cuộc sống.','Một mục tiêu vừa sức sẽ dễ giữ lâu dài hơn.',`<div class="readout" id="goal-readout">${timeLabel(state.goal)}</div><div class="form-field"><label for="goal-range">Mục tiêu dùng điện thoại mỗi ngày</label><input id="goal-range" name="goal" type="range" min="30" max="480" step="15" value="${state.goal}"><div class="spread caption"><span>30 phút</span><span>8 giờ</span></div></div><p class="dialog-note">Giữ mục tiêu thực tế với công việc và nhịp sống của bạn.</p><button class="button full" type="submit">Lưu mục tiêu</button>`,data=>{state.goal=Number(data.get('goal'));save();closeDialog();render();toast('Một mục tiêu mới, theo nhịp của bạn.');});}
function companionForm(){openDialog('Một người cùng cố gắng.','Thêm tên người bạn muốn cùng xây dựng thói quen.',`<div class="form-field"><label for="companion-name">Tên người đồng hành</label><input name="name" id="companion-name" required maxlength="40" placeholder="Tên người bạn của bạn"></div><p class="dialog-note">Danh sách chỉ được lưu tại đây. Chưa có lời mời hay thông báo được gửi đi.</p>${errorMarkup}<button class="button full" type="submit">Lưu người đồng hành</button>`,data=>{const name=String(data.get('name')).trim();if(!name)return formError('Điền tên người đồng hành nhé.');if(state.companions.some(n=>n.toLocaleLowerCase()===name.toLocaleLowerCase()))return formError('Người này đã có trong danh sách.');state.companions.push(name);save();closeDialog();render();toast('Đã lưu người đồng hành.');});}
function groupForm(name=''){openDialog('Một nhóm nhỏ, một thay đổi tốt.','Đặt tên cho không gian của những người cùng cố gắng.',`<div class="form-field"><label for="group-name">Tên nhóm</label><input id="group-name" name="name" maxlength="40" required value="${safe(name)}" placeholder="Ví dụ: Hội bạn bớt lướt"></div><p class="dialog-note">Nhóm được lưu riêng trên trình duyệt này, chưa mời hoặc đồng bộ thành viên.</p>${errorMarkup}<button class="button full" type="submit">Tạo nhóm</button>`,data=>{const groupName=String(data.get('name')).trim();if(!groupName)return formError('Đặt tên nhóm của bạn nhé.');if(state.groups.some(g=>g.name.toLocaleLowerCase()===groupName.toLocaleLowerCase()))return formError('Bạn đã có một nhóm tên này.');const code=Math.random().toString(36).slice(2,8).toUpperCase();state.groups.push({id:id(),name:groupName,code});save();closeDialog();render();toast('Nhóm mới đã sẵn sàng.');});}
function remainingSeconds(){if(state.timer?.breakUntil)return state.timer.remaining;if(!state.timer)return state.selectedDuration*60;if(state.timer.paused)return state.timer.remaining;return Math.max(0,Math.ceil((state.timer.endsAt-Date.now())/1000));}
function timerText(){const seconds=state.timer?.breakUntil?Math.max(0,Math.ceil((state.timer.breakUntil-Date.now())/1000)):remainingSeconds();return `${Math.floor(seconds/60).toString().padStart(2,'0')}:${(seconds%60).toString().padStart(2,'0')}`;}
function completeTimer(){if(!state.timer)return;const minutes=state.timer.duration;completedSession={minutes,xp:Math.max(1,Math.round(minutes)),egg:minutes>=120};state.focusMinutes+=minutes;state.xp+=completedSession.xp;state.timer=null;save();render();toast(`Bạn vừa dành ${minutes} phút cho mình. +${completedSession.xp} XP!`);}
setInterval(()=>{updateScheduledBlockClock();if(state.timer?.breakUntil&&Date.now()>=state.timer.breakUntil){resumeFocusBreak();render();}if($('#active-timer'))$('#active-timer').textContent=timerText();if(state.timer&&!state.timer.paused&&remainingSeconds()===0){completeTimer();return;}if($('#timer-value'))$('#timer-value').textContent=timerText();if($('#quick-timer'))$('#quick-timer').textContent=timerText();},1000);
document.addEventListener('click',event=>{const target=event.target.closest('[data-action]');if(!target)return;const action=target.dataset.action;switch(action){
  case 'navigate':navigate(target.dataset.route);break;
  case 'chart-day':chartDay=Number(target.dataset.day);render();$('#page [data-action="chart-day"][data-day="'+chartDay+'"]').focus({preventScroll:true});break;
  case 'chart-detail':usageDay=chartDay;navigate('usage');break;
  case 'show-commitments':navigate('commitments');break;
  case 'day-preset':pickDayPreset(target.dataset.preset);break;
  case 'step-limit':{const field=$('#limit-'+target.dataset.app);field.value=String(Math.min(100,Math.max(1,(Number(field.value)||1)+Number(target.dataset.delta))));break;}
  case 'edit-companion':companionEditor(Number(target.dataset.index));break;
  case 'edit-group':closeDialog();groupEditor(target.dataset.id);break;
  case 'remove-companion':{const index=Number(target.dataset.index),name=state.companions[index];if(name===undefined)break;state.companions.splice(index,1);save();closeDialog();render();undoable('Đã xóa người đồng hành.',()=>{state.companions.splice(Math.min(index,state.companions.length),0,name);save();render();});break;}
  case 'remove-group':{const index=state.groups.findIndex(g=>g.id===target.dataset.id);if(index<0)break;const [group]=state.groups.splice(index,1);save();closeDialog();render();undoable('Đã xóa nhóm.',()=>{state.groups.splice(Math.min(index,state.groups.length),0,group);save();render();});break;}
  case 'undo':{const restore=pendingUndo;pendingUndo=null;if(restore){restore();toast('Đã hoàn tác.');}break;}
  case 'back-from-focus':navigate(focusReturnRoute);break;
  case 'completion-home':completedSession=null;navigate('home');break;
  case 'completion-again':completedSession=null;render();break;
  case 'usage-day':usageDay=Number(target.dataset.day);render();break;
  case 'usage-route':navigate('usage');break;
  case 'show-goals':navigate('goals');break;
  case 'league-route':navigate('league');break;
  case 'quick-focus':navigate('focus');break;
  case 'egg-info':openEggInfo();break;
  case 'reset-demo':openDialog('Bắt đầu lại trải nghiệm?','Lịch, nhóm và tiến độ thử nghiệm trên trình duyệt này sẽ được đặt lại.','<button class="button full" type="submit">Đặt lại dữ liệu</button><button type="button" class="button secondary full" data-action="close-dialog">Giữ lại</button>',()=>{state=initialState();save();closeDialog();navigate('home');toast('Đã bắt đầu một hành trình mới.');});break;
  case 'new-schedule':scheduleForm();break;
  case 'suggestion':scheduleForm(suggestions[Number(target.dataset.index)]);break;
  case 'edit-schedule':scheduleForm(state.schedules.find(r=>r.id===target.dataset.id));break;
  case 'toggle-schedule':{const record=state.schedules.find(r=>r.id===target.dataset.id);if(!record)break;if(!record.enabled){const conflict=conflictingSchedule(record,state.schedules);if(conflict){toast(`Chưa thể bật: trùng giờ với “${conflict.name}”.`);break;}}record.enabled=!record.enabled;save();render();toast(record.enabled?'Đã bật lịch tập trung.':'Đã tắt lịch. Bạn có thể bật lại bất cứ lúc nào.');break;}
  case 'delete-schedule':{const index=state.schedules.findIndex(r=>r.id===target.dataset.id);if(index<0)break;const [record]=state.schedules.splice(index,1);save();render();undoable('Đã xóa lịch.',()=>{state.schedules.splice(Math.min(index,state.schedules.length),0,record);save();render();});break;}
  case 'form-day':{const day=Number(target.dataset.day);selectedDays=selectedDays.includes(day)?selectedDays.filter(d=>d!==day):[...selectedDays,day];target.setAttribute('aria-pressed',selectedDays.includes(day));refreshDayPresets();break;}
  case 'commitments':commitmentsForm(target.dataset.app||null);break;
  case 'goal':goalForm();break;
  case 'focus':navigate('focus');break;
  case 'duration':completedSession=null;state.selectedDuration=Number(target.dataset.minutes);save();render();break;
  case 'start-timer':if(flowUI.beast&&!state.proActive){navigate('pro');break;}completedSession=null;state.timer={duration:state.selectedDuration,endsAt:Date.now()+state.selectedDuration*60000,paused:false,beast:flowUI.beast,scope:structuredClone(getScope('focus'))};save();render();toast('Một việc thôi. Hẹn gặp bạn sau phiên tập trung.');break;
  case 'pause-timer':if(state.timer?.breakUntil){resumeFocusBreak();render();break;}if(state.timer?.beast){toast('Beast Mode chỉ kết thúc khi hết giờ.');break;}if(state.timer){if(state.timer.paused){state.timer.endsAt=Date.now()+state.timer.remaining*1000;state.timer.paused=false;}else{state.timer.remaining=remainingSeconds();state.timer.paused=true;}save();render();}break;
  case 'stop-timer':if(state.timer?.beast){toast('Beast Mode không dừng giữa chừng.');break;}openDialog('Kết thúc khoảng tập trung?','Bạn có thể quay lại và bắt đầu một phiên mới bất cứ lúc nào.',`<p class="dialog-note">Phiên chưa hoàn thành không được tính XP hoặc phần thưởng Present. Trứng vẫn ấp theo thời gian và chuỗi ngày.</p><button class="button full" type="submit">Kết thúc phiên</button><button type="button" class="button secondary full" data-action="close-dialog">Tiếp tục tập trung</button>`,()=>{state.timer=null;save();closeDialog();render();toast('Một khoảng nghỉ cũng tốt. Quay lại khi bạn sẵn sàng.');});break;
  case 'companion':companionForm();break;
  case 'group':groupForm(target.dataset.name||'');break;
  case 'group-detail':{const g=state.groups.find(g=>g.id===target.dataset.id);if(!g)break;openDialog(safe(g.name),'Không gian tập trung của bạn.',`<div class="leader-row">${avatar()}<strong>${safe(state.name)}</strong><span class="score">${state.xp} XP</span></div><p class="dialog-note">Nhóm riêng trên thiết bị này. Tính năng mời và đồng bộ thành viên chưa được kết nối trong bản trải nghiệm.</p><button type="button" class="button full" data-action="edit-group" data-id="${safe(g.id)}">Chỉnh sửa nhóm</button><button type="button" class="button secondary full" data-action="close-dialog">Đóng</button>`,null);break;}
  case 'name':openDialog('Mình gọi bạn là gì?','Một lời chào, riêng dành cho bạn.',`<div class="form-field"><label for="your-name">Tên của bạn</label><input id="your-name" name="name" required maxlength="30" value="${safe(state.name)}"></div>${errorMarkup}<button class="button full" type="submit">Lưu tên</button>`,data=>{const name=String(data.get('name')).trim();if(!name)return formError('Cho mình biết tên của bạn nhé.');state.name=name;save();closeDialog();render();toast(`Chào ${name}!`);});break;
  case 'close-dialog':closeDialog();break;
  default:handleFlowAction(action,target);break;
}});
$('#dialog-form').addEventListener('submit',event=>{event.preventDefault();if(currentForm)currentForm(new FormData(event.target));});
$('#dialog').addEventListener('click',event=>{if(event.target===$('#dialog')){const box=$('#dialog').getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeDialog();}});
$('#dialog').addEventListener('close',()=>{if(!$('#dialog').open)currentForm=null;});
document.addEventListener('input',event=>{if(event.target.id==='goal-range')$('#goal-readout').textContent=timeLabel(Number(event.target.value));if(['start-time','end-time'].includes(event.target.id))updateScheduleHint();});
document.addEventListener('change',event=>{if(event.target.name==='app')refreshCommitmentField(event.target.value);});
function syncLocation(){const next=location.hash.slice(1)||'home';if(next!==route){render();$('#app-scroll').scrollTop=scrollPositions[route]||0;}}
window.addEventListener('hashchange',syncLocation);
window.addEventListener('popstate',syncLocation);
window.addEventListener('storage',event=>{if(event.key===STORE&&event.newValue){try{const next=JSON.parse(event.newValue);if(next&&Array.isArray(next.schedules)){state={...initialState(),...next};render();}}catch{}}});

$('#mobile-navigation').innerHTML=navigation.map(n=>`<button data-action="navigate" data-route="${n[0]}" data-nav="${n[0]}" aria-label="${n[2]}"><span class="nav-icon">${icon(n[1])}</span><span class="nav-label">${n[3]}</span></button>`).join('');
function fitPreview(){document.documentElement.style.setProperty('--preview-scale',String(innerWidth>520?Math.min(1,(innerHeight-56)/884):1));}
window.addEventListener('resize',fitPreview);
fitPreview();
if(state.timer&&!state.timer.paused&&remainingSeconds()===0)completeTimer();
render();
