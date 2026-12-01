import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
const screens=await readFile(new URL('../screens.js',import.meta.url),'utf8');
const completion=app.match(/function completeTimer\(\)\{[\s\S]*?(?=\nsetInterval)/)?.[0];
assert.ok(completion,'real completion function is available');
let renders=0,saves=0;
const context=vm.createContext({
  state:{timer:{duration:5},focusMinutes:55,xp:55,streak:7,flames:18,lastFocusDay:null},
  completedSession:null,
  save(){saves++;},render(){renders++;},toast(){},
  icon:name=>`[${name}]`,button:(label,action)=>`<button data-action="${action}">${label}</button>`,
});
vm.runInContext(screens+'\n'+completion,context);
context.completeTimer();
assert.equal(context.state.timer,null,'finished timer must stop');
assert.equal(context.state.focusMinutes,60,'completed minutes must accumulate');
assert.equal(context.state.flames,18,'focus completion must not replace time-based incubation progress');
assert.equal(context.state.xp,60,'XP must accumulate once');
assert.equal(context.state.streak,7,'focus completion alone must not verify a daily commitment streak');
assert.equal(context.completedSession.minutes,5,'summary receives actual session duration');
assert.equal(context.completedSession.xp,5,'summary receives actual awarded XP');
assert.equal(saves,1,'progress is persisted once');
assert.equal(renders,1,'completion causes a fresh view');
const markup=context.completionScreen();
assert.match(markup,/5 phút/,'completion view shows actual duration');
assert.match(markup,/\+5/,'completion view shows earned reward');
assert.match(markup,/completion-home/,'completion view offers a clear way home');
assert.match(markup,/completion-again/,'completion view offers another session');
context.completeTimer();
assert.equal(context.state.xp,60,'repeated timer ticks must not award XP twice');
console.log('Completion state, reward and next-action assertions passed.');
