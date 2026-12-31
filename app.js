const $=q=>document.querySelector(q), main=$('main'),dlg=$('dialog')
const paths={
Today:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'Study plan':'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4 M8 14h1 M14 14h1 M8 17h1',
Practice:'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16',
Revision:'M4 10a8.5 8.5 0 1 1 1 7 M4 4v6h6 M12 8v5l3 2',
Notes:'M5 3h14v13l-5 5H5z M14 21v-5h5 M9 8h6 M9 12h4',
book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
quiz:'M9 4H5v17h14V4h-4 M9 3h6v4H9z M9 13l2 2 4-4',
box:'M12 2l10 5v10l-10 5-10-5V7z M2 7l10 5 10-5 M12 12v10 M7 5l10 5',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',
check:'M5 12l4 4 10-10',close:'M6 6l12 12M6 18L18 6',play:'M7 4l12 8-12 8z',plus:'M5 12h14M12 5v14',list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k=='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'
const pages=Object.keys(paths).slice(0,5),types=['Lesson','Quick quiz','Coding practice','Mini-project'],icons=['book','quiz','Practice','box'],mins=[30,10,35,45]
let s=JSON.parse(localStorage.getItem('mlpath1')||'null')||{done:{},rev:{},notes:{},answers:{},custom:[]}
let page=0,filter=-1,kind=-1,view=-1
function save(){try{localStorage.setItem('mlpath1',JSON.stringify(s))}catch{alert('Storage unavailable. Changes will last only until you reload.')}}
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(label,act,cl='')=>'<button class="'+cl+'" onclick="'+act+'">'+label+'</button>'
const keys=i=>[0,1,2,3].map(j=>i*4+j)
const count=i=>keys(i).filter(k=>s.done[k]).length
const next=()=>days.findIndex((_,i)=>count(i)<4)
const date=()=>new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
function task(k){
if(k>=56)return s.custom[k-56]
let i=Math.floor(k/4),d=days[i],j=k%4
return {i,j,title:[d[2],d[1]+' quiz',d[9],d[12]][j],prompt:[d[3],d[5],d[10],d[13]][j],options:j==1?d[6].split('~'):[],correct:+d[7],why:d[8]}}
function go(n){page=n;view=-1;filter=kind=-1;render();window.scrollTo(0,0)}
function openDay(i){go(0);view=i;render()}
function row(k,meta=false){
let {i,j,title}=task(k),a=s.answers[k]?.at(-1)
return btn('<span class="tile t'+j+'">'+icon(icons[j])+'</span><span class=grow><b>'+esc(title)+'</b><small>'+(meta?'Day '+(i+1)+' · ':'')+types[j]+(s.rev[k]?' · Revise':'')+(a&&j==1?' · '+(a.ok?'1/1':'0/1'):'')+'</small></span>'+(k<56?'<span class=time>'+icon('clock')+mins[j]+' min</span>':'')+'<span class="tick '+(s.done[k]?'checked':'')+'">'+(s.done[k]?icon('check'):'')+'</span>','study('+k+')','row')}
function progress(){
let total=Object.keys(s.done).filter(k=>k<56).length,pct=Math.round(total/56*100),full=days.filter((_,i)=>count(i)==4).length
return '<section><h2>Plan progress</h2><div class="flex stats"><div class=ring style="--p:'+pct+'%"><strong>'+pct+'%</strong></div><div><h3>'+full+' of 14 days</h3><small>'+total+' of 56 tasks completed</small></div></div>'+[0,1].map(w=>'<div class=week>Week '+(w+1)+'</div><div class=days>'+days.slice(0,7).map((_,j)=>{let i=w*7+j;return btn(count(i)==4?icon('check')+'<span class=sr>Day '+(i+1)+' complete</span>':i+1,'openDay('+i+')',count(i)==4?'checked':i==next()?'current':count(i)?'partial':'')}).join('')+'</div>').join('')+'</section>'}
function render(){
let n=next(),i=view<0?(n<0?13:n):view,d=days[i],rev=Object.keys(s.rev).map(Number),all=Array.from({length:56+s.custom.length},(_,i)=>i)
$('nav').innerHTML=pages.map((p,j)=>btn(icon(p)+p+(j==3&&rev.length?' ('+rev.length+')':''),'go('+j+')',page==j?'active':'')).join('')
let head='<div class="flex heading"><h1>'+[view<0?'Today’s dashboard':'Day '+(i+1)+' overview','Study plan','Practice','Revision','Notes'][page]+'</h1>'+(!page?(view>=0?btn('Back to today','go(0)','link'):'<span>'+icon('Study plan')+new Date().toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'})+'</span>'):page==2?btn(icon('plus')+'Add practice','add()','primary'):page==4?btn(icon('plus')+'New note','note()','primary'):'')+'</div>'
let filters='<div class=filters>'+['All topics',...topics].map((p,j)=>btn(p,'filter='+(j-1)+';render()',filter==j-1?'selected':'')).join('')+'</div>'
let show=k=>filter<0||days[task(k).i][0]==filter
let html=''
if(!page){
let k=keys(i).find(k=>!s.done[k]),finished=k==null
html='<div class=hero><canvas width=400 height=100></canvas><div class=fade></div><article><label>WEEK '+(1+Math.floor(i/7))+' <em>•</em> DAY '+(i+1)+' OF 14</label><h1>'+(n<0&&view<0?'Plan complete!':d[1])+'</h1><div class=info>'+icon('clock')+'2 hours <em>•</em>'+icon('list')+'4 tasks</div>'+btn(icon('play')+(finished?(n<0?'Review session':'Next session'):count(i)?'Continue session':'Start session'),finished?(n<0?'study('+i*4+')':'go(0)'):'study('+k+')','primary')+'</article></div><div class=grid><div><section><div class=flex><h2>'+(view<0?'Today’s tasks':'Session tasks')+'</h2><span class=badge>'+count(i)+' / 4 done</span></div><div class=bar><div style="width:'+count(i)*25+'%"></div></div>'+keys(i).map(k=>row(k)).join('')+'</section>'+(rev.length?'<section><h2>Needs revision</h2>'+rev.map(k=>row(k,true)).join('')+'</section>':'')+'<section><div class=flex><h2>Session notes</h2>'+icon('Notes')+'</div>'+notes(i)+'</section></div><div>'+progress()+'<section><h2>Up next</h2>'+(days.findIndex((_,a)=>a!=i&&count(a)<4)>=0?dayRow(days.findIndex((_,a)=>a!=i&&count(a)<4)):'All other sessions complete.')+'</section></div></div>'
}else if(page==1){
html='<p>14 days · 2 hours per day. Start with the first unfinished day, or choose a topic to revisit.</p>'+filters+[0,1].map(w=>{let ids=days.map((_,i)=>i).filter(i=>Math.floor(i/7)==w&&show(i*4));return ids.length?'<section><h2>Week '+(w+1)+(w?' · Models and interviews':' · Prerequisites and foundations')+'</h2>'+ids.map(dayRow).join('')+'</section>':''}).join('')
}else if(page==2){
let scores=all.filter(k=>show(k)&&task(k).j==1).flatMap(k=>s.answers[k]||[])
html='<p>Quiz score across attempts · '+scores.filter(a=>a.ok).length+' / '+scores.length+' correct</p>'+filters+'<div class=filters>'+[-1,1,2,3].map(j=>btn(j<0?'All activities':types[j],'kind='+j+';render()',kind==j?'selected':'')).join('')+'</div><section>'+all.reverse().filter(k=>show(k)&&task(k).j&&(kind<0||task(k).j==kind)).sort((a,b)=>a>=56?-1:b>=56?1:a-b).map(k=>row(k,true)).join('')+'</section>'
}else if(page==3){
html='<p>Missed questions return here automatically. You can also flag any task for review.</p>'+filters+'<section>'+(rev.filter(show).map(k=>row(k,true)).join('')||'No revision due for this selection.')+'</section>'
}else{
html='<p>Notes save automatically in this browser. Open a day to revisit its tasks.</p>'+filters+(days.map((d,i)=>s.notes[i]?.trim()&&show(i*4)?'<section>'+dayRow(i)+notes(i)+'</section>':'').join('')||'<section>No notes here yet. Choose New note to start.</section>')
}
if(page==1){
let activity={}
for(let k of all.filter(show)){
let day=s.done[k]
if(day)(activity[day]??={tasks:0,quiz:0,hits:0}).tasks++
if(task(k).j==1)for(let a of s.answers[k]||[]){
let log=activity[a.date]??={tasks:0,quiz:0,hits:0}
log.quiz++;if(a.ok)log.hits++
}}
html+='<section><h2>Daily activity</h2>'+(Object.entries(activity).sort(([a],[b])=>Date.parse(b)-Date.parse(a)).map(([day,r])=>'<p>'+esc(day)+' · '+r.tasks+' tasks completed'+(r.quiz?' · '+r.hits+'/'+r.quiz+' quiz attempts correct':'')+'</p>').join('')||'<p>Complete a task or take a quiz to start your activity log.</p>')+'</section>'
}
main.innerHTML=head+html+'<footer>ML Path · Saved on this browser</footer>'
if(!page)landscape($('canvas'))
}
function dayRow(i){return btn('<span class=grow><b>Day '+(i+1)+' · '+days[i][1]+'</b><small>'+topics[days[i][0]]+' · '+count(i)+'/4 tasks'+(i==next()?' · Next session':'')+'</small></span>'+(count(i)==4?icon('check'):icon('book')),'openDay('+i+')','row')}
function notes(i){return '<textarea aria-label="Day '+(i+1)+' notes" placeholder="What did you learn? What needs another look?" oninput="s.notes['+i+']=this.value;save()">'+esc(s.notes[i])+'</textarea>'}
function modal(html){dlg.innerHTML='<button class=x aria-label="Close" onclick="dlg.close()">'+icon('close')+'</button>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function selectDay(){return '<select aria-label="Session" id=day>'+days.map((d,i)=>'<option value='+i+(i==Math.max(0,next())?' selected':'')+'>Day '+(i+1)+' · '+d[1]+'</option>').join('')+'</select>'}
function note(){modal('<h2>Session notes</h2>'+selectDay()+'<div id=pad></div>'+btn('Done','dlg.close();render()','primary'));$('#day').onchange=()=>$('#pad').innerHTML=notes(+$('#day').value);$('#day').onchange()}
function add(){modal('<h2>Add practice</h2><p>Choose the session this belongs to. Extra practice is optional.</p><form>'+selectDay()+'<select aria-label="Type" id=type onchange="optionsBox.hidden=this.value!=1"><option value=1>Quick quiz</option><option value=2>Coding practice</option><option value=3>Mini-project</option></select><input required id=title placeholder="Short title"><textarea required id=prompt placeholder="Question or project instructions"></textarea><div id=optionsBox><input id=right placeholder="Correct answer"><input id=wrong placeholder="Alternative answer"></div><button class=primary>Save practice</button></form>')
$('form').onsubmit=e=>{e.preventDefault();let val=id=>$('#'+id).value.trim(),j=+val('type'),correct=Math.floor(Math.random()*2),options=[val('right'),val('wrong')];if(!val('title')||!val('prompt')||j==1&&(!options.every(Boolean)||options[0]==options[1]))return alert('Fill in the fields and use two different quiz answers.');s.custom.push({i:+val('day'),j,title:val('title'),prompt:val('prompt'),options:correct?options.reverse():options,correct,why:''});save();dlg.close();go(2)}}
function flag(k){if(s.rev[k])delete s.rev[k];else s.rev[k]=true;save();render();$('#flag').textContent=s.rev[k]?'Remove from revision':'Flag for revision'}
function complete(k){
if(s.done[k])delete s.done[k];else{s.done[k]=date();if(task(k).j>=2)addAnswer(k,{text:$('#response').value})}
save();render();study(k)}
function addAnswer(k,a){(s.answers[k]??=[]).push({...a,date:date()})}
function answer(k,m){let t=task(k),ok=m==t.correct;addAnswer(k,{text:t.options[m],ok});if(ok){delete s.rev[k];s.done[k]=date()}else{s.rev[k]=true;delete s.done[k]}save();render();study(k)}
function study(k,retry=false){
let {i,j,title,prompt,options,correct,why}=task(k),a=s.answers[k]||[],last=a.at(-1),d=days[i],done=s.done[k],nextKey=keys(i).find(x=>!s.done[x])
let body='<label>DAY '+(i+1)+' · '+types[j].toUpperCase()+(k<56?' · '+mins[j]+' MIN':'')+'</label><h2>'+esc(title)+'</h2><p>'+esc(prompt)+'</p>'
if(!j)body+='<pre>'+esc(d[4])+'</pre><p>Spend 5 minutes tracing the example by hand. Save it as practice.py and run python practice.py in PowerShell. Add print statements to inspect any intermediate values.<br><br>Spend 15 minutes changing the inputs. Try zero or an empty collection where appropriate. For the last 10 minutes, rewrite the example from memory and record one observation in your notes.</p>'
if(j==1)body+=!last||retry?options.map((o,m)=>btn(esc(o),'answer('+k+','+m+')','option')).join(''):'<p class=feedback>'+(last.ok?'Correct · 1/1':'Try again · 0/1')+'<br>Your answer — '+esc(last.text)+'<br>'+esc(why)+'</p>'+btn('Try again','study('+k+',true)','link')
if(j>=2)body+='<p>Work in your editor, then paste your code or describe the result. Self-check before marking complete.</p><textarea id=response placeholder="Your answer or project result" oninput="s.drafts??={};s.drafts['+k+']=this.value;save()">'+esc(s.drafts?.[k]??last?.text)+'</textarea>'+ (j==2&&k<56?'<details><summary>Show sample solution</summary><pre>'+esc(d[11])+'</pre></details>':'')+btn('Save answer','addAnswer('+k+',{text:$(\'#response\').value});save();study('+k+')','link')
if(a.length)body+='<details><summary>Answer history ('+a.length+')</summary>'+a.slice().reverse().map(r=>'<small>'+r.date+(j==1?r.ok?' · 1/1':' · 0/1':'')+'</small><pre>'+esc(r.text||'No written response')+'</pre>').join('')+'</details>'
body+='<details><summary>Day '+(i+1)+' notes</summary>'+notes(i)+'</details><button class=link id=flag onclick="flag('+k+')">'+(s.rev[k]?'Remove from revision':'Flag for revision')+'</button><div class="actions flex">'+(done?'<small>Completed '+done+'</small>':'')+(j!=1?btn(done?'Undo completion':'Mark complete','complete('+k+')',done?'link':'primary'):'')+(done?btn(k>=56?'Done':nextKey!=null?'Next task':next()<0?'Finish plan':'View next day',k>=56?'dlg.close()':nextKey!=null?'study('+nextKey+')':'dlg.close();go(0)','primary'):'')+'</div>'
modal(body)}
dlg.onclose=render
render()
