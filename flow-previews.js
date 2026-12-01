/* Isolated sample data for the handoff gallery; never applied to the live app. */
function baselineConfigureFlowPreview(config){
 const mode=config.mode||'';
 state.screenTimeAllowed=true;state.commitmentSigned=true;state.streak=7;state.flames=18;state.focusMinutes=120;state.xp=180;
 state.commitments=state.commitments.map(c=>({...c,limit:5,sessionMinutes:10,days:[0,1,2,3,4,5,6]}));
 state.streakHistory=Array.from({length:30},(_,i)=>({day:i+1,status:i===29?'today':i>=22?'kept':i===20?'missed':'empty'}));
 if(mode.startsWith('onboard-'))flowUI.step=mode.slice(8);
 if(mode==='tracking-system'){flowUI.step='tracking';}
 if(mode==='reminder-system'){flowUI.step='reminder';}
 if(mode==='pro-monthly')flowUI.plan='monthly';
 if(['home-empty','streak-empty','friends-empty','schedule-empty'].includes(mode)){state.streak=0;state.focusMinutes=0;state.xp=0;state.streakHistory=[];}
 if(mode==='home-empty'){state.commitments=[];state.commitmentSigned=false;}
 if(['permission-denied','home-denied'].includes(mode)){state.screenTimeAllowed=false;flowUI.permissionState='denied';}
 if(['seed-schedules','edit-schedule','schedule-conflict'].includes(mode))state.schedules=config.schedules.map(r=>({...r,days:[...r.days]}));
 if(mode==='overnight')state.schedules=[{...config.schedules[0],name:'Nghỉ ngơi trọn đêm',start:'22:00',end:'06:00',days:[0,1,2,3,4,5,6]}];
 if(mode==='streak-broken'){state.streak=0;flowUI.streakState='broken';state.streakHistory=state.streakHistory.map(d=>({...d,status:d.day===29?'missed':d.day===30?'today':d.status}));}
 if(mode.startsWith('block-'))flowUI.blockReason=mode.slice(6);
 if(mode==='open-session')state.flowChoice='Trả lời một tin nhắn';
 if(['running','paused','stop-timer','beast-running'].includes(mode))state.timer={duration:25,endsAt:Date.now()+1122000,remaining:1122,paused:mode==='paused',beast:mode==='beast-running'};
 if(['beast-ready','beast-paywall'].includes(mode))flowUI.beast=true;
 if(mode==='completion'||mode==='completion-egg'){completedSession={minutes:mode==='completion-egg'?120:25,xp:mode==='completion-egg'?120:25,egg:mode==='completion-egg'};state.focusMinutes=completedSession.minutes;state.xp=completedSession.xp;}
 if(mode==='pet-normal')state.streak=0;
 if(mode==='pet-speed')state.streak=7;
 if(mode==='hatched'){state.flames=60;state.xp=200;}
 if(mode==='daily-gift-stored')flowUI.giftStored=true;
 if(mode==='collection-empty'){flowUI.collection='owls';flowUI.collectionEmpty=true;}
 if(mode==='collection-owls')flowUI.collection='owls';
 if(mode==='collection-traits')flowUI.collection='traits';
 if(mode==='league-silver')flowUI.league='silver';
 if(mode==='league-empty')flowUI.league='empty';
 if(mode==='league-error')flowUI.connectionError=true;
 if(['seed-friends','edit-companion','group-current','group-previous','group-invite','group-leave','group-detail','edit-group'].includes(mode)){state.companions=['Minh Anh','Hoàng'];state.groups=[{id:'demo-group',name:'Study Buddies',code:'FOCUS25'}];flowUI.groupId='demo-group';}
 if(mode==='group-previous')flowUI.board='previous';
 if(mode==='join-invalid')flowUI.joinState='invalid';
 if(mode==='join-found')flowUI.joinState='found';
 if(mode==='usage-denied')flowUI.usageNoPermission=true;
}
function baselineActivateFlowPreview(config){
 const mode=config.mode||'';
 const trigger=(action,dataset={})=>handleFlowAction(action,{dataset});
 if(mode==='edit-schedule')scheduleForm(state.schedules[0]);
 else if(mode==='schedule-conflict'){scheduleForm({...state.schedules[0],id:null,name:'Lịch mới',start:'06:30',end:'07:30'});formError('Khoảng giờ này trùng với “Đọc sách buổi sáng” (06:00–07:00). Chọn giờ hoặc ngày khác.');}
 else if(mode==='edit-companion')companionEditor(0);
 else if(mode==='edit-group')groupEditor('demo-group');
 else if(mode==='name')openDialog('Mình gọi bạn là gì?','Tên của bạn xuất hiện trên Home và cam kết.',`<div class="form-field"><label for="your-name">Tên của bạn</label><input id="your-name" name="name" required maxlength="30" value="${safe(state.name)}"></div>${errorMarkup}<button class="button full" type="submit">Lưu tên</button>`,data=>{const name=String(data.get('name')).trim();if(!name)return formError('Nhập tên của bạn.');state.name=name;save();closeDialog();render();});
 else if(['commitments','commitments-edit','commitments-invalid'].includes(mode)){commitmentsForm(mode==='commitments-edit'?'facebook':null);if(mode==='commitments-invalid')formError('Chọn ít nhất một ngày; nhập 1–100 lần và 1–120 phút.');}
 else if(mode==='signature')trigger('sign-pledge');
 else if(mode==='tracking-system')trigger('tracking-preview');
 else if(mode==='reminder-system')trigger('reminder-preview');
 else if(mode==='streak-day')trigger('streak-day',{day:28,status:'kept'});
 else if(mode==='egg-switch')trigger('egg-select',{rarity:1});
 else if(mode==='group-leave')trigger('leave-group');
 else if(mode==='signout')trigger('signout-preview');
 else if(mode==='delete-account')trigger('delete-account-preview');
 else if(['new-schedule','goal','stop-timer','egg-info','companion','group','group-detail','name','reset-demo'].includes(mode))document.querySelector('[data-action="'+mode+'"]').click();
}

