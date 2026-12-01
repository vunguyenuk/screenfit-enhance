/* Small, explicit interactions shared by the mobile screens. */
function weekSamples(){return [
  {label:'T3',date:24,minutes:184},{label:'T4',date:25,minutes:167},
  {label:'T5',date:26,minutes:152},{label:'T6',date:27,minutes:179},
  {label:'T7',date:28,minutes:161},{label:'CN',date:29,minutes:148},
  {label:'T2',date:30,minutes:132}
];}
function scheduleDuration(record){const parse=value=>Number(value.slice(0,2))*60+Number(value.slice(3));return (parse(record.end)-parse(record.start)+1440)%1440;}
function scheduleIntervals(record){
  const toMinutes=value=>Number(value.slice(0,2))*60+Number(value.slice(3));
  const start=toMinutes(record.start),end=toMinutes(record.end);
  return record.days.flatMap(day=>{const from=day*1440+start,to=day*1440+end+(end<=start?1440:0);return [-10080,0,10080].map(offset=>[from+offset,to+offset]);});
}
function conflictingSchedule(candidate,records){
  const intervals=scheduleIntervals(candidate);
  return records.find(record=>record.enabled&&record.id!==candidate.id&&scheduleIntervals(record).some(([a,b])=>intervals.some(([c,d])=>a<d&&c<b)))||null;
}
function announce(message){toast(message);}
function undoable(message,restore){
  pendingUndo=restore;
  const toastBox=$('#toast');toastBox.replaceChildren();
  const label=document.createElement('span');label.textContent=message;
  const action=document.createElement('button');action.type='button';action.textContent='Hoàn tác';action.dataset.action='undo';
  toastBox.append(label,action);toastBox.classList.add('visible');clearTimeout(toastTimeout);
  toastTimeout=setTimeout(()=>{toastBox.classList.remove('visible');pendingUndo=null;},9000);
}
function refreshCommitmentField(appId){
  const checkbox=$(`#choose-${appId}`),field=$(`#limit-${appId}`),panel=$(`#limit-panel-${appId}`);
  if(!checkbox||!field||!panel)return;
  panel.hidden=!checkbox.checked;field.disabled=!checkbox.checked;field.required=checkbox.checked;
  panel.closest('.commitment-option').classList.toggle('is-selected',checkbox.checked);
  updateCommitmentCount();
}
function updateCommitmentCount(){const count=$$('#dialog input[name="app"]:checked').length;const label=$('#commitment-selection');if(label)label.textContent=`Đã chọn ${count} ứng dụng`;}
function updateScheduleHint(){
  const start=$('#start-time')?.value,end=$('#end-time')?.value,note=$('#schedule-time-hint');
  if(!start||!end||!note)return;
  if(start===end){note.textContent='Chọn giờ kết thúc khác giờ bắt đầu.';return;}
  note.textContent=`Thời lượng ${timeLabel(scheduleDuration({start,end}))}${end<start?' · Kết thúc vào ngày hôm sau':''}`;
}
function pickDayPreset(preset){
  selectedDays=preset==='all'?[0,1,2,3,4,5,6]:preset==='weekend'?[5,6]:[0,1,2,3,4];
  $$('#dialog [data-action="form-day"]').forEach(button=>button.setAttribute('aria-pressed',selectedDays.includes(Number(button.dataset.day))));
  $$('#dialog [data-action="day-preset"]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.preset===preset));
}
function companionEditor(index){
  const current=state.companions[index];if(current===undefined)return;
  openDialog('Người đồng hành','Cập nhật tên trong danh sách của bạn.',`<div class="form-field"><label for="edit-companion">Tên người đồng hành</label><input id="edit-companion" name="name" required maxlength="40" value="${safe(current)}"></div>${errorMarkup}<button class="button full" type="submit">Lưu thay đổi</button><button class="destructive-text" type="button" data-action="remove-companion" data-index="${index}">Xóa khỏi danh sách</button>`,data=>{const name=String(data.get('name')).trim();if(!name)return formError('Nhập tên người đồng hành.');if(state.companions.some((n,i)=>i!==index&&n.toLocaleLowerCase()===name.toLocaleLowerCase()))return formError('Tên này đã có trong danh sách.');state.companions[index]=name;save();closeDialog();render();toast('Đã cập nhật người đồng hành.');});
}
function groupEditor(groupId){
  const group=state.groups.find(g=>g.id===groupId);if(!group)return;
  openDialog('Chỉnh sửa nhóm','Thay đổi chỉ được lưu trên trình duyệt này.',`<div class="form-field"><label for="edit-group">Tên nhóm</label><input id="edit-group" name="name" maxlength="40" required value="${safe(group.name)}"></div>${errorMarkup}<button class="button full" type="submit">Lưu thay đổi</button><button class="destructive-text" type="button" data-action="remove-group" data-id="${safe(group.id)}">Xóa nhóm</button>`,data=>{const name=String(data.get('name')).trim();if(!name)return formError('Nhập tên nhóm.');if(state.groups.some(g=>g.id!==group.id&&g.name.toLocaleLowerCase()===name.toLocaleLowerCase()))return formError('Bạn đã có một nhóm tên này.');group.name=name;save();closeDialog();render();toast('Đã cập nhật tên nhóm.');});
}

function refreshDayPresets(){const presets={all:[0,1,2,3,4,5,6],weekend:[5,6],weekday:[0,1,2,3,4]};$$('#dialog [data-action="day-preset"]').forEach(button=>{const days=presets[button.dataset.preset];button.setAttribute('aria-pressed',days.length===selectedDays.length&&days.every(d=>selectedDays.includes(d)));});}
