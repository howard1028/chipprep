'use strict'
const $=s=>document.querySelector(s), main=$('#main'), dlg=$('#dialog')
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=(n,size=19)=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[n]||''}</svg>`
const btn=(act,txt,cls='btn',title='')=>`<button type="button" class="${cls}" data-act="${act}" ${title?`title="${title}" aria-label="${title}"`:''}>${txt}</button>`
const ext=(url,label)=>`<a class="link" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${label} ${icon('ArrowUpRight',15)}</a>`
const go=(url,title,cls='link')=>`<a class="${cls}" href="#${url}">${title}</a>`
const tag=(text,c='blue')=>`<span class="tag ${c}">${text}</span>`
const sel=(id,items,v='')=>`<select id="${id}" aria-label="${({lang:'程式語言',difficulty:'手寫難度',firm:'公司考點',stage:'練習狀態',track:'練習主題',company:'公司',limit:'題數',timer:'測驗時限',level:'難度',mode:'選題範圍',jfilter:'職缺類別'})[id]||'應徵進度'}">${items.map(([key,t])=>`<option value="${key}" ${key==v?'selected':''}>${t}</option>`).join('')}</select>`
const title=(t,s='',right='')=>`<div class="title row"><div><h1>${t}</h1>${s?`<p>${s}</p>`:''}</div>${right}</div>`
const section=(t,link='')=>`<div class="row section"><h2>${t}</h2>${link}</div>`
const blank=(t,s,to='bank',label='前往題庫')=>`<div class="box empty">${icon('BookOpenCheck',40)}<h3>${t}</h3><p>${s}</p>${go(to,label,'btn secondary')}</div>`
const key='chipprep:v1', fresh=()=>({v:1,log:{},daily:{},notes:{},work:{},stars:[],done:[],checks:[],jobs:{},drafts:{},history:[],theme:'light',run:null})
let state=fresh(),safe=true
try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{safe=false}
let flash
function toast(t){clearTimeout(flash);$('#toast').textContent=t;$('#toast').classList.add('on');flash=setTimeout(()=>$('#toast').classList.remove('on'),2900)}
function save(){try{localStorage.setItem(key,JSON.stringify(state));safe=true}catch{safe=false;toast('瀏覽器無法儲存，離開前請匯出備份。')}}
function date(n=0){let d=new Date();d.setDate(d.getDate()+n);return d}
function day(n=0){let d=date(n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function streak(){let n=state.daily[day()]?0:1,k=0;while(state.daily[day(-n++)]?.count&&k<10000)k++;return k}
const ids=bank.map((_,i)=>i), topicList=topics.map((t,i)=>[String(i),t[1]]), companies=[...new Set(Object.values(sources).map(s=>s[0]))]
const byTopic=i=>ids.filter(id=>bank[id][0]==i)
const wrong=()=>ids.filter(i=>state.log[i]?.ok===false)
const attempted=pool=>pool.filter(i=>state.log[i]).length
const tabs=[['home','學習總覽','LayoutGrid'],['bank','面試題庫','BookOpen'],['code','手寫程式','CodeXml'],['quiz','模擬測驗','Timer'],['jobs','職缺探索','BriefcaseBusiness'],['resume','履歷工作室','FileUser']]
const route=()=>location.hash.slice(1).split('/')[0]||'home',sub=()=>location.hash.split('/')[1]||''
let ticker,pick=null,qfilter={},quizFilter={},jobFilter='',platform='104',showJobs=false
function navigate(to){if(location.hash=='#'+to)render();else location.hash=to}
function chrome(){
 let path=route()
 document.documentElement.dataset.theme=state.theme
 $('#header').innerHTML=`<div class="wrap top">${go('home','<img src="./logo.svg" width="37" height="37" alt="">Chip<span>Prep</span>','brand')}<nav>${tabs.map(([id,t,i])=>go(id,icon(i,18)+t,id==path||['run','oral'].includes(path)&&id=='quiz'?'active':'')).join('')}</nav><div class="tools">${go('review',icon('Bookmark',21)+'<span class="sr">收藏與複習</span>','ib '+(path==='review'?'active':''))}<i></i>${btn('theme',icon(state.theme==='dark'?'Sun':'Moon',20),'ib','切換明暗模式')}${btn('settings',icon('Settings',20),'ib','設定與資料備份')}</div></div>`
 $('#footer').innerHTML=`<div class="wrap row"><span>${icon('ShieldCheck',16)} ${safe?'學習紀錄只保存在此瀏覽器':'瀏覽器儲存空間不可用'}</span><div class="actions">${go('sources','資料來源') }${btn('settings','進度備份','link')}</div></div>`
 document.title=(tabs.find(a=>a[0]==path)?.[1]||({...trackTitles,review:'收藏與複習',plan:'準備計畫',sources:'資料來源',run:'作答中',oral:'限時口說',guide:'觀念更新'})[path]||'半導體面試練習室')+' · ChipPrep'
}
function render(){
 clearInterval(ticker);dlg.close();chrome()
 const r=route()
 main.innerHTML=( {home,classic:classicPage,ssd:ssdPage,debug:debugPage,mock:mockPage,interview:interviewPage,code:workbench,guide:guidePage,oral:oralPage,bank:library,quiz:quizPage,run:runPage,review:library,plan:planPage,sources:sourcePage,jobs:jobsPage,resume:resumePage}[r]||home)()
 if(r==='bank'||r==='review')list()
 if(r==='quiz')previewQuiz()
 if(r==='code')initBench()
 if(r==='resume')matchJD()
 if(r==='interview')interviewPrompts()
 window.scrollTo(0,0)
 main.focus({preventScroll:true})
}
function ring(p,inner){return `<div class="ring" style="--p:${p}%"><div>${inner}</div></div>`}
function progress(){
 const n=attempted(ids),p=Math.round(100*n/ids.length),logs=Object.values(state.log),total=logs.reduce((a,r)=>a+r.count,0)
 const right=logs.reduce((a,r)=>a+r.hits,0)
 return `<section>${section('選擇題進度',`<span class="flame">${icon('Flame',17)} 連續 ${streak()} 天</span>`)}
 <div class="box progress"><div class="metrics">${ring(p,`<strong>${p}<small>%</small></strong><span>完成度</span>`)}
 <div class="stats"><div>已練習 <b>${n} <em>/ ${bank.length} 題</em></b></div><div>答對率 <b>${total?Math.round(100*right/total)+'%':'—'}</b></div>${go('review/wrong',`<span>待複習</span><b>${wrong().length} <em>題</em>${icon('ChevronRight',14)}</b>`,'')}</div></div>
 <div class="week"><div class="row"><b>近七天練習</b><small>${date(-6).getMonth()+1}/${date(-6).getDate()} – ${date().getMonth()+1}/${date().getDate()}</small></div>
 <div class="days">${Array.from({length:7},(_,i)=>{let n=i-6,d=state.daily[day(n)]?.count||0;return `<div class="${n===0?'today':''}" title="${day(n)} · ${d} 題"><span>${'日一二三四五六'[date(n).getDay()]}</span><b class="${d?'hit':''}">${d?icon('Check',17):date(n).getDate()}</b></div>`}).join('')}</div></div></div></section>`
}
function topicCard([ic,t,desc,c],i){
 let pool=byTopic(i),n=attempted(pool)
 return go('bank/'+i,`<div class="row"><span class="tile ${c}">${icon(ic,25)}</span>${icon('ChevronRight',17)}</div><h3>${t}</h3><small><b>${n}</b> / ${pool.length} 題</small><div class="bar"><i style="width:${100*n/pool.length}%"></i></div>`,'box topic '+c)
}
function home(){
 let r=state.run,ongoing=r&&!r.end,done=state.daily[day()]?.challenge
 let d=date(),s=ongoing?'繼續測驗':done?'再練 5 題':'開始挑戰'
 let headline=ongoing&&r.ids.length===r.answers.length?'回顧本次練習':ongoing?`還有 <span>${r.ids.length-r.answers.length}</span> 題，繼續加油！`:done?'今日挑戰完成！':'今天，來練 <span>5</span> 題吧！'
 return `<section class="hero"><div class="heroArt"></div><div class="heroText">
 <div class="eyebrow">${icon('Zap',17)} ${ongoing?r.label:'每日挑戰'}<i></i><time>${d.getMonth()+1} 月 ${d.getDate()} 日 星期${'日一二三四五六'[d.getDay()]}</time></div>
 <h1>${headline}</h1><p>${ongoing?'已儲存上次進度，從剛才的題目接著練習。':done?'回顧今天的錯題，或再挑戰一組不同的考點。':'韌體與 IC 驗證面試練習 · '+bank.length+' 題選擇題，'+drills.length+' 題手寫實作。'}</p>
 <div class="actions">${btn(ongoing?'continue':'daily',icon('Play',17)+s,'btn primary play')}${go('code',icon('CodeXml',19)+'手寫程式','btn secondary')}${go('quiz','自訂測驗','link customQuiz')}</div>
 </div></section>
 ${trackBar(true)}
 <div class="columns"><section>${section('主題練習',go('bank','選擇題庫 '+icon('ArrowRight',16)))}<div class="grid topics">${topics.map(topicCard).join('')}</div></section>${progress()}</div>
 <div class="columns"><section>${section('面試經驗分享',go('sources','全部分享 '+icon('ArrowRight',16)))}<div class="box">${['A','I','D','L'].map(sourceRow).join('')}</div></section><section>${section('14 天準備計畫',go('plan','查看計畫 '+icon('ArrowRight',16)))}<div class="box miniPlan"><div class="row"><b>準備進度</b><small>${state.done.length} / 14 天</small></div><div class="bar"><i style="width:${state.done.length*100/14}%"></i></div>${tasks.map((t,i)=>i).filter(i=>!state.done.includes(i)).slice(0,4).map(i=>taskRow(i,true)).join('')||'<p>全部完成！投遞前記得再看一次履歷與錯題。</p>'}</div></section></div>`
}
function taskRow(i,mini=false){
 const [t,s,url]=tasks[i],on=state.done.includes(i)
 return `<div class="item task ${on?'checked':''}">${btn('task:'+i,icon(on?'SquareCheckBig':'Square',21),'ib',on?'取消完成':'標記完成')}<a href="#${url}"><div><small>Day ${String(i+1).padStart(2,'0')}</small><h3>${t}</h3>${mini?'':`<p>${s}</p>`}</div>${icon('ChevronRight')}</a></div>`
}
function planPage(){return title('14 天準備計畫','每天完成一項任務，點選方框記錄進度。',tag('已完成 '+state.done.length+' / 14'))+`<div class="box">${tasks.map((_,i)=>taskRow(i)).join('')}</div>`}
function sourceRow(k){
 const [name,role,dt,url,s]=sources[k]
 return `<div class="item report"><div><div class="actions">${tag(name,({聯發科:'amber',台積電:'rose',瑞昱:'blue',群聯:'teal',慧榮:'violet',聯詠:'sky'})[name])}<h3>${role}</h3><small>${dt}</small></div><p>${s}</p></div><div class="actions">${bank.some(b=>b[1].includes(k))?btn('from:'+k,'選擇題','link'):''}${drills.some(d=>d.src.includes(k))?go('code/s'+k,'手寫題'):''}${ext(url,'原文')}</div></div>`
}
function sourcePage(){return title('面試經驗分享','依公開分享整理，日期為發文時間。各部門流程不同，改寫題與延伸練習皆為自編，並非公司原題。')+
 `<div class="box">${Object.keys(sources).sort((a,b)=>(parseFloat(sources[b][2])||0)-(parseFloat(sources[a][2])||0)).map(sourceRow).join('')}</div>${section('技術與履歷參考')}<div class="box pad stack">${[...refs,['104 職場力 · 履歷欄位','https://blog.104.com.tw/104-resume-conferences/'],['LinkedIn · Profile','https://business.linkedin.com/content/dam/lem/business/en/advertise/partners/resources/linkedin-become-a-power-creator.pdf']].map(a=>ext(a[1],a[0])).join('')}</div>`}
function library(){
 let review=route()==='review',d=Object.hasOwn(sources,sub())||/^\d$/.test(sub())?sub():''
 qfilter={track:topics[d]?d:'',company:'',level:'',mode:review?(['wrong','notes'].includes(d)?d:'stars'):'all',source:sources[d]?d:'',search:''}
 return title(review?'收藏與複習':'面試題庫',review?'答錯的題目會自動加入待複習，重答正確後就會移除。':'公司標記代表公開分享提過的考點。每題皆為改寫或延伸練習。',btn('set',icon('Play',16)+'練習篩選結果','btn primary'))+
 `<div class="box filters"><label class="search">${icon('Search')}<input type="search" id="search" placeholder="搜尋題目、關鍵字或筆記" aria-label="搜尋題目"></label>
 ${sel('track',[['','所有主題'],...topicList],qfilter.track)}${sel('company',[['','所有公司'],...companies.filter(n=>bank.some(b=>[...b[1]].some(k=>sources[k][0]===n))).map(n=>[n,n])])}
 ${sel('level',[['','所有難度'],['1','基礎'],['2','進階'],['3','挑戰']])}${btn('resetfilters',icon('RotateCcw',17),'ib','清除篩選')}</div>
 <div class="row modes"><div class="actions">${(review?[['stars','我的收藏'],['wrong','待複習'],['notes','我的筆記']]:[['all','全部'],['real','考點改寫'],['extra','延伸練習'],['new','未作答']]).map(([m,t])=>btn('mode:'+m,t,'tab '+(m===qfilter.mode?'current':''))).join('')}</div><span id="count"></span></div>
 ${!review?crossLinks():''}${qfilter.source?`<div class="notice">${sources[d][0]} · ${sources[d][1]} · ${sources[d][2]} ${go('bank','取消來源篩選')}</div>`:''}<div id="results"></div>`
}
function meta(id,topic=true){
 const [t,src,lv]=bank[id]
 return `<div class="actions tags">${topic?tag(topics[t][1],topics[t][3]):''}${tag(['','基礎','進階','挑戰'][lv],['','teal','amber','rose'][lv])}<small>${src?[...new Set([...src].map(k=>sources[k][0]))].join('、')+' · 考點改寫':'延伸練習'}</small></div>`
}
function poolFor(f){
 return ids.filter(i=>{
  let [t,src,lv,q]=bank[i]
  return (f.track===''||t==f.track)&&(!f.company||[...src].some(k=>sources[k][0]===f.company))&&(!f.level||f.level==lv)&&(!f.source||src.includes(f.source))&&
  ({real:!!src,extra:!src,new:!state.log[i],wrong:!state.log[i]?.ok&&!!state.log[i],stars:state.stars.includes(i),notes:!!state.notes[i]}[f.mode]??true)
  &&(!f.search||[q,...bank[i].slice(4,10),topics[t][1],state.notes[i]].join(' ').toLowerCase().includes(f.search.toLowerCase().trim()))
 })
}
function star(i){let on=state.stars.includes(i);return btn('star:'+i,icon('Bookmark',20),'ib bookmark '+(on?'saved':''),on?'取消收藏':'收藏題目')}
function list(){
 const pool=poolFor(qfilter)
 $('#count').textContent=pool.length+' 題'
 $('[data-act="set"]').disabled=!pool.length
 $('#results').innerHTML=pool.length?`<div class="box">${pool.map(i=>`<div class="item qrow"><button data-act="one:${i}"><div>${meta(i)}<h3>${esc(bank[i][3])}</h3>${state.notes[i]?`<p>${icon('NotebookPen',14)} ${esc(state.notes[i].slice(0,95))}</p>`:''}</div></button><div class="actions">${state.log[i]?tag(state.log[i].ok?'已答對':'待複習',state.log[i].ok?'teal':'rose'):''}${btn('read:'+i,icon('BookOpenText',18),'ib','直接看詳解')}${star(i)}</div></div>`).join('')}</div>`:blank('目前沒有符合的題目',route()==='review'?'在題目旁點書籤收藏，或作答後記下想法。':'試試其他關鍵字，或清除篩選條件。','bank','查看所有題目')
}
function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quizPage(){
 const r=state.run
 return title('模擬測驗','自由搭配主題與公司，每題提交後可看詳解。計時模式會在倒數結束時結算。',go('oral',icon('MessagesSquare')+'90 秒口說練習','btn secondary'))+
 `${trackBar()}
 <div class="columns tight"><div class="box pad stack">
 ${r&&!r.end?`<div class="notice row">${r.label} 尚未完成 ${btn('continue','繼續作答','link')}</div>`:''}
 <h2>自訂測驗</h2><div class="formgrid">
 <label>練習主題${sel('track',[['','混合主題'],...topicList])}</label>
 <label>公司考點${sel('company',[['','所有公司與延伸題'],...companies.filter(n=>bank.some(b=>[...b[1]].some(k=>sources[k][0]===n))).map(n=>[n,n])])}</label>
 <label>選題範圍${sel('mode',[['all','全部題目'],['new','未作答'],['stars','我的收藏'],['wrong','待複習'],['real','考點改寫']])}</label>
 <label>難度${sel('level',[['','不限難度'],['1','基礎'],['2','進階'],['3','挑戰']])}</label>
 <label>題數${sel('limit',[5,10,15,20,30,60,bank.length].map(n=>[n,n+' 題']),10)}</label>
 <label>測驗時間${sel('timer',[[0,'不限時'],[5,'5 分鐘'],[10,'10 分鐘'],[20,'20 分鐘'],[30,'30 分鐘']],10)}</label></div>
 <div id="preview"></div>${btn('start',icon('Play',16)+'開始測驗','btn primary')}</div>
 <section class="box pad"><h2>最近紀錄</h2>${state.history.length?state.history.slice(0,8).map(h=>`<div class="row line"><div><b>${esc(h.name)}</b><p>${esc(h.day)}</p></div><strong>${h.hits} / ${h.total}</strong></div>`).join(''):'<p class="tip">完成一組測驗後，這裡會顯示最近八次的成績。</p>'}<hr>${go('review/wrong',icon('RotateCcw',16)+'複習錯題（'+wrong().length+'）')}</section></div>`
}
function previewQuiz(){
 for(let k of ['track','company','level','mode','limit','timer'])quizFilter[k]=$('#'+k).value
 let n=poolFor(quizFilter).length
 $('#preview').innerHTML=n?`<div class="notice">符合 ${n} 題，本次不重複抽取 ${Math.min(n,quizFilter.limit)} 題。</div>`:'<div class="notice">沒有符合的題目，請放寬條件。</div>'
 $('[data-act="start"]').disabled=!n
}
let pending
function launch(pool,label,time=0,back=location.hash.slice(1)||'home'){
 if(!pool.length)return toast('目前沒有可練習的題目')
 function begin(){
  const start=Date.now()
  state.run={ids:pool,answers:[],orders:pool.map(()=>shuffled([0,1,2,3])),index:0,start,deadline:time?start+time*60000:0,label,back,end:false}
  pick=null;save();navigate('run')
 }
 if(state.run&&!state.run.end){pending=begin;modal('開始另一組練習？',`<p>這會結束尚未完成的測驗。已提交的答題紀錄與筆記會保留。</p><div class="actions">${btn('replace','開始新練習','btn primary')}${btn('continue','繼續上次測驗','btn secondary')}</div>`)}
 else begin()
}
function finish(){
 let r=state.run
 if(r.end)return
 r.end=Date.now()
 const d=day(),hits=r.answers.filter(a=>a===0).length
 if(r.label==='每日挑戰'&&r.answers.length===r.ids.length)state.daily[d].challenge=true
 state.history.unshift({name:r.label,day:d,hits,total:r.ids.length});state.history.length=Math.min(state.history.length,20)
 save();render()
}
function submit(){
 let r=state.run
 if(!r||r.end||pick==null||r.answers.length>r.index)return
 if(r.deadline&&Date.now()>=r.deadline)return finish()
 let i=r.ids[r.index],l=state.log[i]??={count:0,hits:0}
 l.count++;l.ok=pick===0;l.hits+=Number(l.ok);l.last=day()
 const d=state.daily[day()]??={count:0}
 d.count++;r.answers.push(pick);pick=null
 save();render()
 if($('#explain'))$('#explain').scrollIntoView({behavior:'smooth',block:'nearest'})
}
function explain(i){
 let [,src,,,,,,,why,follow,ref,code]=bank[i]
 return `<div class="explain" id="explain"><h3>${icon('Lightbulb')}解題思路</h3><p>${esc(why)}</p>${code?`<pre><code>${esc(code)}</code></pre>`:''}<h3>${icon('MessagesSquare')}延伸追問</h3><p>${esc(follow)}</p>${relatedLab(i)}<div class="actions">${[...src].map(k=>ext(sources[k][3],sources[k][0]+' '+sources[k][2]+' 分享')).join('')}${refs[ref]?ext(refs[ref][1],refs[ref][0]):''}</div>
 <label>我的筆記<textarea data-note="${i}" rows="2" maxlength="5000" placeholder="寫下容易混淆的地方，會自動保存在這台裝置。">${esc(state.notes[i])}</textarea></label></div>`
}
function clockText(ms){const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function runPage(){
 const r=state.run
 if(!r)return blank('還沒開始測驗','選擇主題或公司來練習。','quiz','自訂測驗')
 let {ids:pool,index:x,orders,answers,deadline,label}=r,i=pool[x],q=bank[i],answered=x<answers.length
 if(r.end){
  let missed=pool.filter((id,j)=>answers[j]!==0),n=pool.length-missed.length
  return `<div class="narrow"><div class="box pad stack center">${ring(Math.round(n*100/pool.length),`<strong>${n}/${pool.length}</strong><span>答對題數</span>`)}<h1>${answers.length===pool.length?'練習完成！':'測驗已結束'}</h1><p>${label} · 用時 ${clockText(Math.min(r.end,deadline||Infinity)-r.start)} · 未答 ${pool.length-answers.length} 題</p><div class="actions">${missed.length?btn('retry','重練錯題與未答題','btn primary'):go('quiz','再練一組','btn primary')}${go(r.back==='run'?'home':r.back,'返回','btn secondary')}</div></div>
  ${postExam(r)}${section('逐題回顧')}${pool.map((id,j)=>`<details class="box"><summary>${tag(j>=answers.length?'未答':answers[j]===0?'正確':'答錯',answers[j]===0?'teal':'rose')} ${esc(bank[id][3])}</summary><div class="pad">${star(id)}${answers[j]>0?`<p>你的答案　${esc(bank[id][4+answers[j]])}</p>`:''}<p>正確答案　${esc(bank[id][4])}</p>${explain(id)}</div></details>`).join('')}</div>`
 }
 if(deadline)ticker=setInterval(()=>{
  const remaining=deadline-Date.now()
  if(remaining<=0){clearInterval(ticker);finish()}
  else if($('#clock'))$('#clock').textContent=clockText(remaining)
 },300)
 return `<div class="narrow"><div class="row session">${go(r.back,icon('ArrowLeft',17)+'稍後繼續')}<strong>${label}　${x+1} / ${pool.length}</strong>${deadline?`<span id="clock">${clockText(deadline-Date.now())}</span>`:btn('stop','結束測驗','link')}</div><div class="bar"><i style="width:${100*(x+1)/pool.length}%"></i></div>
 <article class="box pad question"><div class="row">${meta(i)}${star(i)}</div><h2>${esc(q[3])}</h2>
 <div class="stack options">${orders[x].map((a,k)=>`<button type="button" data-act="choose:${a}" aria-pressed="${(answered?answers[x]:pick)===a}" class="option ${answered?(a===0?'correct':a===answers[x]?'bad':''):a===pick?'chosen':''}" ${answered?'disabled':''}><b>${'ABCD'[k]}</b><span>${esc(q[4+a])}</span>${answered&&(a===0||answers[x]===a)?icon(a===0?'CircleCheck':'CircleX'):''}</button>`).join('')}</div>
 ${answered?`<h3 class="verdict ${answers[x]===0?'good':'error'}">${answers[x]===0?'答對了！':'答錯了，正解是 '+ 'ABCD'[orders[x].indexOf(0)]+'。已加入待複習。'}</h3>${explain(i)}`:''}
 <div class="row bottom"><small>快捷鍵 1 – 4 選擇，Enter 確認</small>${answered?btn('next',(x+1===pool.length?'查看結果':'下一題')+icon('ArrowRight',17),'btn primary'):`<button id="submit" data-act="submit" class="btn primary" ${pick==null?'disabled':''}>確認答案</button>`}</div></article></div>`
}
const statusList=['未追蹤','有興趣','已投遞','面試中','已錄取','已結束']
function jobsPage(){
 return title('職缺探索','依工作內容挑選準備方向。資料整理於 2026 年 12 月，職缺是否開放及申請條件以原站為準。')+
 `<div class="row modes"><div class="actions">${['','FW','DV','測試','設計'].map(k=>btn('job:'+k,k||'全部方向','tab '+(k===jobFilter?'current':''))).join('')}</div>${btn('tracked',icon('Bookmark',16)+'只看追蹤','tab '+(showJobs?'current':''))}</div>
 <div class="jobgrid">${jobs.map(([co,t,place,type,intro,prep,url,q,mirror],i)=>jobFilter&&jobFilter!==type||showJobs&&!state.jobs[i]?'':`<article class="box pad stack"><div class="row"><div class="actions">${tag(type,({FW:'blue',DV:'violet',測試:'teal',設計:'amber'})[type])}<b>${co}</b><small>${place}</small></div>${sel('status'+i,statusList.map((v,k)=>[k,v]),state.jobs[i]||0)}</div><h2>${t}</h2><p>${intro}</p><div class="notice"><b>面試前準備</b><p>${prep}</p></div><div class="actions">${ext(url,[2,3,6].includes(i)?'公司職缺':'職缺說明') }${mirror?ext(mirror,'1111 備查'):''}${ext('https://www.104.com.tw/jobs/search/?keyword='+encodeURIComponent(co+' '+['DRAM','SDET','SSD','SSD','驗證','Digital','SSD','NPU','FAE','嵌入式','晶片驗證','測試自動化'][i]),'104 搜尋')}${go('bank/'+q,'練習相關題')}</div></article>`).join('')||blank('沒有符合條件的職缺','從職缺右上角選擇進度，就能在這裡追蹤。','home','回到總覽')}</div>`
}
const checks=['第一行寫出目標職稱、產品領域與核心技術','用一個具體案例說明自己負責的工作','量化結果有比較基準，並已確認可以公開','履歷中的每個關鍵字都能舉出實作例子','104、LinkedIn 和附件的日期及職稱一致']
function resumePage(){
 return title('履歷工作室','依職缺調整每一段。草稿只存在此瀏覽器，匯出進度時不包含履歷或職缺原文。',btn('saveDraft',icon('Download',17)+'下載文字檔','btn secondary'))+
 `<div class="columns tight"><div class="box pad stack"><div class="row">${btn('loadDraft',icon('Upload',16)+'匯入履歷草稿','link')}<input id="draftFile" type="file" accept="application/json,.json" hidden>${btn('draftBundle','匯出兩個版本','link')}</div><div class="actions">${['104','LinkedIn'].map(k=>btn('platform:'+k,k==='104'?'104 中文履歷':k+' 英文履歷','tab '+(platform===k?'current':''))).join('')}</div>
 <p>中括號是待填提示。可直接貼入舊履歷進行比對，或載入範例後逐段修改。</p>
 ${templates.map(([p,t,h],i)=>p!==platform?'':`<div><div class="row"><label for="draft${i}">${t}</label><div class="actions">${btn('example:'+i,'載入範例','link')}${btn('copy:'+i,icon('Copy',14)+'複製','link')}</div></div><textarea id="draft${i}" data-draft="${i}" maxlength="12000" rows="${i%4===0?2:5}" placeholder="${esc(h)}">${esc(state.drafts[i])}</textarea></div>`).join('')}
 <div class="row">${ext(platform==='104'?'https://pda.104.com.tw/':'https://www.linkedin.com/in/me/','前往 '+platform)}${btn('clearDraft','清除此版本','link danger')}</div></div>
 <div class="stack"><section class="box pad stack"><h2>職缺關鍵字比對</h2><label>貼上職缺說明<textarea id="jd" rows="6" maxlength="25000" placeholder="例如：熟悉 C、Python，有 SSD 韌體測試經驗。">${esc(state.drafts.jd)}</textarea></label><div id="match"></div><small>只比對預設詞庫中的字詞。請只加入能用實例說明的技能，結果無法預測錄取率。</small></section>
 ${go('interview/'+platform,icon('MessagesSquare')+'從 '+platform+' 草稿練習面試追問','btn secondary')}
 <section class="box pad stack"><h2>投遞前檢查</h2>${checks.map((s,i)=>`<label class="check"><input type="checkbox" data-check="${i}" ${state.checks.includes(i)?'checked':''}>${s}</label>`).join('')}</section></div></div>`
}
const vocab=['C','C++','Python','Shell','CPU','AI Agent','Patch','Regression|回歸測試','Linux','Git','GitLab','SSD','NAND','NVMe','SATA','FTL','PCIe','RTOS','FreeRTOS','DMA','UART','SPI','I2C|I²C','SoC','FPGA','MCU','UVM','AXI','AMBA','SystemVerilog|System Verilog','Verilog','SVA','CDC','RTL','DRAM','DDR','CI/CD','API','Jenkins','VBA','Bash','Tcl','Perl','Firmware|韌體|FW','Embedded|嵌入式','Driver|驅動程式','Debug|除錯|debugging','Validation|驗證','Verification','Test|測試|Testing','Coverage|覆蓋率','Automation|自動化','Bring-up|bring up','Error injection|錯誤注入','NPI']
function matchJD(){
 const jd=$('#jd').value,draft=[...document.querySelectorAll('[data-draft]')].map(el=>el.value).join(' ')
 const has=(text,term)=>term.split('|').some(w=>/[^\x00-\x7F]/.test(w)?text.includes(w):new RegExp('(^|[^a-z0-9_+])'+w.replaceAll('+','\\+')+'(?![a-z0-9_+])','i').test(text))
 let words=vocab.filter(w=>has(jd,w)),missing=words.filter(w=>!has(draft,w))
 $('#match').innerHTML=words.length?`<b>本版提到 ${words.length-missing.length} / ${words.length} 個關鍵字</b><div class="actions tags">${words.map(w=>tag((missing.includes(w)?'未提及 · ':'✓ ')+w.split('|')[0],missing.includes(w)?'amber':'teal')).join('')}</div>`:'<p>貼入職缺後，這裡會顯示可比對的技能詞。</p>'
}
function download(file,data){
 const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}))
 a.href=u;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)
}
function modal(t,html){
 dlg.innerHTML=`<div class="row"><h2 id="dialogTitle">${t}</h2>${btn('close',icon('X'),'ib','關閉')}</div><div class="stack">${html}</div>`
 if(!dlg.open)dlg.showModal()
}
function settings(){
 modal('設定與資料備份',`<p>進度保存在當前瀏覽器，換裝置前請先匯出。清除瀏覽資料或使用無痕模式可能遺失紀錄。</p>
 <div class="notice">備份包含手寫程式草稿與自評、作答統計、筆記、收藏、準備計畫、職缺狀態和檢查清單。請自行保管。履歷草稿、職缺原文與進行中的測驗不會匯出。</div>
 <div class="actions">${btn('export',icon('Download',17)+'匯出進度','btn primary')}${btn('import',icon('Upload',17)+'匯入進度','btn secondary')}<input type="file" id="backup" hidden accept=".json,application/json"></div>
 <hr><div class="row">顯示模式 ${btn('theme',state.theme==='dark'?'切換為淺色':'切換為深色','link')}</div>
 <div class="row">資料來源與技術參考 ${go('sources','查看來源')}</div><hr>${btn('erase','清除本機所有資料','link danger')}`)
}
function confirmAction(t,s,fn){pending=fn;modal(t,`<p>${s}</p><div class="actions">${btn('replace','確認','btn primary')}${btn('close','取消','btn secondary')}</div>`)}
function readBackup(x){
 const isNum=(n,lim=1e7)=>Number.isInteger(n)&&n>=0&&n<=lim
 const dateOK=k=>/^\d{4}-\d{2}-\d{2}$/.test(k)
 const rec=(o,fn)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.entries(o).every(([k,v])=>fn(k,v))
 const arr=(a,len)=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(n=>isNum(n,len-1))
 const q=k=>ids.some(n=>String(n)===k)
 if(x.v!==1||!arr(x.stars,bank.length)||!arr(x.done,tasks.length)||!arr(x.checks,checks.length)||
 !rec(x.log,(k,v)=>q(k)&&isNum(v.count)&&isNum(v.hits,v.count)&&typeof v.ok==='boolean'&&dateOK(v.last))||
 !rec(x.notes,(k,v)=>q(k)&&typeof v==='string'&&v.length<=5000)||
 !rec(x.daily,(k,v)=>dateOK(k)&&isNum(v.count))||!rec(x.jobs,(k,v)=>jobs.some((_,i)=>k===String(i))&&isNum(v,5))||
 !Array.isArray(x.history)||x.history.length>20||!x.history.every(h=>dateOK(h.day)&&typeof h.name==='string'&&isNum(h.total,bank.length)&&isNum(h.hits,h.total)))throw Error()
 const {log,daily,notes,stars,done,checks:marked,jobs:statuses,history}=x
 const work=x.work??{}
 if(!rec(work,(k,v)=>drills.some(d=>String(d.id)===k)&&v&&typeof v.code==='string'&&v.code.length<=10000&&[0,1,2].includes(v.grade)))throw Error()
 return {log,daily,notes,stars,done,checks:marked,jobs:statuses,history,work}
}
function toggle(a,i){if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i);save()}
function updateQuery(){for(let k of ['track','company','level','search'])qfilter[k]=$('#'+k).value;list()}
document.addEventListener('input',e=>{
 let el=e.target,i=el.dataset.note
 if(i!=null){state.notes[i]=el.value;save()}
 else if(el.hasAttribute('data-draft')||el.id==='jd'){state.drafts[el.dataset.draft||'jd']=el.value;save();matchJD()}
 else if(el.id==='search')updateQuery()
})
document.addEventListener('change',async e=>{
 const el=e.target
 if(el.id==='draftFile'){
  try {
   if(!el.files[0])return
   if(el.files[0].size>500000)throw Error()
   const a=JSON.parse(await el.files[0].text())
   if(a.type!=='chipprep-resume-1'||!Array.isArray(a.fields)||a.fields.length!==8||a.fields.some(s=>typeof s!=='string'||s.length>12000))throw Error()
   confirmAction('匯入兩版履歷？','將取代 104 和 LinkedIn 的八個欄位。內容只儲存在此瀏覽器，不會上傳。',()=>{a.fields.forEach((s,i)=>state.drafts[i]=s);save();render();toast('已載入兩版履歷')})
  }catch{toast('請使用 ChipPrep 匯出的履歷 JSON 檔。')}finally{el.value=''}
 }else if(el.id==='backup'){
  try{
   const file=el.files[0];if(!file)return
   if(file.size>6000000)throw Error()
   let data=readBackup(JSON.parse(await file.text()))
   confirmAction('匯入進度？','將覆蓋此瀏覽器的練習、筆記與職缺進度，並關閉當前測驗。履歷草稿會保留。',()=>{Object.assign(state,data,{run:null});save();navigate('home');toast('匯入成功')})
  }catch{toast('無法讀取，請選擇 ChipPrep 匯出的 JSON 檔案。')}
 }else if(el.dataset.check!=null)toggle(state.checks,+el.dataset.check)
 else if(el.id.startsWith('status')){state.jobs[el.id.slice(6)]=+el.value;save();if(showJobs&&!+el.value)render();toast('已更新職缺進度')}
 else if(el.tagName==='SELECT'){if(route()==='quiz')previewQuiz();else if(['bank','review'].includes(route()))updateQuery()}
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]'),link=e.target.closest('a[href^="#"]')
 if(link){dlg.close();if(link.hash===location.hash){e.preventDefault();render()}return}
 if(!b||b.disabled)return
 const [action,k]=b.dataset.act.split(':'),i=Number(k),r=state.run
 switch(action){
 case 'speak':startOral();break
 case 'reveal':clearInterval(ticker);$('#rubric').hidden=false;bySpeech();break
 case 'daily': launch(shuffled(ids).sort((a,b)=>(state.log[a]?.count||0)-(state.log[b]?.count||0)).slice(0,5),'每日挑戰');break
 case 'task':toggle(state.done,i);{let y=scrollY;render();scrollTo(0,y)}break
 case 'theme':state.theme=state.theme==='dark'?'light':'dark';save();chrome();if(dlg.open)settings();break
 case 'settings':settings();break
 case 'close':dlg.close();if(['bank','review'].includes(route()))list();break
 case 'replace':dlg.close();pending?.();pending=null;break
 case 'continue':dlg.close();navigate('run');break
 case 'resetfilters':navigate(route());break
 case 'from':navigate('bank/'+k);break
 case 'mode':qfilter.mode=k;document.querySelectorAll('.modes .tab').forEach(t=>t.classList.toggle('current',t===b));list();break
 case 'star':toggle(state.stars,i);if(route()==='review')list();else b.outerHTML=star(i);toast(state.stars.includes(i)?'已加入收藏':'已取消收藏');break
 case 'read':modal('第 '+(i+1)+' 題 · 解題筆記',meta(i)+'<h3>'+esc(bank[i][3])+'</h3><p>正確答案　'+esc(bank[i][4])+'</p>'+explain(i)+btn('one:'+i,'練習這題','btn primary'));break
 case 'one':launch([i],'單題練習');break
 case 'set':launch(shuffled(poolFor(qfilter)),'題庫練習');break
 case 'start':launch(shuffled(poolFor(quizFilter)).slice(0,+quizFilter.limit),'模擬測驗',+quizFilter.timer);break
 case 'retry':launch(r.ids.filter((id,j)=>r.answers[j]!==0),'錯題重練',0,r.back);break
 case 'choose':pick=i;document.querySelectorAll('.option').forEach(o=>{o.classList.toggle('chosen',o===b);o.setAttribute('aria-pressed',o===b)});$('#submit').disabled=false;break
 case 'submit':submit();break
 case 'next':if(r.index+1===r.ids.length)finish();else{r.index++;pick=null;save();render()}break
 case 'stop':confirmAction('結束測驗？','未答的題目不計入個人答對率，可在結算頁重練。',finish);break
 case 'job':jobFilter=k;render();break
 case 'tracked':showJobs=!showJobs;render();break
 case 'platform':platform=k;render();break
 case 'copy':{let el=$('#draft'+i);if(!el.value)return toast('請先填入內容');try{await navigator.clipboard.writeText(el.value);toast('已複製')}catch{el.select();toast('已選取文字，請使用系統複製')}}break
 case 'example':{let el=$('#draft'+i),fn=()=>{el.value=templates[i][2];el.dispatchEvent(new Event('input',{bubbles:true}));el.focus()};if(el.value)confirmAction('載入範例？','目前這一欄的文字將被取代。',fn);else fn()}break
 case 'clearDraft':confirmAction('清除目前版本？','將移除這個平台的四個欄位，其他平台與職缺說明會保留。',()=>{templates.forEach(([p],i)=>{if(p===platform)delete state.drafts[i]});save();render()});break
 case 'loadDraft':$('#draftFile').click();break
 case 'draftBundle':download('resume-'+day()+'.json',JSON.stringify({type:'chipprep-resume-1',fields:templates.map((_,i)=>state.drafts[i]||'')}));break
 case 'saveDraft':{let s=templates.map(([p,t],i)=>p===platform&&state.drafts[i]?t+'\n'+state.drafts[i]:'').filter(Boolean).join('\n\n');if(!s)return toast('請先填入內容');download(platform+'-'+day()+'.txt','\ufeff'+s)}break
 case 'export':{const {drafts,run,theme,...data}=state;download('chipprep-'+day()+'.json',JSON.stringify(data))}break
 case 'import':$('#backup').click();break
 case 'erase':confirmAction('確定清除所有資料？','所有學習進度、筆記、投遞紀錄與履歷草稿都會移除，無法復原。',()=>{state=fresh();save();navigate('home')});break
 }
})
document.addEventListener('keydown',e=>{
 if(dlg.open||e.target.matches('input,textarea,select')||e.ctrlKey||e.altKey||e.metaKey||route()!=='run'||state.run?.end||e.repeat)return
 if(/^[1-4]$/.test(e.key)){e.preventDefault();document.querySelectorAll('.option')[+e.key-1]?.click()}
 if(e.key==='Enter'&&!e.target.closest('a,button:not(.option)')){e.preventDefault();($('#submit')||$('[data-act="next"]'))?.click()}
})
window.addEventListener('hashchange',render)
render()
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>toast('離線快取未啟用，仍可連線使用。'))
function oralPage(){
 let idx=/^[0-7]$/.test(sub())?Number(sub()):0,o=oral[idx]
 return title('90 秒口說練習','先看題目，大聲說完再對照要點。這裡只計時，不會開啟麥克風。',go('quiz','返回模擬測驗','btn secondary'))+
 `<div class="columns tight"><article class="box pad stack"><div class="row">${tag(o[0])}<b id="speechTime">1:30</b></div><h2>${esc(o[1])}</h2><div class="actions">${btn('speak',icon('Play',16)+'開始計時','btn primary')}${btn('reveal','對照回答要點','btn secondary')}</div>
 <div id="rubric" hidden><div class="stack"><div class="notice">${esc(o[2])}</div><h3>剛才有說清楚嗎？</h3>${o.slice(3,6).map(t=>`<label class="check"><input type="checkbox">${esc(t)}</label>`).join('')}<h3>延伸追問</h3><p>${esc(o[6])}</p>${go('oral/'+((idx+1)%oral.length),'下一題 '+icon('ArrowRight'))}</div></div></article>
 <div class="box pad stack"><h3>切換情境</h3>${oral.map((a,i)=>go('oral/'+i,(i+1)+'　'+a[0],idx===i?'link':'')).join('')}</div></div>`
}
function bySpeech(){$('[data-act="speak"]').textContent='重新計時';$('[data-act="reveal"]').disabled=true}
function startOral(){
 clearInterval(ticker)
 $('#rubric').hidden=true
 document.querySelectorAll('#rubric input').forEach(el=>el.checked=false)
 $('[data-act="reveal"]').disabled=false
 $('[data-act="speak"]').textContent='重新計時'
 $('#speechTime').textContent='1:30'
 let deadline=Date.now()+90000
 ticker=setInterval(()=>{
 const left=deadline-Date.now()
 $('#speechTime').textContent=clockText(left)
 if(left<=0){clearInterval(ticker);$('#rubric').hidden=false;bySpeech();toast('時間到，看看有哪些要點可以補充。')}
 },200)
}
