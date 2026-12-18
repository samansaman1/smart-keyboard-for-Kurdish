
const paths={screen:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',quiz:'M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5m4-3v8',keyboard:'M2 5h20v14H2z M5 9h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4M5 12h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4M8 15.5h8',chat:'M3 4h18v13H9l-6 4z M7 9h10M7 13h6',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3v.1',pen:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',refresh:'M20 10a8 8 0 1 0 0 5M20 4v6h-6',copy:'M8 8h13v13H8zM4 16H3V3h13v1',undo:'M4 11h10a6 6 0 0 1 6 6v2M9 6l-5 5 5 5',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',spark:'M10 3Q10 12 2 13q8 1 8 9 1-8 9-9-8-1-9-10M19 2v6m-3-3h6',check:'M4 12l5 5L20 6',x:'M6 6l12 12M6 18L18 6',left:'M20 12H4m6-6-6 6 6 6',back:'M8 5h14v14H8l-6-7zM12 9l6 6m0-6-6 6',enter:'M20 5v10H4l5-5m-5 5 5 5'}
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.i)))
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),num=n=>String(n).replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x])
function info(t,d){heading.textContent=t;desc.innerText=d;modal.showModal()}
help.onclick=()=>info('چۆن تاقی بکەمەوە؟','١. لە تەختەکلیلدا «نموونە» هەڵبژێرە یان خۆت بنووسە.\n٢. بۆ بینینی هۆکار یان پێناسە، لەسەر وشەی پێشنیارکراو کرتە بکە. بۆ گۆڕینی دەقەکە «قبووڵ» دابگرە.\n٣. لە گفتوگۆدا ڕستەیەک هەڵبژێرە و بینێرە تا وەڵام بە زاراوەکەی تر بدەیتەوە.\n٤. لە بەشی مامۆستا وشەیەک زیاد بکە و لە تەختەکلیل تاقی بکەرەوە.\n\nئەم دیمۆیە مۆدێلی ژیریی دەستکردی پێوە نەبەستراوە. گفتوگۆکە لەسەر یەک ئامێرە.')

// Navigation
const tabs=document.querySelectorAll('nav button')
tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('section').forEach((x,j)=>x.hidden=i!==j);document.querySelector('h1').innerHTML=['تەختەکلیلی <span>زیرەکی کوردی</span>','گفتوگۆ بە <span>دوو زاراوە</span>','فەرهەنگی <span>مامۆستا</span>','کاتی <span>تاقیکردنەوە</span>'][i];sub.textContent=['ڕێنووس و ڕێزمانت ڕاست بکەرەوە و هاوتای کوردیی وشەکان بدۆزەوە.','پەیامی سەرەکی و وەرگێڕانەکەی بە سۆرانی و بادینی ببینە.','وشە و پێناسەی نوێ زیاد بکە و لە تەختەکلیلدا تاقی بکەرەوە.','پێنج پرسیار لەسەر ڕێنووس، ڕێزمان و زاراوەکان. وەڵامی دروست هەڵبژێرە.'][i]})
tabs[0].click()

// Teacher dictionary and browser storage
let dict=[['سۆرانی','لینک','بەستەر','ناونیشانێکە کە بە کرتەکردن لەسەری پەڕە یان فایلێک دەکەیتەوە.','بەستەری وانەکەم بۆ بنێرە.',''],['بادینی','ئەز','ئەز','جێناوی کەسی یەکەمی تاکە، بە سۆرانی «من».','ئەز باشم.','']]
try{dict=JSON.parse(localStorage.kurdDict||'null')||dict}catch{}
const fields=[lang,original,correct,meaning,example,author]
function list(){entries.replaceChildren();dict.forEach((d,i)=>{if(d[0]!=lang.value)return;let x=document.createElement('div');x.className='bubble';x.innerText=d[1]+' • '+d[2]+'\n'+d.slice(3).join('\n');let b=document.createElement('button');b.textContent='دەستکاری';b.onclick=()=>{fields.forEach((f,j)=>f.value=d[j]);original.focus()};x.append(b);entries.append(x)})}
lang.onchange=list;list()
teacher.onsubmit=e=>{e.preventDefault();let d=fields.map(f=>f.value.trim());if(d.some(v=>!v)){saveStatus.innerText='هەموو خانەکان پڕ بکەرەوە.';return}dict=dict.filter(x=>x[0]!=d[0]||x[1]!=d[1]);dict.unshift(d);try{localStorage.kurdDict=JSON.stringify(dict);saveStatus.innerText='پاشەکەوت کرا • '+d[1]}catch{saveStatus.innerText='تەنها تا داخستنی ئەم پەڕەیە بەردەستە.'}fields.slice(1,5).forEach(f=>f.value='');list();render()}

