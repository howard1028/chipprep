const jobs=[
['聯發科','DRAM 韌體設計工程師','新竹','FW','Memory IP 驅動與 IC 驗證、bring-up 及韌體整合。','用 C 或 Python 說明一段硬體初始化流程。準備時序圖，示範如何從第一筆異常讀值定位問題。','https://careers.mediatek.com/zh-tw/jobs/MTK120250611003',1],
['台積電','IT TSID · SDET','新竹／台中／台南','測試','軟體自動測試框架、測試計畫與 CI/CD。此職務偏軟體品質工程。','用 Python 做一個 API 回歸測試專案，展示失敗報告、重試規則和 CI 設定。若只有硬體測試經驗，優先補這段。','https://careers.tsmc.com/careers/JobDetail?jobId=4997',5,'https://www.1111.com.tw/job/130298858/'],
['慧榮','SSD 韌體設計工程師','竹北','FW','SSD 控制器韌體、FTL、客製化與客戶問題處理。','畫出一次寫入及讀回路徑。練習解釋映射更新、錯誤處理與斷電復原，區分參與過及只讀過的模組。','https://www.104.com.tw/company/18rhl2hc',4],
['瑞昱','SSD 軟體與測試自動化','新竹','測試','從 SSD 測試腳本、量產工具與自動化系統等關鍵字搜尋。','用公開的模擬資料製作測試紀錄分析工具，按版本、測項和錯誤類型統計失敗率，附重現步驟。','https://www.104.com.tw/company/aexwm9k',4],
['聯發科','CPU 數位設計驗證工程師','新竹','DV','約束隨機驗證、功能覆蓋率、低功耗與問題分析。','先做 FIFO testbench，補 SystemVerilog、UVM 與 assertion。準備一個重現缺陷的 seed、波形和修正前後的回歸結果。','https://careers.mediatek.com/zh-tw/jobs/MTK120250314002',2],
['台積電','Digital Design and Automation Engineer','新竹','設計','SoC、3DIC 數位電路與 CAD 流程開發，涵蓋測試晶片。','這條路偏向設計與自動化。先做一份 RTL 到綜合與時序分析的練習，展示工具腳本和報告解析。','https://careers.tsmc.com/careers/JobDetail?jobId=532',2,'https://www.1111.com.tw/job/130225246/'],
['群聯','SSD 控制器韌體','台灣職缺','FW','在台灣招募入口找 SSD Firmware、FTL、驗證或系統整合。','限時練位元與指標題，再以真實案例說明測試如何區分 NAND、控制器和主機端的問題。','https://www.phison.com/zh-tw/careers/',0],
['聯發科','NPU 數位 IC 驗證工程師','新竹','DV','AI 處理器與周邊 IP 驗證、測試環境及效能分析。','畫 AXI 讀寫交易，對 DMA 傳輸設計 backpressure、跨邊界及錯誤回應的測試矩陣。','https://careers.mediatek.com/zh-tw/jobs/MTK120160906002',2],
['聯發科','韌體 FAE 工程師','竹北','FW','客戶技術支援、公板韌體與 IC 功能驗證，需留意出差和年資條件。','準備一次跨團隊除錯案例，分別用中文和英文說明問題、短期處置、根因和如何確認結案。','https://careers.mediatek.com/zh-tw/jobs/MTK120260108005',5],
['聯發科','嵌入式系統軟體工程師','竹北','FW','WLAN Driver、韌體與 HIF。職缺要求 C、RTOS、Linux 核心與驅動程式能力。','先實作簡單環形佇列，解釋 ISR 和工作執行緒如何交換資料，再確認自己的無線協定與驅動實作經驗。','https://careers.mediatek.com/zh-tw/jobs/MTK120200408001',1],
['聯發科','晶片驗證軟體整合工程師','新竹','測試','CPU 實機驗證、測試工具與修補程式整合。職缺提到碩士、應屆或一至兩年相關經驗，需能閱讀並修改既有程式。','練習把韌體紀錄、暫存器快照和測試結果整理成同一條時間線。準備一次修改、整合與回歸測試的實際例子。','https://careers.mediatek.com/zh-tw/jobs/MTK120260817003',1],
['聯發科','軟體工程師 · 測試自動化','台北','測試','軟體驗證平台、IC 與驅動整合、AI 輔助測試分析。要求兩年以上經驗，列出 Python、C、腳本與 AI 技術。','用不含公司資料的測試紀錄展示自動分類、回歸報告與錯誤重現。先說清楚規則式基準，再比較 AI 分類的誤判率。','https://careers.mediatek.com/zh-tw/jobs/MTK120260824002',4]
]
const tasks=[
 ['選兩個目標職缺','各找出三個必要技能，分成「能舉例」和「待補強」。','jobs'],
 ['完成 C 語言基礎題','練遮罩、指標及陣列，用紙筆重算每一步。','bank/0'],
 ['手寫兩題白板題','不看詳解寫反轉字串與串列插入，驗算空輸入。','bank/3'],
 ['整理一段除錯經驗','用背景、假說、實驗和結果口述一段回答。','oral/4'],
 ['複習中斷與同步','畫出 ISR、佇列、消費者之間的事件順序。','bank/1'],
 ['畫出 SSD 讀寫路徑','補上錯誤注入位置與復原後的預期結果。','bank/4'],
 ['第一次計時模考','選 10 題、限時 10 分鐘。把最不熟的兩題加進收藏。','quiz'],
 ['練習時序與 CDC','畫 setup、hold 與跨時脈的握手圖。','bank/2'],
 ['規劃一個驗證作品','用 FIFO 寫五個測試案例，列出刺激、觀察點與通過條件。','bank/2'],
 ['修改 104 中文履歷','用職缺關鍵字檢查摘要。工作經歷補上能驗證的成果。','resume'],
 ['修改 LinkedIn 英文版','更新 Headline 和 About，檢查中英文經歷日期一致。','resume'],
 ['練習技術簡報','準備三頁簡報，依序說明背景、取捨和結果。','oral/5'],
 ['只重練錯題','關掉詳解，再次口述每個錯誤選項的問題。','review/wrong'],
 ['模考與投遞','再做一次限時測驗，選兩個符合條件的職缺，記錄投遞進度。','jobs']
]
const templates=[
 ['104','希望職稱','韌體工程師 / Firmware Engineer 或 韌體驗證工程師 / Firmware Validation Engineer'],
 ['104','個人簡介','我專注於【產品或模組】，使用【工具】負責【工作範圍】。曾針對【具體問題】，透過【實驗或修改】達成【可公開的結果】。希望投入【職缺方向】。'],
 ['104','工作經歷','• 開發【功能】，涵蓋【介面或流程】，以【測試方式】驗證結果。\n• 針對【故障現象】，以【對照實驗】找出【問題】，協同【團隊】完成【成果】。'],
 ['104','自我推薦信','您好，我想應徵【職缺】。過去在【領域】負責【模組】，曾運用【技能】解決【問題】。貴團隊的【職務需求】與這段經驗相關，期待有機會分享實作和驗證細節。謝謝您。'],
 ['LinkedIn','Headline','[Role] | [Domain] | [Two or three skills you have used]'],
 ['LinkedIn','About','I work on [product or module], focusing on [area]. In one project, I used [method] to isolate [issue] and worked with [team] to [outcome].\n\nI am interested in [target role], especially [specific engineering problem].'],
 ['LinkedIn','Experience','• Developed [feature] for [product] and verified [behavior] using [method].\n• Investigated [failure] with [team], isolated [cause] and confirmed [measurable result].'],
 ['LinkedIn','Skills','[Primary programming language], [Hardware or software domain], [Testing method], [Tools used in practice]']
]
const oral=[
 ['專案簡報','請用 90 秒介紹一個你最熟的專案。若拿掉你的貢獻，結果會有什麼不同？','先說使用者碰到的問題和限制。選一個你做的決策，解釋當時另一個可行方案及放棄它的理由。最後交代怎麼驗收，哪些部分由同事完成。','能說清楚一個自己的決策','有比較替代方案','用結果或驗收方法收尾','如果只有一半時間，你會先保留哪個測試？'],
 ['SSD 韌體','請在白板上畫出從主機寫入到安全回報完成的流程。若中途斷電，怎麼知道重開後看到的是正確版本？','從命令解析、資料暫存、實體配置和 NAND program 畫到映射提交。標清楚快取策略和持久化條件。用舊頁 P1、新頁 P2 追蹤中斷點，確保復原時不會指到不完整資料。','先確認快取與持久化語意','畫出資料與映射兩條路徑','至少說出兩個斷電切點','若主機在 GC 搬移中覆寫同一個 LBA 呢？'],
 ['韌體驗證','如果有一個可模擬讀取錯誤的測試介面，你如何證明韌體真的執行了復原流程？','先跑不注入的對照組，再固定資料、地址與版本。單次故障應重試並讀回正確資料，持續故障應在規定次數後回報錯誤。同時核對觸發計數、狀態碼和資料，測完還原設定。','包含無故障的基準','分開暫時與永久故障','說明能證明路徑命中的觀測點','什麼現象會讓你懷疑測試本身失效？'],
 ['數位 IC 驗證','給你一個允許同拍讀寫的同步 FIFO。從規格到收斂，你要如何安排驗證？','先問深度、reset、滿且同時讀寫的優先序。用 queue 做 reference model，只在交易被接受時更新。用 assertion 檢查旗標和順序，交叉覆蓋 occupancy、讀寫與重置。針對未命中情境查約束或補定向測試。','釐清滿、空和同拍行為','描述參考模型更新時機','交代功能覆蓋與缺口處理','若改為非同步 FIFO，哪些時序假設會失效？'],
 ['系統除錯','新版本只在冷開機偶發失敗。韌體、電源與測站三組都在等待結論，你要怎麼帶大家縮小範圍？','凍結版本和測試條件，標記冷暖開機與失敗分母。以相同樣品交叉版本和站點，把電源穩定時間、reset 解除和第一筆通訊對齊。先驗證第一個分歧，再跑重複測試確認修正。','提出至少兩個可驗證的假說','設計能排除干擾的對照','交代如何結案與避免回歸','如果加延遲後症狀消失，如何證明真正根因？'],
 ['台積電 · 技術面','請說明你的論文解決什麼問題、為何需要那個方法，以及它在哪種條件下反而沒有優勢。','先用小例子畫出輸入、限制與目標。比較一個簡單基準與你的方法，控制相同負載。解釋一張圖或反例，說出效能與成本的取捨，再連回目標職務。','說清楚研究動機和問題定義','有公平的基準與評估指標','能承認限制並提出後續實驗','如果資料分布或平台改變，哪些結論仍然成立？'],
 ['台積電 · 測試開發','一項自動測試在 CI 偶爾失敗，本機卻穩定。你會先取得哪些證據？','保留第一個失敗的輸入、種子、環境版本、相依服務及時間線。比較平行與串行、隔離與共用資料。若只有平行失敗，檢查共用狀態。修正後用原始案例和多次回歸驗證。','保留原始失敗紀錄','一次改一個條件','說明如何驗證與追蹤不穩定率','什麼條件下可以暫時隔離會失敗的測項？'],
 ['英文面試','Tell me about a time you helped two teams resolve a technical issue. What did you do personally?','用四句英文建立骨架。The issue affected … / My responsibility was … / I compared … and worked with … / We verified the fix by … 。保留一個具體動作和一項驗收條件，避免說出未公開的產品細節。','使用 I 交代個人行動','使用 we 說明共同成果','說出驗證方式','What would you do differently if the same symptom appeared again?']
]
