'use strict'
const langTitle={C:'C',SV:'SystemVerilog',Python:'Python'}
const labIcon={C:'Braces',SV:'Activity',Python:'Terminal'}
const matchedTopics=new Set([0,1,2,5,7,9,11,12,13,14,15,16,17,18,19,20,21,22,23,24,36,37,39,44,53,54])
const stages=['未自評','待重寫','已掌握']
const emptyFilters=()=>({group:'',lang:'',difficulty:'',firm:'',stage:'',text:'',source:''})
let opts=emptyFilters(),sequence=[],lastCode=0,deadlineCode=0
try {
 const f=JSON.parse(sessionStorage.getItem('chipprep:filters'))
 if(f&&Object.keys(opts).every(k=>typeof f[k]==='string')&&(!f.source||Object.hasOwn(sources,f.source)))opts=f
}catch{}
function crossLinks(){
 return `<div class="row cross">${go('classic','0x10 專區')}${go('ssd','SSD 專區')}${go('code',icon('CodeXml')+'手寫實作 · '+drills.length+' 題') }${go('guide',icon('BookOpenText',16)+'常見舊解法檢查')}</div>`
}
function labBtn(key,text,cls='btn secondary'){return `<button class="${cls}" type="button" data-lab="${key}">${text}</button>`}
function companyNames(src){return [...new Set([...src].map(k=>sources[k][0]))].join('、')}
function codeMeta(d){
 const g=state.work[d.id]?.grade||0
 return `<div class="actions tags">${tag(langTitle[d.lang],d.lang==='SV'?'violet':d.lang==='C'?'blue':'teal')}${tag(['','基礎','進階','挑戰'][d.level],['','teal','amber','rose'][d.level])}${g?tag(stages[g],g===1?'rose':'teal'):state.work[d.id]?.code?tag('有草稿','sky'):''}</div>`
}
function codeFilter(d){
 const w=state.work[d.id]
 return (!opts.group||d.group===opts.group)&&(!opts.lang||d.lang===opts.lang)&&(!opts.difficulty||d.level==opts.difficulty)&&(!opts.firm||[...d.src].some(k=>sources[k][0]===opts.firm))&&(!opts.source||d.src.includes(opts.source))&&(!opts.stage||(opts.stage==='draft'?!!w?.code:opts.stage==='new'?!w?.code&&!w?.grade:w?.grade==opts.stage))&&
 (!opts.text||[d.name,d.prompt,d.example,companyNames(d.src),d.code,d.why,d.alt,langTitle[d.lang]].join(' ').toLowerCase().includes(opts.text.toLowerCase().trim()))
}
function listDrills(){
 try {sessionStorage.setItem('chipprep:filters',JSON.stringify(opts))}catch{}
 const pool=drills.filter(codeFilter)
 sequence=pool.map(d=>d.id)
 $('#labCount').textContent=pool.length+' 題'
 $('#problems').innerHTML=pool.length?pool.map(d=>go('code/'+d.id,`<div><div class="actions">${codeMeta(d)}<small>${d.src?companyNames(d.src)+(matchedTopics.has(d.id)?' · 題型改寫':' · 考點延伸'):'延伸練習'}</small></div><h3>${esc(d.name)}</h3><p>${esc(d.prompt)}</p></div>${icon('ChevronRight')}`,'item drill')).join(''):blank('沒有符合的手寫題','可以放寬條件，或清除篩選。','code','查看全部')
 $('[data-lab="random"]').disabled=!pool.length
 $('[data-lab="print"]').disabled=!pool.length
}
function workbench(){
 const arg=sub()
 if(/^\d+$/.test(arg)&&drills[+arg]){
   if(!sequence.length)sequence=drills.filter(codeFilter).map(d=>d.id)
   return exercise(drills[+arg])
 }
 if(['classic','board','bugs'].includes(arg))opts={...emptyFilters(),group:arg}
 else if(/^s[A-Za-z]$/.test(arg)&&sources[arg[1]])opts={...emptyFilters(),source:arg[1]}
 else if(arg!=='list')opts=emptyFilters()
 const counts=drills.filter(d=>state.work[d.id]?.grade===2).length
 return title('手寫程式',`${drills.length} 題實作 · 已掌握 ${counts} 題。先獨立寫，再對照解法、邊界測試和取捨。`,`<div class="actions">${labBtn('print',icon('FileText',17)+'列印練習紙')}${labBtn('random',icon('RefreshCw',17)+'隨機一題','btn primary')}</div>`)+
 `<div class="grid pathways">${Object.entries(langTitle).map(([lang,t],i)=>{
 let a=drills.filter(d=>d.lang===lang)
 return labBtn('lang:'+lang,`<span class="tile">${icon(i===2?'SquareTerminal':labIcon[lang],23)}</span><div><b>${t}</b><small>${['位元、指標、串列','RTL、SVA、驗證環境','自動化、演算法'][i]}</small></div><strong>${a.length}</strong>`,'box path '+['blue','violet','teal'][i]+(opts.lang===lang?' selected':''))
 }).join('')}</div>
 <div class="actions labGroups">${[['','所有手寫題'],['classic','0x10 實作'],['board','SSD 白板設計'],['bugs','看程式找 Bug']].map(([g,n])=>go('code'+(g?'/'+g:''),n,'tab '+(opts.group===g?'current':''))).join('')}${go('debug','韌體除錯情境 '+icon('ArrowRight',15))}</div>
 <div class="box filters labFilters"><label class="search">${icon('Search')}<input id="labQuery" type="search" placeholder="搜尋佇列、CDC、bit…" aria-label="搜尋手寫題" value="${esc(opts.text)}"></label>
 ${sel('lang',[['','所有語言'],...Object.entries(langTitle)],opts.lang)}${sel('firm',[['','所有公司'],...companies.filter(n=>drills.some(d=>[...d.src].some(k=>sources[k][0]===n))).map(c=>[c,c])],opts.firm)}${sel('difficulty',[['','所有難度'],['1','基礎'],['2','進階'],['3','挑戰']],opts.difficulty)}
 ${sel('stage',[['','所有進度'],['new','未練習'],['draft','有草稿'],['1','待重寫'],['2','已掌握']],opts.stage)}
 ${labBtn('clear','重設','link')}</div>
 ${opts.source?`<div class="notice">${sources[opts.source].slice(0,3).join(' · ')}　${go('code','取消來源篩選')}</div>`:''}
 <div class="row section"><b id="labCount"></b>${go('guide','常見舊解法檢查 '+icon('ArrowRight',16))}</div>
 <div id="problems" class="box"></div>`
}
function startText(d){
 let code=d.code
 if(d.lang==='C'){
 if(d.src==='G')return '#define MAX2(a,b) /* TODO */\nstatic inline int imax(int a, int b) {\n    // TODO\n}'
 // Keep shared type declarations in the header.
 return [...[...code.matchAll(/^(?!#)([A-Za-z][^{};]*?\([^{};]*?\))\s*\{/gm)].map(m=>m[1]+' {\n    // TODO\n}')].join('\n')
 }
 if(d.lang==='Python')return code.split('\n').find(l=>l.startsWith('def '))+'\n    pass'
 const head=code.slice(0,code.indexOf(';')+1)
 return head+'\n  // TODO\nend'+head.split(' ')[0]
}
function downloadCode(d,answer,other=false){
 const body=other?d.other:answer?d.code:($('#editor').value||startText(d))
 const text=d.lang==='C'?cFile(d,body):d.lang==='Python'?body+'\n\n'+d.test:body
 download('practice-'+(d.id+1)+(other?'-alternative':answer?'-answer':'-draft')+'.'+({C:'c',SV:'sv',Python:'py'})[d.lang],text+'\n')
}
function exercise(d){
 if(!sequence.includes(d.id))sequence=drills.map(x=>x.id)
 lastCode=d.id
 const next=sequence[(sequence.indexOf(d.id)+1)%sequence.length],w=state.work[d.id]
 const defs=d.lang==='C'?cHeader.split('\n').slice(5).filter(s=>{const t=s.split(' ').at(-1).slice(0,-1);return new RegExp('\\b'+t+'\\b').test(d.code)||(t==='Node'&&d.code.includes('Queue *'))}).join('\n'):''
 return `<div class="row session">${go('code/list',icon('ArrowLeft',16)+'手寫題庫')}<small>第 ${d.id+1} 題 / ${drills.length}</small>${sequence.length>1?go('code/'+next,'下一題 '+icon('ArrowRight',16)):go('code','所有題目')}</div>
 <div class="workgrid"><article class="box pad stack problem">${codeMeta(d)}<h2>${esc(d.name)}</h2><p>${esc(d.prompt)}</p>
 ${d.group?go(d.group==='board'?'ssd':d.group==='classic'?'classic':'debug',icon('ArrowLeft',15)+({board:'SSD 專區',classic:'0x10 專區',bugs:'韌體除錯'})[d.group]):''}
 ${d.broken?`<div><h3>待修正的程式</h3><pre>${esc(d.broken)}</pre></div>`:''}
 ${defs?`<pre>${esc(defs)}</pre>`:''}<div class="notice"><b>範例與邊界</b><p>${esc(d.example)}</p></div>
 <details><summary>提示</summary><p>${esc(d.why.split('。')[0])}。</p></details>
 ${d.src?`<div class="sourceLinks"><small>${matchedTopics.has(d.id)?'分享提過相近題型，規格與測資為自編':'依分享主題延伸的自編題，非原題'}</small>${[...d.src].map(k=>`<div>${ext(sources[k][3],sources[k][0]+' · '+sources[k][2])}<p>${esc(sources[k][4])}</p></div>`).join('')}</div>`:'<small>自主延伸練習，沒有指定公司來源。</small>'}
 </article><div class="stack"><section class="box bench">
 <div class="row"><b>${icon('CodeXml',19)}　${langTitle[d.lang]}</b><div class="actions"><span id="countdown"></span>${labBtn('time','計時 15 分','link')}</div></div>
 <textarea id="editor" maxlength="10000" spellcheck="false" autocorrect="off" autocapitalize="off" aria-label="程式草稿" placeholder="在這裡寫下解法，也可以先用紙筆作答。">${esc(w?.code??startText(d))}</textarea>
 <div class="row"><small id="autosave">${w?.code?'已儲存草稿':'此裝置自動儲存'}</small><div class="actions">${labBtn('starter','重設','link')}${labBtn('draft','下載草稿','link')}</div></div>
 </section><small>草稿不會上傳或在網頁執行。C 和 Python 下載檔包含範例測試。請用下方參考答案自評。</small>
 ${labBtn('answer',icon('BookOpenText',18)+'查看解法與測試','btn primary')}
 <article id="answer" hidden class="box pad"><div class="stack"><div class="row"><h3>參考解法</h3>${labBtn('file','下載解答','link')}</div>
 <pre><code>${esc(d.code)}</code></pre><p>${esc(d.why)}</p>
 <div class="notice"><b>另一種思路與取捨</b><p>${esc(d.alt)}</p></div>${d.other?`<div class="row"><h3>第二種解法</h3>${labBtn('alternate','下載解法二','link')}</div><pre><code>${esc(d.other)}</code></pre>`:''}<h3>${d.lang==='SV'?'波形與測試建議':'自我測試'}</h3>
 ${d.lang==='SV'?`<p>${esc(d.test)}</p>`:`<pre>${d.fixture?esc(d.fixture)+'\n\n':''}${esc(d.test.replaceAll(';',';\n'))}</pre>`}
 <small>${d.lang==='SV'?'已通過語法和語意檢查。未執行波形模擬。':'參考解答已通過所列測試。請再想一個可能推翻解法的輸入。'}</small>
 <hr><h3>能不看答案重寫，並解釋邊界嗎？</h3><div class="actions">${labBtn('grade:1','待重寫') }${labBtn('grade:2','已掌握','btn primary')}${sequence.length>1?go('code/'+next,'下一題 →'):go('code','所有題目')}</div><small id="rating">${stages[w?.grade||0]}</small>
 </div></article></div></div>`
}
function initBench(){
 deadlineCode=0
 if($('#problems'))listDrills()
}
function saveCode(){
 const d=state.work[lastCode]??={grade:0,code:''}
 d.code=$('#editor').value
 save()
 $('#autosave').textContent=safe?'已儲存在此裝置':'無法儲存，請下載草稿'
}
document.addEventListener('input',e=>{
 if(e.target.id==='editor')saveCode()
 if(e.target.id==='labQuery'){opts.text=e.target.value;listDrills()}
})
document.addEventListener('change',e=>{
 if(!$('#problems')||e.target.tagName!=='SELECT')return
 opts[e.target.id]=e.target.value
 document.querySelectorAll('.path').forEach(b=>b.classList.toggle('selected',b.dataset.lab==='lang:'+opts.lang))
 listDrills()
})
document.addEventListener('keydown',e=>{
 if(e.target.id==='editor'&&e.key==='Tab'&&!e.shiftKey&&!e.ctrlKey&&!e.altKey){
  e.preventDefault()
  const el=e.target
  el.setRangeText('    ',el.selectionStart,el.selectionEnd,'end')
  saveCode()
 }
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-lab]')
 if(!b)return
 const [act,val]=b.dataset.lab.split(':'),d=drills[lastCode]
 switch(act){
 case 'lang':$('#lang').value=opts.lang===val?'':val;$('#lang').dispatchEvent(new Event('change',{bubbles:true}));break
 case 'print':preparePaper();window.print();break
 case 'random':navigate('code/'+shuffled(sequence)[0]);break
 case 'clear':navigate('code');break
 case 'answer':{
   const a=$('#answer')
   a.hidden=!a.hidden
   b.textContent=a.hidden?'查看解法與測試':'收起參考解法'
   if(!a.hidden)a.scrollIntoView({block:'start'})
   break}
 case 'grade':saveCode();state.work[lastCode].grade=+val;save();$('#rating').textContent='目前自評 · '+stages[+val];toast('已標記為'+stages[+val]);break
 case 'draft':case 'file':case 'alternate':downloadCode(d,act==='file',act==='alternate');break
 case 'starter':confirmAction('還原題目骨架？','這會取代本題草稿，其他題目不受影響。',()=>{$('#editor').value=startText(d);saveCode()});break
 case 'time':
   clearInterval(ticker)
   if(deadlineCode){deadlineCode=0;$('#countdown').textContent='';b.textContent='計時 15 分';break}
   deadlineCode=Date.now()+900000
   b.textContent='停止計時';$('#countdown').textContent='15:00'
   ticker=setInterval(()=>{
    const left=deadlineCode-Date.now()
    $('#countdown').textContent=clockText(left)
    if(left<=0){clearInterval(ticker);deadlineCode=0;b.textContent='重新計時';toast('時間到！草稿已保留，對照解法再試一次。')}
   },300);break
 }
})
const updates=[
 ['volatile|揮發|原子性','volatile 能保證跨核心同步','要修正','保留必要的可觀察存取，無法讓讀改寫不可分割，也沒有建立 acquire/release。一般共享資料要選鎖或適當的原子操作，MMIO 要用平台規定的 accessor。','兩個核心都讀到 5，再分別寫 6，計數只多一次。','https://kernel.org/doc/html/v6.6/process/volatile-considered-harmful.html',31],
 ['bitwise|shift|移位|位移|位元|1<<','移到第 31 位直接用 1 << 31','要修正','在 32-bit int 的 C11 環境，結果不能以該 signed 型別表示。用 UINT32_C(1) 起算並檢查 k < 32，不能把 CPU 遮罩移位量的行為當作語言保證。','測 k=0、31、32；清除時再測原值已經為零。',refs[0][1],0],
 ['macro|#define|MAX\\(|MIN\\(|巨集','MAX 巨集加括號就沒有風險','要修正','括號可固定優先序，無法避免同一個參數被重複求值。以純運算練巨集，含副作用時改用型別明確的函式。','比較 MAX(i++, 1) 和 imax(i++, 1) 對 i 的影響。',refs[0][1],7],
 ['sizeof|padding|alignment|struct|對齊','固定背誦結構大小和指標寬度','先確認平台','先列 ABI、成員大小和對齊、尾端填充與編譯器選項。用 sizeof、_Alignof、offsetof 驗證推算。封包格式另須處理端序及未對齊地址。','換一個 ABI，再比較 long、指標和 struct 的大小。',refs[0][1],6],
 ['strcpy|strncpy|memcpy|memmove|字串複製','換成 strncpy 就會自動結尾','要修正','來源長度不小於指定長度時，不保證寫入 NUL。先定義是否允許截斷和回傳規則。若搬移同一緩衝區內重疊資料，另用 memmove。','目的容量分別為 0、1、剛好等於來源長度，再加一。',refs[0][1],10],
 ['pointer|指標|\\+\\+p|p\\+\\+|postfix','指標遞增與解參考','仍值得練','2026 年慧榮的公開摘要仍提到前置、後置遞增。先依優先序解析，再說明指標或物件何時改變。同一運算式內未定序地讀寫同一變數，不能硬算唯一輸出。','分別試 *p++、*++p、(*p)++，畫出 p 的地址和指向的值。',sources.H[3],8],
 ['linked list|linkedlist|鏈結|串列|queue|佇列','串列插入、反轉與佇列','仍值得練','2026 年群聯仍有鏈結佇列分享。從空表與最後一筆開始推理，再練二級指標、哨兵、head/tail 一致性和記憶體所有權。','最後一筆出隊之後，能否安全地再入隊？',sources.A[3],14],
 ['ISR|interrupt|中斷|FreeRTOS','ISR 能直接沿用任務 API','先確認平台','需要確認中斷上下文是否允許呼叫、可否阻塞、優先權上限與移植層規定。以 FreeRTOS 為例，考慮對應的 FromISR 版本及返回時是否要切換。','當佇列已滿，如何保留遺失計數？','https://www.freertos.org/media/2018/161204_Mastering_the_FreeRTOS_Real_Time_Kernel-A_Hands-On_Tutorial_Guide.pdf',19],
 ['DMA|cache|快取','DMA 完成代表 CPU 直接讀就好','先確認平台','完成中斷或輪詢只表示裝置端狀態。再依映射類別、方向與平台保證處理 cache ownership、sync 和排序。','區分 coherent 與 streaming DMA 映射，再畫出交還所有權的時點。',refs[6][1],54],
 ['CDC|跨時脈|synchronizer|metastability|亞穩','跨域一律串兩顆 DFF','要修正','單一慢變電平才是常見適用情境。短脈衝可能被整個漏掉，多位元獨立同步也不保證同時到達。依吞吐與反壓能力選握手或非同步 FIFO。','來源可否停下等回覆？若不行，如何規劃緩衝深度？',refs[4][1],41],
 ['gray|fifo|格雷','Gray 指標本身就能解決 CDC','要修正','反射 Gray 的相鄰值只改一位，但還要暫存、同步並約束跨域的路徑偏差。目的端可能略過某些值。滿空旗標會保守解除。','固定 16 格，推導為何滿判斷反轉最高兩個 Gray 位。',refs[4][1],40],
 ['valid|ready|axi|握手','只在 VALID 變高時檢查 READY','要修正','每個取樣邊緣 VALID 與 READY 同時為 1 就有一筆傳輸。連續高可以連續成交，等待期間則要保持 VALID 和資料。','寫出停滯 assertion，並確保有測過真的停滯再恢復。',refs[2][1],45],
 ['coverage|scoreboard|UVM|覆蓋','覆蓋率高就足以確認功能','要修正','程式碼與功能覆蓋率告訴你哪些情境曾發生。是否正確要靠獨立預測、scoreboard、assertion 和測試結束時的未完成交易檢查。','故意交換兩筆資料，驗證 checker 是否報錯。',refs[3][1],43],
 ['constraint|randomize|隨機|SystemVerilog','DV 準備到 Verilog 語法就夠了','建議補強','2026 年聯發科的公開分享有隨機約束。先定義合法刺激、解釋分布，再測失敗情況與覆蓋缺口。並練習用腳本重現失敗。','刻意讓約束衝突，檢查求解失敗時測試平台的處理。',sources.J[3],46]
]
updates.push(
 ['ftl|l2p|p2l|映射|mapping','GC 複製結束就能直接改寫 L2P','要修正','複製開始後主機可能已改寫同一邏輯頁。提交時必須在同步保護下重新檢查來源位置與世代，避免舊資料重新變成可見版本。','設計頁號相同但世代已不同的反例。',refs[10][1],69],
 ['nvme|fua|flush|斷電|掉電','Write 回報成功就一定能撐過斷電','先確認平台','先確認易失性快取、FUA、Flush 的範圍及完成順序。持久化與原子性是不同的保證。','畫出兩次覆寫，中間有 Flush，最後一次未要求持久化。',refs[13][1],74],
 ['nvme|prp|頁面偏移','PRP2 永遠是第二頁的地址','要修正','傳輸扣除第一頁剩餘空間後，若還需要兩頁以上，PRP2 會指向 PRP List。','4 KiB 的頁面、偏移 3 KiB，比較傳 4 KiB 與 8 KiB。',refs[12][1],75],
 ['nand|ecc|retry|錯誤注入|fault.injection|error.injection','主機最後讀對就代表 Read Retry 驗證成功','要修正','先確認在哪一層注入、是否真正命中目標，再關聯媒體重試、主機重送與最終資料。','加一組完全沒有擊中注入條件的陰性對照。',refs[16][1],73],
 ['ssd|waf|垃圾回收|wear.leveling|寫入放大','回收時永遠選有效頁最少的區塊','先確認平台','在同容量、都可回收、只看即時搬移成本的假設下合適。實務可能加入磨耗、延遲和各池最低保留空間。','讓最佳候選正被其他命令占用，檢查回收器是否跳過。',refs[11][1],72],
 ['static|重入|reentrant','函式裡的 static 會自動隔離每台裝置','要修正','區塊內名稱的可見範圍有限，但同一個函式的多次呼叫共享該物件。若裝置需要個別狀態，交給呼叫者維護並傳入。','交錯呼叫 A、B 兩台裝置，確認其中一台成功不會清掉另一台的連續錯誤。',refs[0][1],64]
)
function guidePage(){return title('常見舊解法檢查','以 C11、平台文件與近年公開分享為基準。比對時先確認語言、硬體假設與職務。',go('code','返回手寫題庫','btn secondary'))+
 `<section class="box pad stack"><h2>對照自己的筆記</h2><p>貼上文字或讀入單一 Markdown、CSV、TXT 檔。只在本頁找關鍵字，不會儲存、上傳或自動判定原文對錯。下方列出的是常見說法，並非你的原句。</p>
 <textarea id="oldNotes" aria-label="舊筆記" rows="4" placeholder="例如 volatile、FIFO、sizeof 或 linked list"></textarea>
 <div class="row"><input id="noteFile" type="file" accept=".md,.csv,.txt"><button id="clearNote" class="link">清空</button></div></section>
 ${section('觀念與練習','<small id="guideTotal">共 '+updates.length+' 項</small>')}
 <div id="guides">${updates.map(([_,name,status,body,ex,url,id],i)=>`<article class="box pad guide" data-idx="${i}"><div class="actions">${tag(status,status==='要修正'?'rose':status==='仍值得練'?'teal':'amber')}<h3>${esc(name)}</h3></div><p>${esc(body)}</p><p><b>再想一步　</b>${esc(ex)}</p><div class="actions">${ext(url,'查證來源')}${go('code/'+id,esc(drills[id].name)+' →')}</div></article>`).join('')}</div>`}
function findNotes(){
 const val=$('#oldNotes').value.trim()
 let count=0
 for(const el of document.querySelectorAll('.guide')){
   const hit=!val||new RegExp(updates[+el.dataset.idx][0],'i').test(val)
   el.hidden=!hit
   count+=Number(hit)
 }
 $('#guideTotal').textContent=count?'找到 '+count+' 項':'沒有符合的關鍵字，可清空查看全部'
}
document.addEventListener('input',e=>{if(e.target.id==='oldNotes')findNotes()})
document.addEventListener('click',e=>{if(e.target.id==='clearNote'){$('#oldNotes').value='';$('#noteFile').value='';findNotes()}})
document.addEventListener('change',async e=>{
 if(e.target.id!=='noteFile')return
 const f=e.target.files[0];if(!f)return
 if(f.size>2e6||!/\.(md|csv|txt)$/i.test(f.name))return toast('請選擇 2 MB 內的文字檔。')
 try {const t=await f.text(); if($('#oldNotes')){$('#oldNotes').value=t;findNotes()}}catch{toast('無法讀取檔案，請貼上筆記文字。')}
})
function preparePaper(){
 $('#paper')?.remove()
 const div=document.createElement('div')
 div.id='paper'
 div.innerHTML=sequence.map((id,index)=>{
  const d=drills[id],num=String(id+1).padStart(2,'0')
  const defs=d.lang==='C'?cHeader.split('\n').slice(5).filter(s=>{const t=s.split(' ').at(-1).slice(0,-1);return new RegExp('\\b'+t+'\\b').test(d.code)||(t==='Node'&&d.code.includes('Queue *'))}).join('\n'):''
  const scaffold=[defs,d.broken||startText(d).replaceAll(/ \{\n    \/\/ TODO\n\}/g,';').replaceAll(/  \/\/ TODO\nend\w+/g,'').trim()].filter(Boolean).join('\n')
  return `<article><div class="row"><b>ChipPrep　/　手寫面試練習</b><span>${langTitle[d.lang]}　·　${['','基礎','進階','挑戰'][d.level]}　·　${num}</span></div>
   <h1>${esc(d.name)}</h1><p>${esc(d.prompt)}</p>
   <pre>${esc(scaffold)}</pre>
   <p><b>測試案例　</b>${esc(d.example)}</p>
   <div class="row"><b>解題區</b><span>日期　___________　　 用時　_______ 分</span></div>
   <div class="paperGrid"></div>
   <div class="row"><span>□ 說明假設　　□ 驗算邊界　　□ 比較另一解法</span><a href="https://howard1028.github.io/chipprep/#code/${id}">查看第 ${num} 題詳解 ↗</a></div>
   <div class="row"><small>${esc(companyNames(d.src)||'自主練習')}　·　${d.src&&matchedTopics.has(d.id)?'題型改寫':'延伸練習'}</small><small>${index+1} / ${sequence.length}</small></div>
   </article>`
 }).join('')
 document.body.append(div)
}
window.addEventListener('afterprint',()=>$('#paper')?.remove())