// Examples and correction rules
const samples=['من لە قوابخانەم.\nئێمە سبەی دەچم بۆ کتێبخانە.\nلینکی وانەکەم بۆ بنێرە.','ئەز باشم. تو چەوایی؟']
let previous=[],changes=[],ignored=new Set(),last=''
const spelling={'قوابخانەم':'قوتابخانەم','قوابخانە':'قوتابخانە','قوتابخانە‌م':'قوتابخانەم','کتێبخانەی':'کتێبخانەی','سلاو':'سڵاو','چونی':'چۆنی','سوپاسس':'سوپاس','کتێپ':'کتێب','ماموستا':'مامۆستا','رۆژ':'ڕۆژ','کوردستانن':'کوردستان','هەولیر':'هەولێر','سلێمانی':'سلێمانی','هاوری':'هاوڕێ','خوێندکارر':'خوێندکار','دەنووسم‌':'دەنووسم','رێزمان':'ڕێزمان','رێنووس':'ڕێنووس'}
const words={'مەسج':'پەیام','مێسج':'پەیام','ئیمەیل':'پۆستی ئەلیکترۆنی','کۆمپیوتەر':'ڕایانەر','کیبۆرد':'تەختەکلیل','تێست':'تاقیکردنەوە','ئۆنلاین':'سەرهێڵ','پاسۆرد':'تێپەڕەوشە','لایک':'پەسەند','link':'بەستەر','message':'پەیام','keyboard':'تەختەکلیل','test':'تاقیکردنەوە'}

// Text analysis and suggestions
function render(){
let s=editor.value,so=dial.selectedIndex===0;changes=[];let subject='',end=0,html=''
for(let m of s.matchAll(/[\p{L}\p{M}‌]+/gu)){
let a=m[0],i=m.index,w=a.replaceAll('ك','ک').replace(/[يى]/g,'ی').replaceAll('ه‌','ە'),b=w,t=0,d='پیتەکان بە ڕێنووسی کوردی بنووسە.'
if(/[.!؟،\n]/.test(s.slice(end,i)))subject=''
end=i+a.length
if(['من','ئێمە','تۆ','ئەو','ئێوە','ئەوان'].includes(w))subject=w
let entry=dict.find(x=>x[0]==dial.value&&(x[1]==w||x[1]+'ی'==w))
if(entry){b=entry[2]+w.slice(entry[1].length);t=2;d=entry[3]+'\n'+entry[4]}
else if(so&&Object.hasOwn(spelling,w)){b=spelling[w];d=w.startsWith('قوا')?'دوای «و» پیتی «ت» لەبیر چووە.':'ڕێنووسی پێشنیارکراو بۆ ئەم وشەیە «'+b+'»ە.'}
else if(so&&Object.hasOwn(words,w.toLowerCase())){b=words[w.toLowerCase()];t=2;d='لەبری «'+w+'» دەتوانیت «'+b+'» بەکار بهێنیت.'}
else if(so&&subject){let verbs=['دەچم دەچیت دەچێت دەچین دەچن دەچن','دەنووسم دەنووسیت دەنووسێت دەنووسین دەنووسن دەنووسن','دەکەم دەکەیت دەکات دەکەین دەکەن دەکەن','دەخۆم دەخۆیت دەخوات دەخۆین دەخۆن دەخۆن'].map(v=>v.split(' ')).find(v=>v.includes(w));if(verbs){b=verbs[['من','تۆ','ئەو','ئێمە','ئێوە','ئەوان'].indexOf(subject)];t=1;d='لەگەڵ جێناوی «'+subject+'» کردارەکە دەبێتە «'+b+'».';subject=''}}
if(a!==b&&!ignored.has(i+a))changes.push({a,b,t,d,i})
}
let pos=0;items.replaceChildren()
changes.forEach(c=>{html+=escapeText(s.slice(pos,c.i))+'<mark class="t'+c.t+'">'+escapeText(c.a)+'</mark>';pos=c.i+c.a.length
let x=document.createElement('div');x.className='item t'+c.t;let label=['ڕێنووس','ڕێزمان','هاوتای کوردی'][c.t]
x.innerHTML='<div class="row"><span class="pill">'+icon(['pen','book','chat'][c.t])+label+'</span><button class="icon" title="پشتگوێخستن">'+icon('x')+'</button></div><div class="line"><del>'+escapeText(c.a)+'</del>'+icon('left')+'<button class="icon" title="ڕوونکردنەوە"><strong>'+escapeText(c.b)+'</strong>'+icon('help')+'</button><button class="accept">'+icon('check')+'قبووڵ</button></div>'
let [skip,more,ok]=x.querySelectorAll('button');skip.onclick=()=>{ignored.add(c.i+c.a);render()};more.onclick=()=>info(label,c.d);more.oncontextmenu=e=>{e.preventDefault();more.click()};ok.onclick=()=>apply([c]);items.append(x)})
marks.innerHTML=html+escapeText(s.slice(pos))+'\n';marks.scrollTop=editor.scrollTop
count.textContent=num(changes.length);all.hidden=!changes.length;if(all.hidden)items.innerHTML='<div class="pad">'+(s?'پێشنیاری تری فەرهەنگەکە نییە.':'دەقێک بنووسە یان «نموونە» هەڵبژێرە.')+'</div>'
stats.textContent=num(s.trim()?s.trim().split(/\s+/).length:0)+' وشە • '+num(s.length)+' پیت';last=s}