function configureFlowPreview(config){
 baselineConfigureFlowPreview(config);
 const mode=config.mode||'';
 state.features={social:['friends','groupBoard','joinGroup','inviteGroup','partner'].includes(config.route)&&mode!=='social-disabled'};
 state.eggs=[{id:'egg-first',rarity:0,r:10,progress:state.flames},{id:'egg-rare',rarity:2,r:20,progress:36}];state.activeEgg='egg-first';
 if(['collection-owls','owl-detail','trait-detail','main-owl','widget-main'].includes(mode)){state.owls=[{id:'owl-cloud',name:'Mây Nhỏ',rarity:0,r:10},{id:'owl-dawn',name:'Bình Minh',rarity:2,r:20}];state.mainOwl='owl-cloud';flowUI.owlId=mode==='main-owl'?'owl-dawn':'owl-cloud';flowUI.collection='owls';}
 if(mode==='onboard-quiz-2') {flowUI.step='quiz';flowUI.quizStep=1;}
 if(mode==='onboard-quiz-3') {flowUI.step='quiz';flowUI.quizStep=2;}
 if(['home-running','home-break','break-running','break-ending'].includes(mode))state.timer={duration:25,endsAt:Date.now()+1122000,remaining:1122,paused:false,beast:false,scope:getScope('focus')};
 if(['home-break','break-running','break-ending'].includes(mode)){state.timer.paused=true;state.timer.breakUntil=Date.now()+(mode==='break-ending'?60000:600000);}
 if(['beast-ready','beast-running'].includes(mode))state.proActive=true;
 if(mode==='quest-pending'){state.focusMinutes=5;state.questClaimed=false;}
 if(mode==='quest-claimed')state.questClaimed=true;
 if(mode==='permission-revoked'){state.screenTimeAllowed=false;flowUI.permissionState='revoked';}
 if(mode==='picker-categories')state.appScopes.focus={mode:'specific',apps:[],categories:['social'],allowed:['messenger']};
 if(mode==='goal-categories'){flowUI.scopeContext='goal';flowUI.pickerReturn='goals';state.appScopes.goal={mode:'specific',apps:[],categories:['social'],allowed:[]};}
 if(mode.startsWith('home-schedule-')){const now=new Date(),start=new Date(now.getTime()-15*60000),end=new Date(now.getTime()+45*60000);const clock=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');state.schedules=[{id:'active-reading',name:'Đọc sách cho mình',emoji:'📚',start:clock(start),end:clock(end),days:[(start.getDay()+6)%7],enabled:true,scope:{mode:'specific',apps:[],categories:['social'],allowed:['meet']}}];if(mode==='home-schedule-break'){const block=currentScheduledBlock();state.scheduleBreaks={[block.key]:now.getTime()+600000};}}
 if(mode==='picker-specific')state.appScopes.focus={mode:'specific',apps:['discord','facebook'],allowed:[]};
 if(mode==='picker-all-allow')state.appScopes.focus={mode:'all',apps:[],allowed:['meet','zalo']};
 if(mode==='goal-apps'){flowUI.scopeContext='goal';flowUI.pickerReturn='goals';}
 if(mode==='scope-empty'){state.appScopes.focus={mode:'specific',apps:[],allowed:[]};}
 if(mode==='shield-confirm')state.flowChoice='Trả lời một tin nhắn';
 if(mode==='egg-full')state.eggs=Array.from({length:20},(_,i)=>({id:i?'egg-'+i:'egg-first',rarity:i%5,r:eggTiers[i%5][1],progress:i?0:18}));
 if(mode==='egg-switch')flowUI.pickedEgg='egg-rare';
 if(mode==='hatch-reveal'){state.owls=[{id:'owl-cloud',name:'Mây Nhỏ',rarity:0,r:10}];state.mainOwl='owl-cloud';state.eggs=state.eggs.filter(e=>e.id!=='egg-first');state.activeEgg='egg-rare';state.flames=36;flowUI.owlId='owl-cloud';flowUI.hatchXP=20;}
 if(mode.startsWith('league-')&&leagueTiers.some(t=>t[0]===mode.slice(7)))flowUI.league=mode.slice(7);
 if(mode.startsWith('result-'))flowUI.result=mode.slice(7);
 if(mode.startsWith('system-'))flowUI.system=mode.slice(7);
 if(mode.startsWith('restore-')){flowUI.restore=mode.slice(8);if(flowUI.restore==='success')state.proActive=true;}
 if(mode==='membership-active')state.proActive=true;
 if(mode==='legal-privacy')flowUI.legalTab='privacy';
 if(mode==='partner-pending')flowUI.partnerState='pending';
 if(mode==='partner-accepted')flowUI.partnerState='accepted';
 if(mode==='notifications-off')state.notificationPrefs={streak:false,egg:false,limit:false};
 if(mode==='daily-gift-stored'){state.eggs.push({id:'daily-gift',rarity:1,r:13,progress:0});}
}
function activateFlowPreview(config){
 const mode=config.mode||'';
 baselineActivateFlowPreview(config);
 if(mode==='home-schedule-cancel')handleFlowAction('schedule-cancel',{dataset:{}});
 if(mode==='schedule-categories')scheduleForm({name:'Học không xao nhãng',start:'09:00',end:'10:00',days:[0,1,2,3,4],scope:{mode:'specific',apps:[],categories:['social'],allowed:['meet']},emoji:'📚'});
 if(mode==='scope-empty')$('#scope-error').textContent='Chọn ít nhất một ứng dụng cụ thể.';
 if(mode==='schedule-apps')scheduleForm({...state.schedules[0],name:'Đọc sách buổi sáng',start:'06:00',end:'07:00',days:[0,1,2,3,4],scope:{mode:'specific',apps:['facebook','discord'],allowed:['meet']},emoji:'📚'});
 if(mode==='pro-trial-confirm')handleFlowAction('pro-preview',{dataset:{}});
 if(mode==='membership-manage'){state.proActive=true;handleFlowAction('manage-subscription',{dataset:{}});}
 if(mode==='feedback-confirm')openDialog('Góp ý đã sẵn sàng','Bản xem xác nhận',`<p class="dialog-note">Chưa gửi nội dung cho đội ngũ.</p>${button('Về cài đặt','navigate','data-route="preferences"','full')}`,null);
}
