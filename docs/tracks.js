'use strict'
const tracks=[
 ['classic','0x10 專區','Braces','blue','16 個 C 語言考點'],
 ['ssd','SSD 專區','HardDrive','teal','7 章 · 50 題'],
 ['debug','韌體除錯','Activity','amber','情境推理與找 Bug'],
 ['interview','履歷追問','MessagesSquare','violet','從經歷練習口說'],
 ['mock','公司模擬考','Building2','rose','8 組職務試卷']
]
const trackTitles=Object.fromEntries(tracks.map(([id,t])=>[id,t]))
function trackBar(home=false){
 return `<div aria-label="專項練習" class="tracks box ${home?'trackHome':''}">${tracks.map(([id,t,ic,color,desc])=>go(id,`<span class="tile">${icon(ic,20)}</span><div><b>${t}</b>${home?`<small>${desc}</small>`:''}</div>`,'track '+color+(id===route()?' on':''))).join('')}</div>`
}
const numberTag=n=>String(n+1).padStart(2,'0')
const linkLab=i=>go('code/'+i,icon('CodeXml',16)+esc(drills[i].name))
function relatedLab(i){
 const classic=classicIds.indexOf(i),ch=ssdChapters.find(c=>c.ids.includes(i))
 if(classic>=0)return `<div class="actions">${go('classic','0x10 · '+classicLessons[classic][0])}${linkLab(classicLessons[classic][1])}${ext(refs[7][1],'經典原文')}</div>`
 if(ch)return `<div class="actions">${go('ssd/'+ssdChapters.indexOf(ch),ch.name)}${linkLab(ch.labs[0])}</div>`
 return ''
}
const actionTrack=(id,txt,cls='btn secondary')=>`<button type="button" class="${cls}" data-track="${id}">${txt}</button>`
function trackSummary(pool,group,labText){
 const n=attempted(pool),success=pool.filter(i=>state.log[i]?.ok).length
 const pending=pool.length-n,miss=n-success
 return `<section class="box pad module ${group==='ssd'?'teal':'blue'}"><div><div class="row"><h3>已作答 ${n} / ${pool.length}</h3><small>最近答對 ${success} 題</small></div><div class="bar"><i style="width:${n*100/pool.length}%"></i></div></div>
 <div class="actions">${pending?actionTrack('fresh','未作答 '+pending+' 題','link'):''}${miss?actionTrack('miss','錯題 '+miss+' 題','link'):''}${go('code/'+(group==='ssd'?'board':'classic'),icon('Pencil',16)+labText,'btn secondary')}</div></section>`
}
function quickStatus(i){return state.log[i]?tag(state.log[i].ok?'答對':'待複習',state.log[i].ok?'teal':'rose'):''}
function classicPage(){
 return trackBar()+title('韌體工程師的 0x10 個問題','把經典考點改寫成 16 題。每題附 C11 或平台假設、追問與相關手寫題。',actionTrack('full',icon('Play',16)+'開始 16 題','btn primary'))+
 trackSummary(classicIds,'classic','8 題手寫實作')+
 `<div class="actions trackRefs">${ext(refs[7][1],'Nigel Jones 原文')}${ext(refs[0][1],'C11 草案')}${ext(sources.Q[3],'群聯分享')}${ext(sources.U[3],'慧榮分享')}${go('guide','對照舊筆記')}</div>
 <div class="lessonGrid">${classicLessons.map(([name,lab],k)=>{
 const i=classicIds[k]
 return `<article class="box lesson"><div class="actions"><b class="seq">${numberTag(k)}</b><h3>${name}</h3>${quickStatus(i)}</div>
 <p>${esc(bank[i][3])}</p><div class="actions">${btn('one:'+i,'作答','btn secondary')}${btn('read:'+i,'詳解與追問','link')}${go('code/'+lab,icon('Pencil',15)+'手寫')}</div></article>`
 }).join('')}</div>`
}
const ioSteps=[
 ['提交命令','主機將命令放入 SQ，依 DMA 規則讓內容可見，再寫 SQ Tail Doorbell。控制器讀取命令及資料描述子。',133],
 ['查詢映射','假設資料不在快取。FTL 解析邏輯地址並查 L2P。若映射頁未命中，還要先讀取 metadata。',127],
 ['讀取媒體','控制器排程 NAND 讀取，執行 ECC 解碼。失敗時依策略重新感測，仍無法復原就回報錯誤。',142],
 ['回傳資料','成功時控制器透過 DMA 將資料傳到主機指定的緩衝區。使用 PRP 時，第一頁可有偏移，後續資料頁要對齊。',136],
 ['處理完成通知','控制器發布 CQE。主機檢查相位、以 SQID 與 CID 找到請求、檢查狀態並依平台規則同步資料，再更新 CQ Head。',135]
]
function ioPath(k){
 const [t,s,i]=ioSteps[k]
 return `<div class="ioFlow">${ioSteps.map(([name],idx)=>actionTrack('io:'+idx,numberTag(idx)+' '+name,'tab '+(k===idx?'current':''))).join('')}</div>
 <div class="notice" aria-live="polite"><b>${t}</b>　${s}　${btn('one:'+i,'試答這一步 →','link')}</div>`
}
function ssdPage(){
 const pool=byTopic(4)
 return trackBar()+title('SSD 韌體與驗證','從 NAND、FTL 到 NVMe，逐章練習設計取捨、錯誤復原與效能分析。',actionTrack('full',icon('Play',16)+'挑戰 50 題','btn primary'))+
 trackSummary(pool,'ssd','8 題 SSD 白板設計')+
 `<section class="box pad device"><div class="row"><h2>一筆 NVMe 讀取怎麼走？</h2>${ext(refs[12][1],'NVMe 規格')}</div><div id="ioPath">${ioPath(0)}</div></section>
 ${section('分章練習',go('bank/4','搜尋 50 題 '+icon('ArrowRight',16)))}
 ${ssdChapters.map(({name,summary,ids,labs},k)=>`<details class="box chapter" ${sub()===String(k)?'open':''}>
 <summary><span class="seq">${numberTag(k)}</span>${name}<small>已練 ${attempted(ids)} / ${ids.length}</small>${icon('ChevronDown')}</summary>
 <div class="chapterBody"><div class="row"><p>${summary}</p>${actionTrack('chapter:'+k,'練習 '+ids.length+' 題','btn primary')}</div>
 <div class="actions">${labs.map(linkLab).join('')}</div>
 ${ids.map(i=>`<div class="row caseQ">${btn('one:'+i,esc(bank[i][3]),'caseText')}<div class="actions">${quickStatus(i)}${btn('read:'+i,'詳解','link')}</div></div>`).join('')}</div></details>`).join('')}
 <div class="actions trackRefs">${ext(sources.V[3],'建興儲存面試分享')}${ext(sources.U[3],'慧榮面試分享')}${go('debug/4','練習讀取錯誤注入情境')}</div>`
}
// Packs mix topics explicitly reported for the named firm with general preparation.
const exams=[
 ['台積電','IT／測試開發','程式推理、測試與專案說明',[33,34,95,50,52,57,35,37,99,150],53,7,'tLS'],
 ['聯發科','韌體','位元、陣列與系統並行',[3,32,58,69,76,79,96,104,111,112],1,2,'mRP'],
 ['聯發科','數位 IC 驗證','AXI、CDC 與約束隨機',[20,23,25,26,27,82,83,85,90,92],37,6,'dIJ'],
 ['瑞昱','韌體','鏈結串列、中斷與排程',[10,11,12,30,31,70,71,77,105,110],13,1,'riEF'],
 ['瑞昱','數位驗證','C 佇列、DMA 與比對器',[73,80,81,14,28,29,36,89,92,93],44,6,'D'],
 ['群聯','SSD 韌體','位元、資料結構與 FTL',[0,2,8,63,64,72,97,101,125,129],14,5,'ABQ'],
 ['慧榮','SSD 韌體設計','指標、C 運算與 NAND',[0,1,4,8,60,61,107,116,141,142],70,4,'sHU'],
 ['建興儲存','SSD 韌體','SSD 效能、指標與 NVMe',[98,99,105,151,122,124,133,138,149,152],68,5,'TV']
]
function mobileMenu(label,labels,selected){
 return `<label class="mobileMenu">${label}<select id="switchTrack">${labels.map((t,i)=>`<option value="${i}" ${selected===i?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`
}
document.addEventListener('change',e=>{
 if(e.target.id==='switchTrack')navigate(route()+'/'+e.target.value)
})
function mockPage(){
 const i=validIndex(exams),[firm,role,desc,pool,lab,scenario,refsForExam]=exams[i]
 const mapped=pool.filter(q=>[...bank[q][1]].some(s=>sources[s][0]===firm)).length
 return trackBar()+title('公司模擬考','依公開分享的考點搭配自編延伸題。題數、時限與安排供練習，各部門的實際流程可能不同。')+
 mobileMenu('切換職務',exams.map(([f,r])=>f+' · '+r),i)+
 `<div class="columns tight switchable"><section class="box pad stack">
 <div class="actions">${tag('第一關 · 選擇題')}<small>10 題 · 15 分鐘</small></div><h2>${firm} · ${role}</h2><p>${desc}</p>
 <div class="notice">${mapped} 題取自這家公司的分享考點，另有 ${pool.length-mapped} 題跨公司或延伸練習。提交後可看詳解，計時期間離開頁面仍會倒數。</div>
 <div class="actions">${actionTrack('exam:'+i,icon('Play',16)+'開始模擬考','btn primary')}${state.run&&!state.run.end?btn('continue','繼續前次作答','link'):''}</div>
 <hr>${examExtras(i)}
 <hr><div class="actions">${[...refsForExam].map(s=>ext(sources[s][3],sources[s][1]+' '+sources[s][2])).join('')}</div></section>
 <aside class="box pad stack"><h3>切換職務</h3>${exams.map(([f,r],k)=>go('mock/'+k,f+' · '+r,k===i?'link':'')).join('')}</aside></div>`
}
function examExtras(i){
 const [,,,,lab,scenario]=exams[i]
 return `<h3>第二關 · 白板手寫</h3>${linkLab(lab)}<h3>第三關 · 90 秒技術追問</h3>${go('debug/'+scenario,cases[scenario][0]+' →')}<small>後兩關依解法與回答要點自評，分開練習，不計入選擇題分數。</small>`
}
function postExam(r){
 if(!/^mock(\/[0-7])?$/.test(r.back))return ''
 return `<section class="box stack pad device">${examExtras(+(r.back.split('/')[1]||0))}</section>`
}
function validIndex(arr){
 const n=Number(sub())
 return Number.isInteger(n)&&n>=0&&n<arr.length?n:0
}

// Cases reveal one observation before showing the reasoning and a falsifiable check.
const cases=[
 ['記憶體被改寫','接收封包時偶發設定值變動。剛好收滿 64 bytes 時機率最高。第一個該怎麼縮小範圍？','長度 63 時尾端哨兵正常，64 時相鄰的第一個 byte 變成 0。','先畫 buffer 邊界與鄰近物件，在測試環境固定資料，分別跑 63、64、65。對第一個被改寫的位置放 watchpoint，找出寫入指令。尾端加零是候選原因，還要排查 DMA 描述子長度。','釐清容量是否包含結尾','用哨兵或 watchpoint 找到寫入者','修正後確認拒絕路徑不留半筆資料','如果只在開最佳化時發生，怎麼取得較少擾動的證據？',76],
 ['兩把鎖造成停滯','升版時前景與背景任務都停止前進，CPU 卻很閒。如何區分 deadlock 和單次耗時很長？','任務 A 持有 map 等 log。任務 B 持有 log 等 map，兩次快照相同。','依 lock owner 和等待者畫 wait-for graph。閉環且雙方無逾時退路支持死結。統一 map 再 log 的取得順序或縮小臨界區，避免持鎖等待慢速 I/O。','畫出兩個等待方向','指出持鎖時不可等待的操作','刻意交錯取得鎖重跑','若只剩一個低優先權持鎖者，怎麼辨識 priority inversion？',19],
 ['Race condition 遺失事件','兩個工作各增加完成計數 1,000 次，最後偶爾只得到 1,997。加 volatile 仍出錯。如何定位？','兩個執行者都曾讀到 93，隨後各寫回 94。','用交錯順序說明遺失更新。C 執行緒非原子競爭本身是未定義行為。純計數可用適合平台的 atomic fetch-add，若還要一起發布資料，需另外設計同步或用鎖。','列出 read、modify、write','區分統計計數與資料發布','驗證高競爭及回捲','如果另一端改為 ISR，怎麼確認原子操作不會落到不安全的函式庫鎖？',64],
 ['DMA 看見舊資料','裝置已回報完成，CPU 卻讀到前一輪資料，關掉 cache 後現象消失。如何確認根因？','緩衝區是 streaming mapping，且會在多個 request 之間重用。','以 request ID 關聯提交和完成，確認描述子沒有過早重用。依方向檢查 map、交給 device、完成、同步回 CPU 與再交還的每個時點。一次只改一項，關閉 cache 也可能只是改變時序。','檢查方向與 ownership','區分 cache 維護與順序屏障','加入跨 cache line、重用與多佇列測試','若平台 coherent，哪些步驟還不能省？',65],
 ['讀取錯誤注入後資料正確','注入 NAND Read Error，Host 仍讀到正確資料。你如何證明韌體真的走過 Read Retry？','第一輪 host read 成功，但注入命中數是 0，裝置快取命中數增加了 1。','先做未注入對照，再依平台支援的方式確保目標確實走媒體讀取，追蹤重映射後的位置。核對同一 I/O 的命中次數、retry 軌跡、最終狀態和資料。另測耗盡所有復原路徑時的錯誤回報，最後清除注入。','排除 cache hit 與錯誤目標','區分 OS 重送及媒體重試','各做成功、失敗與清理後對照','如果有冗餘還原，重試耗盡時一定該對主機報錯嗎？',73],
 ['斷電重開讀到舊版本','GC 同時進行時，重開後同一 LBA 偶爾回到舊資料。如何區分快取政策與映射損壞？','新版用 FUA 且成功完成。GC 搬移紀錄裡來源世代比主機更新早一版。','重建主機完成點與持久化保證，確認沒有後續合法覆寫。比對搬移來源、提交時的 L2P 世代和復原挑選順序。在 GC 複製與發布間插入新寫入，檢查是否錯把舊頁發布成最新。','說明 FUA 的保證範圍','重現搬移與覆寫交錯','測試日誌截斷和重播','若搬移提交正確，怎麼檢查復原時是否只按實體頁號挑版本？',69],
 ['驗證平台偶發比對失敗','雙通道回應可以亂序，壓力測試偶發 scoreboard mismatch。換種子就消失，該先查哪裡？','不同通道曾同時送出相同 ID，checker 只用 ID 當索引。','保留失敗種子和交易日誌，查規格允許的順序範圍。依通道和 ID 建立索引，同鍵多筆若規定有序再用 FIFO。區分 monitor 取樣、模型錯誤及 DUT 問題。','找出唯一關聯鍵','檢查漏回、重回及殘留','故意注入錯誤確認 checker 能報錯','reset 時尚未完成的交易應清空、保留還是回傳取消？依什麼規格？',55],
 ['單一測站才失敗','同一版本只在一個測站出錯。如何設計交換實驗，避免太快認定是韌體問題？','換掉待測品仍失敗，但換到另一個測站就正常。兩站的電源和測試套件版本不同。','建立裝置與測站的交叉表，固定輸入與版本。逐項替換線材、供電或軟體，保留時間戳和實測值。若懷疑電源，對齊電壓軌與重置事件，不能只憑站別下結論。','保留原始失敗條件','每次只換一項變因','量化修正前後分母與回歸範圍','若失敗只在特定板號和某個站別的組合出現，下一步怎麼做？',57]
]
function oralCard([name,q,clue,answer,a,b,c,follow,lab],next){
 return `<article class="box pad stack voice"><div class="row">${tag(name)}<b id="speechTime">1:30</b></div><h2>${esc(q)}</h2>
 ${clue?`<details><summary>再看一條現場線索</summary><p>${esc(clue)}</p></details>`:''}
 <div class="actions">${btn('speak',icon('Play',16)+'開始計時','btn primary')}${btn('reveal','對照回答要點','btn secondary')}</div>
 <div id="rubric" hidden><div class="stack"><div class="notice">${esc(answer)}</div><h3>回答自評</h3>${[a,b,c].map(t=>`<label class="check"><input type="checkbox">${esc(t)}</label>`).join('')}<h3>主管追問</h3><p>${esc(follow)}</p>
 <div class="actions">${next}${linkLab(lab)}</div></div></div></article>`
}
function debugPage(){
 const k=validIndex(cases)
 return trackBar()+title('韌體除錯情境','先說假設和驗證方法，卡住再看線索。90 秒計時只在本機運作，不開啟麥克風。',go('code/bugs',icon('CodeXml')+'看程式找 Bug','btn secondary'))+
 mobileMenu('切換情境',cases.map(([t])=>t),k)+
 `<div class="columns tight switchable">${oralCard(cases[k],go('debug/'+((k+1)%cases.length),'下一個情境 →'))}<aside class="box pad stack"><h3>8 個除錯情境</h3>
 ${cases.map(([name],i)=>go('debug/'+i,numberTag(i)+'　'+name,i===k?'link':'')).join('')}</aside></div>
 ${section('看程式找 Bug',go('code/bugs','全部 4 題 →'))}<div class="box">${drills.filter(d=>d.broken).map(d=>go('code/'+d.id,esc(d.name)+icon('ChevronRight',16),'item')).join('')}</div>`
}
// Only match locally against user-provided text. No text is put into URLs or sent to a server.
const prompts=[
 [/fault|error.inject|錯誤注入|故障注入|注錯/i,'錯誤注入','你在哪一層注入錯誤？如何排除測試未命中卻顯示通過？','交代目標與手段，描述如何串起注入、復原和資料比對，最後說明超過復原能力的案例。','注入範圍','命中證據','負向與清理測試','若注入功能本身有錯，你會怎麼做獨立驗證？',73],
 [/aging|老化|壓力測試|burn.in/i,'長時間測試','一輪老化測試跑幾十小時才失敗一次，你怎麼讓其他人重現？','用一次真實的失敗時間線說明資料版本、種子、配置與失敗前後的 trace。說清楚縮短重現時間時保留了哪些條件。','固定工作負載','縮小重現範圍','記錄修正前後樣本量','固定種子仍無法重現時，你會先查什麼？',59],
 [/pmic|npi|電源|量產|測站/i,'量產與硬體協作','哪一個量測讓你把問題從韌體縮小到板級或測站？','用一個有對照組的案例交代症狀、交換實驗、儀器時間線及自己如何和硬體團隊確認。避免公開內部料號或限制值。','跨站或跨板對照','你親手驗證的環節','量產回歸判準','如果硬體團隊無法重現，你會交付哪些最少資訊？',57],
 [/vendor.specific|custom command|自訂指令|自定義指令|客製.*指令/i,'自訂命令','如何避免測試命令收到異常長度或錯誤版本時破壞裝置狀態？','從介面契約切入，交代版本、長度檢查、狀態限制及回傳碼。用模擬參數說明越界、重送和逾時後如何清理。','長度與權限檢查','重送語意','錯誤後狀態','如何讓舊版工具遇到新版格式時明確失敗？',76],
 [/ssd|nand|flash|ftl|nvme|快閃|儲存/i,'SSD 專案','挑一筆你實際處理過的讀寫，從主機到 NAND 說明你負責哪一段。','先畫命令、映射、媒體操作、完成四個位置，標記自己負責的模組。補一個最難定位的錯誤及你用來排除其他層的證據。','分清介面與媒體','界定個人貢獻','能追溯一筆 I/O','同一個 LBA 被重寫時，原本的測試還能打到相同實體頁嗎？',68],
 [/systemverilog|uvm|rtl|sva|cdc|verification|數位驗證/i,'數位驗證','挑一個協定規則，如何由規格一路推到 stimulus、checker 和 coverage？','描述合法與非法刺激，建立獨立的預期模型。舉例說明如何讓 checker 故意失敗，並解釋覆蓋率剩餘缺口。','獨立預測','反例驗證','覆蓋缺口','若 coverage 已滿仍漏掉一種錯誤，可能是哪裡有盲點？',45],
 [/python|automation|自動化|script|腳本/i,'自動化','自動化後省下多少人工時間？如何確認它沒有把失敗誤判為通過？','用真實基準描述原流程及瓶頸。區分機器運行時間與人工操作時間，再談錯誤碼、缺漏日誌及已知失敗樣本的驗證。','基準和單位','失敗樣本','可重現的比較','若每天重跑失敗案例直到成功，報表會有什麼偏差？',57],
 [/firmware|韌體|嵌入式|rtos|interrupt|中斷|\bFW\b/i,'韌體設計','說一個你設計的非同步流程。中斷和背景任務如何交接資料？','交代生產者、消費者、緩衝區生命週期與滿載政策。用最慢消費速度估算容量，再說如何驗證沒有遺失或重複處理。','執行上下文','所有權與同步','滿載時的策略','若事件速率突然加倍，哪個計數器會最先反映問題？',19],
 [/\d[\d.,]*\s*(%|％|倍|ms|秒|小時|件|次|hours?|minutes?)/i,'量化成果','你在履歷列出的數字是如何量測的？若改變樣本範圍，結論仍成立嗎？','交代分子、分母、觀測期間和排除條件。區分團隊成果與自己完成的部分。沒有確認過的數字不要估成精確值。','量測定義','同條件比較','個人貢獻','如果只准留一個指標，會選哪個反映使用者體驗？',58]
]
const generalPrompt=[null,'專案經歷','挑一項最能代表你的成果。當時有哪些限制？你做了哪個影響結果的決定？','依序說明目標、個人責任、考慮過的方案及驗證結果。若是團隊工作，要明確指出自己交付的部分。','背景與目標','替代方案','成效及限制','現在重做，會先改哪一步？',57]
function draftFor(p){return templates.map(([platform],i)=>platform===p?state.drafts[i]||'':'').filter(Boolean).join('\n')}
function interviewPage(){
 const p=['104','LinkedIn'].includes(sub())?sub():''
 return trackBar()+title('履歷反向出題','貼上去識別化的經歷，或載入本機草稿。依關鍵字挑選追問，輸入框內容不會另存或上傳。',go('resume','履歷工作室','btn secondary'))+
 `<div class="box pad stack"><div class="actions">${['104','LinkedIn'].map(n=>actionTrack('load:'+n,'載入 '+n,'link')).join('')}${actionTrack('load:example','試用 SSD 範例','link')}${actionTrack('load:clear','清空','link')}</div>
 <textarea maxlength="50000" id="experience" rows="3" aria-label="履歷經歷" placeholder="例如，開發 NAND 錯誤注入與 aging 自動化測試。">${esc(p?draftFor(p):'')}</textarea></div>
 <div id="dynamicPrompts" class="columns tight device"></div>`
}
function interviewPrompts(idx=0){
 clearInterval(ticker)
 const lines=$('#experience').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
 const matched=prompts.filter(([pattern])=>lines.some(line=>pattern.test(line)))
 const pool=matched.concat([generalPrompt]),[pattern,name,q,why,a,b,c,follow,lab]=pool[idx]
 const line=lines.find(l=>!pattern||pattern.test(l))
 const excerpt=line?line.slice(0,170)+(line.length>170?'…':''):''
 $('#dynamicPrompts').innerHTML=`<div class="stack">${excerpt?`<div class="notice"><b>履歷摘句</b>　${esc(excerpt)}</div>`:''}
 ${oralCard([name,q,'',why,a,b,c,follow,lab],pool.length>1?actionTrack('prompt:'+((idx+1)%pool.length),'下一題 →','link'):'')}</div>
 <aside class="box pad stack"><h3>符合 ${matched.length} 個主題</h3><small>${matched.length?'另附一題通用專案題。':'先練通用題，或載入含 SSD、驗證等關鍵字的經歷。'} 計時 90 秒，無錄音。</small>
 ${pool.map(([,t],k)=>actionTrack('prompt:'+k,numberTag(k)+'　'+t,k===idx?'link':'promptLink')).join('')}</aside>`
}
document.addEventListener('input',e=>{if(e.target.id==='experience')interviewPrompts()})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-track]')
 if(!b)return
 const [action,arg]=b.dataset.track.split(':'),i=Number(arg)
 const isSSD=route()==='ssd'
 switch(action){
 case 'full':case 'fresh':case 'miss':{
  const pool=(isSSD?byTopic(4):classicIds).filter(q=>action==='full'||(action==='fresh'?!state.log[q]:state.log[q]?.ok===false))
  launch(isSSD?shuffled(pool):pool,(isSSD?'SSD':'0x10')+' 專題練習')
  break}
 case 'chapter':launch(shuffled(ssdChapters[i].ids),'SSD · '+ssdChapters[i].name);break
 case 'io':$('#ioPath').innerHTML=ioPath(i);break
 case 'exam':{
  const [firm,role,,pool]=exams[i]
  launch(shuffled(pool),firm+' · '+role,15,'mock/'+i);break}
 case 'prompt':interviewPrompts(i);break
 case 'load':{
  const text=arg==='clear'?'':arg==='example'?'負責 SSD 韌體與 NAND 錯誤注入，檢查 Read Retry 路徑。\n用 Python 建立 aging 自動化測試，協助 NPI 測站定位異常。':draftFor(arg)
  if(!text&&arg!=='clear')return toast('這個版本尚無草稿，可先貼上經歷或試用範例。')
  $('#experience').value=text
  interviewPrompts()
  break}
 }
})