// Editing and undo
function change(s,p=s.length){if(last!==s)previous.push(last);editor.value=s;editor.setSelectionRange(p,p);ignored.clear();render()}
function apply(arr){let s=editor.value;for(let c of [...arr].reverse())s=s.slice(0,c.i)+c.b+s.slice(c.i+c.a.length);change(s)}
all.onclick=()=>apply(changes);undo.onclick=()=>{if(previous.length){editor.value=previous.pop();ignored.clear();render()}}
editor.oninput=()=>{previous.push(last);ignored.clear();render()};editor.onscroll=()=>marks.scrollTop=editor.scrollTop
dial.onchange=()=>{ignored.clear();render()};demo.onclick=()=>change(samples[dial.selectedIndex]);clearText.onclick=()=>change('')
copy.onclick=async()=>{try{await navigator.clipboard.writeText(editor.value);stats.textContent='کۆپی کرا';setTimeout(render,1400)}catch{editor.select();document.execCommand('copy')}}
toggle.onclick=()=>{keys.hidden=!keys.hidden;toggle.classList.toggle('active',!keys.hidden)}

// On-screen keyboard
for(let row of [[...'چصپقفغعهخحج', 'back'],[...'شسیبلاتنمکگ'],[...'ژزڕرذدوۆەێڵ'],['؟','،','ئ','وو','بۆشایی','ؤ','ڤ','ث','ض','ط','ظ','.', 'enter']]){
let div=document.createElement('div');for(let k of row){let btn=document.createElement('button');if(paths[k]){btn.innerHTML=icon(k);btn.className='special';btn.title=k=='back'?'سڕینەوە':'دێڕی نوێ'}else btn.textContent=k;if(k=='بۆشایی')btn.className='space';btn.onmousedown=e=>e.preventDefault();btn.onclick=()=>{let i=editor.selectionStart,j=editor.selectionEnd,v=k=='enter'?'\n':k=='بۆشایی'?' ':k=='back'?'':k;if(k=='back'&&i==j&&i)i--;change(last.slice(0,i)+v+last.slice(j),i+v.length);editor.scrollTop=editor.scrollHeight};div.append(btn)}keys.append(div)}
editor.value=samples[0];render()

// Sorani and Badini conversation examples
const pairs=[['تو چەوایی؟','تۆ چۆنی؟'],['ئەز باشم','من باشم'],['ناڤێ تە چییە؟','ناوی تۆ چییە؟'],['سپاس','سوپاس'],['سلاڤ','سڵاو'],['ئەز','من'],['تو','تۆ']]
function preview(){let i=source.selectedIndex,s=msg.value.trim(),clean=v=>v.replace(/[؟?.!]/g,'').replace(/^تو چەوایی?$/,'تو چەوایی').trim(),pair=pairs.find(p=>clean(p[i])==clean(s));let r=pair?pair[1-i]:'ئەم دەقە لە فەرهەنگی تاقیکردنەوەدا نییە.';live.textContent=s?r:'';return r}
function switchChat(){target.textContent='وەرگێڕان بۆ '+source.options[1-source.selectedIndex].text;phrases.replaceChildren();pairs.slice(0,5).forEach(p=>{let b=document.createElement('button');b.textContent=p[source.selectedIndex];b.onclick=()=>{msg.value=b.textContent;preview()};phrases.append(b)});preview()}
send.onclick=()=>{if(!msg.value.trim())return;let x=document.createElement('div');x.className='bubble side'+source.selectedIndex;x.innerText=source.value+' • '+msg.value+'\n'+target.textContent+' • '+preview();historyBox.append(x);historyBox.scrollTop=historyBox.scrollHeight;msg.value='';source.selectedIndex=1-source.selectedIndex;switchChat()}
resetChat.onclick=()=>{historyBox.replaceChildren();source.selectedIndex=0;msg.value='تو چەوایی؟';switchChat()};msg.oninput=preview;source.onchange=switchChat;resetChat.click()

// Full-screen classroom presentation
const expandButton=document.getElementById('screen')
expandButton.onclick=async()=>{
 try{
  if(document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
 }catch{info('پڕی شاشە','بۆ پڕکردنی شاشە لە کۆمپیوتەر، کلیلی F11 دابگرە.')}
}
document.addEventListener('fullscreenchange',()=>{
 expandButton.classList.toggle('active',!!document.fullscreenElement)
 expandButton.title=document.fullscreenElement?'گەڕانەوە':'پڕی شاشە'
})

// Classroom questions: prompt, choices, correct index and explanation
const questions=[
 ['کام ڕێنووس دروستە؟',['قوابخانە','قوتابخانە','قوتبخانە'],1,'لە وشەی «قوتابخانە»دا دوای «و» پیتی «ت» دێت.'],
 ['ئێمە سبەی … بۆ کتێبخانە.',['دەچم','دەچیت','دەچین'],2,'لەگەڵ «ئێمە» دەڵێین «دەچین».'],
 ['هاوتای کوردیی «لینک» چییە؟',['بەستەر','پەیام','وێنە'],0,'بە کرتەکردن لەسەر بەستەر، پەڕەیەک دەکەیتەوە.'],
 ['«ئەز باشم» بە سۆرانی چی دەبێت؟',['تۆ باشیت','من باشم','ئێمە باشین'],1,'«ئەز» بە بادینی هاوتای «من»ە بە سۆرانی.'],
 ['کام ڕستە لە ڕووی ڕێزمانەوە دروستە؟',['من دەنووسین.','تۆ دەنووسم.','ئەوان دەنووسن.'],2,'من دەنووسم، تۆ دەنووسیت، ئەوان دەنووسن.']
]
let current=0,points=0
function showQuestion(){
 options.replaceChildren()
 meter.value=current
 feedback.textContent=''
 nextQ.hidden=true
 if(current===questions.length){
  qnum.textContent='ئەنجامی تاقیکردنەوە'
  question.textContent=num(points)+' لە '+num(questions.length)+' وەڵامت دروستە!'
  feedback.textContent=points===questions.length?'ئافەرین! هەموو وەڵامەکانت دروستن.':'دەتوانیت جارێکی تر خۆت تاقی بکەیتەوە.'
  return
 }
 const [prompt,choices,answer,why]=questions[current]
 qnum.textContent='پرسیاری '+num(current+1)+' لە '+num(questions.length)
 question.textContent=prompt
 choices.forEach((choice,i)=>{
  const button=document.createElement('button')
  button.textContent=choice
  button.onclick=()=>{
   for(const option of options.children)option.disabled=true
   options.children[answer].className='right'
   if(i===answer)points++
   else button.className='wrong'
   feedback.textContent=(i===answer?'ئافەرین! ':'وەڵامی دروست «'+choices[answer]+'»ە. ')+why
   nextQ.textContent=current===questions.length-1?'بینینی ئەنجام':'پرسیاری دواتر'
   nextQ.hidden=false
   meter.value=current+1
  }
  options.append(button)
 })
}
nextQ.onclick=()=>{current++;showQuestion()}
restart.onclick=()=>{current=points=0;showQuestion()}
showQuestion()
