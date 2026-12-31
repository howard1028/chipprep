'use strict'
// Sources describe interview topics. Specifications, tests and solutions below are original.
const itw=id=>'https://interview.tw/i/'+id
Object.assign(sources,{
 A:['群聯','韌體工程師','2026.03',gj('69a54e6e7200fb6e54a0167f'),'紙筆考點涵蓋位元操作、無號回捲、結構對齊、用鏈結串列實作佇列及中斷。'],
 B:['群聯','SSD 韌體設計','2023.07',gj('64c33b79ea4e510012ed0513'),'線上實作包括端序、單一位元、三色排序和尋找串列中點。'],
 C:['聯發科','驗證工程師','2025.04',gj('67f5395984aec9ddd8916fbb'),'驗證職也出現 C 排序與 Verilog 計數器變化題，另談到快取與物件導向。'],
 D:['瑞昱','數位驗證工程師','2025.12',gj('692e412de042fb6760f353d0'),'白板用 C 實作佇列讀寫，討論加法器驗證、DMA 完成通知及 SystemVerilog virtual。'],
 E:['瑞昱','藍牙韌體設計','2025.01',gj('677ca68750a2b9a73f014abd'),'白板串列插入，另外追問排程、上下文切換、互斥與死結。'],
 F:['瑞昱','藍牙韌體工程師','2023.11',gj('6543cc674d98a0815d8cda5c'),'手寫雙向環狀鏈結串列的插入及刪除。'],
 G:['聯詠','韌體應用工程師','2025.09',gj('68b70b46e9e65a4c25c085eb'),'C 改錯與 MAX、MIN 巨集實作。'],
 H:['慧榮','SSD 韌體設計','2026.04',itw('69db34c8d66b6eb227017554'),'公開摘要提到指標前置、後置遞增與簡單演算法。'],
 I:['聯發科','數位 IC 驗證','2026.08',itw('6a81425a9c9436d0dd0a8a0c'),'公開摘要提到紅綠燈白板設計、跨時脈握手、非同步 FIFO 與時序。'],
 J:['聯發科','數位 IC 驗證','2026.11',itw('6af1621fb6870095f50ce132'),'公開摘要提到 SystemVerilog 隨機約束。'],
 K:['達發','數位 IC 設計／驗證','2025.02',gj('67a1b9e02d1a7ca9f78be288'),'分享涵蓋 FIFO 驗證規劃、故障覆蓋、固定型故障和 Linux。'],
 L:['台積電','IT 工程師','2023.10',gj('652e749424da14203594e6b9'),'軟體職的線上測驗分享包含子字串條件、圖的連通性與 BST 計數。這組題用來準備軟體與測試開發。'],
 M:['四零四科技','軟體研發','2024.07',gj('6683b1db9412ebacfce185aa'),'限時手寫 C，涵蓋字串複製、串列尾插和反轉、環形緩衝區容量、位元及最大值。'],
 N:['其陽','BMC 韌體工程師','2024.10',gj('671df478a420c218ccd44ecf'),'筆試包含遞迴加總、反轉陣列、串列建立和記憶體配置。'],
 O:['原相','軟韌體工程師','2025.07',gj('688907366d376260dcbb8ed8'),'分享者建議練習 C 位元與鏈結佇列實作。'],
 P:['聯發科','軟韌體研發','日期未確認',itw('5f5b3ce6f10f5973c9543fd2'),'公開摘要提到最大連續子陣列和與串列排序。'],
 Q:['群聯','韌體設計工程師','2026.04',gj('69f1f48756a47618edadf32b'),'面試者提到傳統 0x10 韌體考點、字串和指標應用。'],
 R:['聯發科','軟韌體工程師','2026.05',gj('69f88d298bc65a5b5ef4c27c'),'投影片之後有 C 與作業系統白板題，會追問專題合作與個人貢獻。'],
 S:['台積電','IT 工程師','2026.02',gj('6985b82c9fe3708ec3dd075c'),'分享提及線上測驗與現場白板題，沒有公開題幹。'],
 T:['建興儲存','SSD 韌體設計','2025.09',gj('68cac5e2f30af496d3c58a03'),'有 C 程式、位元操作及 SSD 觀念，並針對自介細問。']
})
const drills=[]
function addDrill(lang,src,level,name,prompt,example,why,alt,code,test){
 const id=drills.length
 drills.push({id,lang,src,level,name,prompt,example,why,alt,code,test})
}
addDrill("C",
  "ABMO",
  1,
  "讀取與修改任一位元",
  "完成 bitop(x,k,op)，最低位為 0。op 依序為 '?' 讀、'+' 設、'-' 清、'!' 翻。非法 op 或 k ≥ 32 原值返回。",
  "bitop(8,3,'?') → 1；bitop(8,3,'!') → 0；k=32 保持原值。",
  "先檢查 k，再建遮罩。讀取時須正規化為 0 或 1。清除採 AND 搭配反相，重複清除仍應相同。固定字長下時間、空間都是 O(1)。",
  "可拆成四個 static inline 函式，讓呼叫端語意更明確。用位元欄位有實作相依的排列問題。",
  `uint32_t bitop(uint32_t x, unsigned k, char op) {
    if (k >= 32) return x;
    uint32_t mask = UINT32_C(1) << k;
    switch (op) {
        case '?': return !!(x & mask);
        case '+': return x | mask;
        case '-': return x & ~mask;
        case '!': return x ^ mask;
        default: return x;
    }
}`,
  "assert(bitop(8,3,'?')==1 && !bitop(8,3,'!') && bitop(1,32,'+')==1 && bitop(1,31,'+')==0x80000001u && bitop(9,3,'-')==1);")
addDrill("C",
  "m",
  2,
  "交換兩個指定位元",
  "在 uint32_t 內交換 i、j 位。索引非法則原值返回。不可呼叫其他函式。",
  "swap_pair(9,0,2) → 12；相同索引與相同位元值不變。",
  "先右移取最低位，再 XOR 看兩位是否相異。相異才需要同時翻轉。一次形成遮罩，避免讀到第一次修改後的值。O(1)。",
  "也可先保存兩位，清除兩個槽位後交叉 OR 回去。這種寫法比較容易延伸成兩段等寬欄位交換。",
  `uint32_t swap_pair(uint32_t x, unsigned i, unsigned j) {
    if (i >= 32 || j >= 32) return x;
    uint32_t d = ((x >> i) ^ (x >> j)) & 1u;
    return x ^ ((d << i) | (d << j));
}`,
  "assert(swap_pair(9,0,2)==12 && swap_pair(9,0,0)==9 && swap_pair(9,32,0)==9 && swap_pair(1,0,31)==0x80000000u);")
addDrill("C",
  "ps",
  2,
  "以遮罩向下對齊",
  "align_down(x,a) 只接受非零的 2 次冪對齊量，否則回傳 x。不能用除法。",
  "(63,16) → 48；(7,0) 與 (7,3) → 7。",
  "a 只有一個 1 時，a-1 正好是需要清掉的低位遮罩。先擋掉零，否則檢查冪次的慣用式會誤判。O(1)。",
  "若支援任意非零 a，用 x - x % a。向上對齊則要另外處理 x + a - 1 的溢位。",
  `uint32_t align_down(uint32_t x, uint32_t a) {
    if (!a || (a & (a-1))) return x;
    return x & ~(a-1);
}`,
  "assert(align_down(63,16)==48 && align_down(7,0)==7 && align_down(7,3)==7 && align_down(0xffffffffu,1)==0xffffffffu);")
addDrill("C",
  "An",
  2,
  "更新連續欄位",
  "寫入從 lo 起的 w 位，捨去 v 多出的高位，其餘位不變。空欄位或越界時保持 x。處理 w=32。",
  "field(0xFF,2,3,0) → 0xE3；(0,0,32,42) → 42。",
  "以 w > 32-lo 驗證長度，避免 lo+w 溢位。先用全 1 右移得到 w 位遮罩，清掉目的欄後合併低 w 位。O(1)。",
  "另一解為 x ^ ((x ^ (v << lo)) & mask)。前提是位移合法，且目標為普通變數，不能直接套在 W1C 暫存器。",
  `uint32_t field(uint32_t x, unsigned lo, unsigned w, uint32_t v) {
    if (lo >= 32 || !w || w > 32-lo) return x;
    uint32_t low = UINT32_MAX >> (32-w);
    uint32_t mask = low << lo;
    return (x & ~mask) | ((v & low) << lo);
}`,
  "assert(field(255,2,3,0)==227 && field(0,0,32,42)==42 && field(3,31,2,9)==3 && field(0,4,2,7)==48);")
addDrill("C",
  "OT",
  1,
  "計算設為 1 的位元數",
  "不用函式庫，計算 uint32_t 中有幾個 1。希望迴圈次數只等於答案。",
  "0 → 0；0xA0 → 2；UINT32_MAX → 32。",
  "x-1 使最低 1 變成 0，右邊全變成 1，與原值 AND 只會消掉一位。每圈少一個 1，時間 O(設定位數)，空間 O(1)。",
  "固定掃 32 位容易推導最壞時間。編譯器內建 popcount 能否變成單一指令，須看目標架構。",
  `unsigned count_ones(uint32_t x) {
    unsigned n = 0;
    while (x) { x &= x-1; ++n; }
    return n;
}`,
  "assert(count_ones(0)==0 && count_ones(160)==2 && count_ones(UINT32_MAX)==32);")
addDrill("C",
  "B",
  1,
  "觀察主機端序",
  "在 8-bit byte 的平台，透過 0x01020304 記憶體表示判斷小端或大端。回傳 1、0，混合排列傳 -1。",
  "低位址開始為 04 03 02 01 → 1；01 02 03 04 → 0。",
  "用 unsigned char 指標讀物件表示，不會引入較嚴格的對齊要求。逐一檢查所有 byte 才能排除混合順序。O(1)。",
  "也可用 memcpy 複製到 4 bytes 再比對。解析固定格式的檔案時，直接用移位組裝，不必先判主機端序。",
  `int host_order(void) {
    uint32_t x = 0x01020304u;
    const unsigned char *p = (const unsigned char *)&x;
    if (p[0]==4 && p[1]==3 && p[2]==2 && p[3]==1) return 1;
    if (p[0]==1 && p[1]==2 && p[2]==3 && p[3]==4) return 0;
    return -1;
}`,
  "assert(host_order()==1);")
addDrill("C",
  "B",
  2,
  "讀取未對齊的大端欄位",
  "從可能未對齊的網路序 byte buffer 讀取首四個 byte。長度不足回傳 false，out 保持原值。指標有效。",
  "01 80 00 FF → 0x018000FF；n=3 時失敗。",
  "每讀一個 byte 就把已收集的部分左移八位。由 uint32_t 累積可避免最高 byte 先被提升成 signed int 再左移的問題。O(1)。",
  "用 memcpy 搭配平台的 ntohl 也是常見寫法。直接強轉再取值會遇到別名與對齊限制。",
  `bool read_be32(const uint8_t *p, size_t n, uint32_t *out) {
    if (n < 4) return false;
    uint32_t v = 0;
    for (int i=0; i<4; i++) v = (v << 8) | p[i];
    *out = v;
    return true;
}`,
  "uint8_t b[]={0,1,128,0,255};uint32_t x=8;assert(!read_be32(b,3,&x)&&x==8);assert(read_be32(b+1,4,&x)&&x==0x018000ff);")
addDrill("C",
  "G",
  1,
  "修正 MAX 巨集的副作用",
  "寫一個有完整括號的 MAX2 巨集供純運算使用，再做一個對每個引數只求值一次的 int 版本。",
  "MAX2(2+1,4)*2 → 8；imax(i++,2) 結束後 i 只加一。",
  "整個式子和每個形參都加括號才能隔離優先序。但巨集被選中的引數仍可能再次展開，因此有副作用時用 inline 函式。O(1)。",
  "C11 可用 _Generic 選擇不同型別的 inline 函式。即使用函式，也不要傳入兩個都修改同一變數的引數。",
  `#define MAX2(a,b) (((a) > (b)) ? (a) : (b))
static inline int imax(int a, int b) {
    return a > b ? a : b;
}`,
  "int i=5;assert(MAX2(2+1,4)*2==8 && imax(i++,2)==5 && i==6 && imax(-1,-1)==-1);")
addDrill("C",
  "H",
  1,
  "用指標走訪相鄰元素",
  "輸入至少 n 個 int 的陣列，計算有幾對相鄰元素嚴格遞增。不得用陣列下標。n=0 時允許 NULL。",
  "{2,5,5,7} → 2；空或單元素 → 0。",
  "當 n 大於 1 才能讀下一個元素。將 ++p 單獨放一行，避免在同一未定序的運算中又讀又修改 p。O(n) 時間、O(1) 空間。",
  "若輸入是串流，保留上一筆即可。解釋 *p++ 是取舊位置再前進，(*p)++ 則會改資料。",
  `size_t rises(const int *p, size_t n) {
    size_t count = 0;
    while (n > 1) {
        count += *p < *(p+1);
        ++p;
        --n;
    }
    return count;
}`,
  "int a[]={2,5,5,7};assert(rises(a,4)==2 && rises(NULL,0)==0 && rises(a,1)==0);")
addDrill("C",
  "mQ",
  1,
  "原地反轉字串",
  "不用 strlen，反轉可寫的 NUL 結尾 ASCII 字串，傳回原始地址。",
  "\"abcd\" → \"dcba\"；\"abc\" → \"cba\"；空字串保持空。",
  "尾指標先停在終止字元，每圈先減右界並確認沒相遇才交換。空字串不會建立指向陣列前方的指標。O(n)、O(1)。",
  "也可用長度 n 與下標 i、n-1-i 交換一半。若改為中文，須先定義是依碼點還是字素叢集反轉。",
  `char *flip_text(char *s) {
    char *l=s, *r=s;
    while (*r) ++r;
    while (l < r && l < --r) {
        char t=*l; *l++=*r; *r=t;
    }
    return s;
}`,
  "char a[]=\"abc\",b[]=\"\",c[]=\"abcd\";assert(flip_text(a)==a && !strcmp(a,\"cba\") && !*flip_text(b) && !strcmp(flip_text(c),\"dcba\"));")
addDrill("C",
  "MQ",
  2,
  "帶容量的字串複製",
  "改寫 strcpy，輸入不重疊的有效字串及目的容量 cap。空間不足時截斷，若 cap>0 一定補 NUL，傳回原字串長度。",
  "\"abcd\", cap=3 → \"ab\" 並回傳 4；cap=0 不寫入。",
  "先量來源長度，只有容量正值才計算 cap-1。最後寫終止字元。呼叫端可用回傳值 ≥ cap 判斷空間不足。O(n) 時間、O(1) 空間。",
  "可邊複製邊計數，滿後繼續掃描剩餘字串。strncpy 在截斷時未必補 NUL，語意不同。",
  `size_t copy_text(char *dst, size_t cap, const char *src) {
    size_t n=0;
    while (src[n]) ++n;
    if (cap) {
        size_t k = n < cap ? n : cap-1;
        for (size_t i=0; i<k; ++i) dst[i]=src[i];
        dst[k]=0;
    }
    return n;
}`,
  "char b[3];assert(copy_text(b,3,\"abcd\")==4 && !strcmp(b,\"ab\") && copy_text(NULL,0,\"abc\")==3 && copy_text(b,1,\"x\")==1 && !b[0]);")
addDrill("C",
  "N",
  1,
  "反轉陣列的一段",
  "將陣列的半開區間 [first,last) 原地反轉。若區間非法則不改資料並回傳 false。",
  "[1,2,3,4], [1,4) → [1,4,3,2]；[0,0) 成功。",
  "先驗證兩個端點，然後把尾端由排除改為包含。保持外側元素已就定位的條件。O(last-first) 時間、O(1) 空間。",
  "可用三次區間反轉實作陣列旋轉。若允許額外空間，可以另存片段並按反向寫回。",
  `bool rev_slice(int *a, size_t n, size_t first, size_t last) {
    if (first>last || last>n) return false;
    while (last-first>1) {
        --last;
        int t=a[first]; a[first]=a[last]; a[last]=t;
        ++first;
    }
    return true;
}`,
  "int a[]={1,2,3,4};assert(rev_slice(a,4,1,4)&&a[1]==4&&a[3]==2&& !rev_slice(a,4,3,2)&&rev_slice(NULL,0,0,0));")
addDrill("C",
  "Er",
  1,
  "在排序串列插入節點",
  "給定非遞減單向串列和獨立節點 n。插到所有相同值之後，允許空串列及改變表頭。",
  "[1,3,3,7] 插入 3 → 第四位是新節點；空表 → [n]。",
  "用二級指標追蹤「要被改寫的連結」，第一次就是 head 本身。先把舊後段接到 n，再將該連結指向 n。O(n) 時間、O(1) 空間。",
  "可用區域虛擬頭節點簡化表頭處理，回傳 dummy.next。若已知前驅，插入本身只需 O(1)。",
  `void insert_sorted(Node **head, Node *n) {
    while (*head && (*head)->v <= n->v) head=&(*head)->next;
    n->next=*head;
    *head=n;
}`,
  "Node a={3,NULL},b={3,NULL},c={1,NULL},*h=NULL;insert_sorted(&h,&a);insert_sorted(&h,&b);insert_sorted(&h,&c);assert(h==&c&&c.next==&a&&a.next==&b&&!b.next);")
addDrill("C",
  "Fi",
  2,
  "環狀雙向串列增刪",
  "空表有哨兵 s，起初 s 的前後都指向自己。將獨立節點 n 插在 p 後，並寫刪除已在表內的非哨兵節點 n 的函式。",
  "空表插入唯一節點後 s.next 與 s.prev 都是 n；刪除後恢復。",
  "插入先保留 p 原本的後繼，補上新節點兩邊，再修鄰居。移除時將前後兩鄰居直接接通。每個操作 O(1)，不處理釋放記憶體。",
  "無哨兵版本可少一個節點，但需明確處理空表、刪除表頭和刪除唯一元素。多執行緒下需額外同步。",
  `void link_after(DNode *p, DNode *n) {
    n->prev=p;
    n->next=p->next;
    n->next->prev=n;
    p->next=n;
}
void detach(DNode *n) {
    n->prev->next=n->next;
    n->next->prev=n->prev;
    n->prev=n->next=NULL;
}`,
  "DNode s={&s,&s},a,b;link_after(&s,&a);link_after(&a,&b);detach(&a);assert(s.next==&b&&b.prev==&s);detach(&b);assert(s.next==&s&&s.prev==&s);")
addDrill("C",
  "MAO",
  2,
  "用單向串列實作 FIFO",
  "Queue 有 head 和 tail，初值均為 NULL。push 接收獨立節點，pop 交還節點並斷開連結。兩者須 O(1)。",
  "依序入 A、B，取兩次得到 A、B；再取為 NULL；之後仍可入 C。",
  "入隊只修改舊尾端與 tail。出隊若取走最後一筆，務必同時清空 tail，否則可能保留失效指標。時間、額外空間都固定。",
  "也可只保存環狀單向串列的 tail，以 tail->next 表示 head。要另處理最後一筆。",
  `void enqueue(Queue *q, Node *n) {
    n->next=NULL;
    if (q->tail) q->tail->next=n;
    else q->head=n;
    q->tail=n;
}
Node *dequeue(Queue *q) {
    Node *n=q->head;
    if (!n) return NULL;
    q->head=n->next;
    if (!q->head) q->tail=NULL;
    n->next=NULL;
    return n;
}`,
  "Queue q={0};Node a={0},b={0};enqueue(&q,&a);enqueue(&q,&b);assert(dequeue(&q)==&a && !a.next && dequeue(&q)==&b && !q.tail && !dequeue(&q));enqueue(&q,&b);assert(q.head==q.tail);")
addDrill("C",
  "M",
  2,
  "反轉單向鏈結串列",
  "反轉一條無環串列，不配置新節點，只改 next，回傳新表頭。",
  "1→2→3 變為 3→2→1；NULL 仍回傳 NULL。",
  "prev 保存反轉好的前綴，cur 是未處理部分。改寫 cur->next 前必須暫存後繼。走過一次，時間 O(n)、額外空間 O(1)。",
  "遞迴回溯時讓後繼指回自己，再清掉自己的舊 next。呼叫堆疊為 O(n)，不適合深度未知的 MCU 資料流。",
  `Node *reverse_nodes(Node *cur) {
    Node *prev=NULL;
    while (cur) {
        Node *next=cur->next;
        cur->next=prev;
        prev=cur;
        cur=next;
    }
    return prev;
}`,
  "Node c={3,NULL},b={2,&c},a={1,&b};assert(reverse_nodes(&a)==&c&&c.next==&b&&b.next==&a&&!a.next&&!reverse_nodes(NULL));")
addDrill("C",
  "B",
  1,
  "一次掃描找串列中點",
  "輸入無環單向串列，偶數長度時回傳第二個中點。不可先數長度。",
  "[1,2,3,4] → 3；[1,2,3] → 2；NULL → NULL。",
  "快指標走兩步時慢指標走一步。迴圈執行 floor(n/2) 次，因此慢指標停在所需位置。O(n)、O(1)。",
  "要第一個中點，可以讓快指標從第二個節點開始。若串列可能有環，先加相遇判斷。",
  `Node *middle(Node *h) {
    Node *slow=h, *fast=h;
    while (fast && fast->next) {
        slow=slow->next;
        fast=fast->next->next;
    }
    return slow;
}`,
  "Node d={4,NULL},c={3,&d},b={2,&c},a={1,&b};assert(middle(&a)==&c&&middle(&b)==&c&&middle(&d)==&d&&!middle(NULL));")
addDrill("C",
  "P",
  3,
  "排序單向串列",
  "將無環單向串列依 v 穩定排序。只能重接現有節點，盡量做到 O(n log n)。",
  "3a→1→3b → 1→3a→3b；兩節點反序也要能結束。",
  "讓 fast 先走一格，確保長度 2 的左半只含一個節點。斷開後兩半各自排序。合併時等值優先取左半，保證穩定。時間 O(n log n)、堆疊 O(log n)。",
  "若堆疊很小，改用長度 1、2、4 逐層合併的 bottom-up merge sort，可把輔助空間降為 O(1)。",
  `Node *sort_list(Node *h) {
    if (!h || !h->next) return h;
    Node *s=h, *f=h->next;
    while (f && f->next) { s=s->next; f=f->next->next; }
    Node *b=s->next;
    s->next=NULL;
    Node *a=sort_list(h);
    b=sort_list(b);
    Node dummy={0}, *tail=&dummy;
    while (a && b) {
        Node **p=a->v<=b->v ? &a : &b;
        tail->next=*p;
        *p=(*p)->next;
        tail=tail->next;
    }
    tail->next=a ? a : b;
    return dummy.next;
}`,
  "Node c={3,NULL},b={1,&c},a={3,&b};assert(sort_list(&a)==&b&&b.next==&a&&a.next==&c&&!c.next&&!sort_list(NULL));")
addDrill("C",
  "N",
  2,
  "用預配置節點池建表並加總",
  "給 n 個 int 與足夠的 Node 陣列 pool，按原順序串接，經 head 輸出表頭，回傳 int64_t 總和。假設總和不溢位。",
  "[8,-1,5] → 12、8→-1→5；n=0 時總和為 0 且頭為 NULL。",
  "一邊配置既有節點，一邊累加。透過索引取得下一筆，最後設 NULL。O(n) 時間，除指定節點池外只用 O(1) 空間。",
  "串流且總長未知時可邊取得節點邊尾插。要說明空間耗盡時由誰清理，以及部分結果是否有效。",
  `int64_t make_list(const int *a, size_t n, Node *pool, Node **head) {
    int64_t sum=0;
    *head=n ? pool : NULL;
    for (size_t i=0; i<n; ++i) {
        pool[i].v=a[i];
        pool[i].next=i+1<n ? &pool[i+1] : NULL;
        sum+=a[i];
    }
    return sum;
}`,
  "int a[]={8,-1,5};Node pool[3],*h;assert(make_list(a,3,pool,&h)==12&&h==pool&&h->next->next->v==5&&!pool[2].next);assert(!make_list(NULL,0,NULL,&h)&&!h);")
addDrill("C",
  "DM",
  2,
  "固定記憶體的環形佇列",
  "Ring 內有 8 個 int，r、w 初始為 0。保留一格判滿，實作寫入與讀取。單執行緒，滿或空回傳 false，失敗不能改變資料。",
  "寫滿 7 筆後拒寫；讀兩筆再補兩筆，順序不亂；空讀保持 out。",
  "w 是下一個寫入位置，若其下一格等於 r 就滿了。只有成功才前進。8 是 2 的冪，因此 &7 等價於對 8 取餘數。O(1)。",
  "使用額外 count 能利用全部容量，但共享更新更難同步。跨核心 SPSC 要安排兩個方向的 acquire/release，這份程式只處理單執行緒。",
  `bool push8(Ring *q, int v) {
    unsigned next=(q->w+1)&7u;
    if (next==q->r) return false;
    q->data[q->w]=v;
    q->w=next;
    return true;
}
bool pop8(Ring *q, int *out) {
    if (q->r==q->w) return false;
    *out=q->data[q->r];
    q->r=(q->r+1)&7u;
    return true;
}`,
  "Ring q={0};int out=8;assert(!pop8(&q,&out)&&out==8);for(int i=0;i<7;i++)assert(push8(&q,i));assert(!push8(&q,7));for(int i=0;i<2;i++)assert(pop8(&q,&out)&&out==i&&push8(&q,i+7));for(int i=2;i<9;i++)assert(pop8(&q,&out)&&out==i);")
addDrill("C",
  "M",
  2,
  "計算任意長度環形區的剩餘空間",
  "容量 n ≥ 2，可用 n-1 筆。讀寫索引 r,w 均小於 n。計算還能放幾筆，避免中間值溢位。",
  "(8,2,6) → 3；(8,6,2) → 3；(8,0,7) → 0。",
  "沒有繞回時已用量是 w-r；繞回時是 n-(r-w)。由可用容量扣掉已用量即可。無需計算可能溢位的 w+n。O(1)。",
  "若 n 是 2 的冪且索引為 unsigned，可用 (r-w-1) & (n-1)。這個特化不適用任意 n。",
  `size_t room(size_t n, size_t r, size_t w) {
    size_t used=w>=r ? w-r : n-(r-w);
    return n-1-used;
}`,
  "assert(room(8,2,6)==3&&room(8,6,2)==3&&room(8,0,7)==0&&room(11,6,6)==10&&room(SIZE_MAX,1,0)==0);")
addDrill("C",
  "B",
  2,
  "一次走訪做三色排序",
  "陣列保證只有 0、1、2。原地由小到大排列，不先計數。",
  "[2,0,2,1,1,0] → [0,0,1,1,2,2]；空和全 2 也要結束。",
  "維持左邊全 0、中段全 1、右端全 2。遇 2 時換來的是未知值，不能直接前進。每次縮減一個未知元素，O(n)、O(1)。",
  "若允許兩趟，先分別計數再覆寫更容易驗證。若元素還帶其他欄位，需另考慮穩定性。",
  `void colors(int *a, size_t n) {
    size_t l=0, i=0, r=n;
    while (i<r) {
        if (a[i]==0) { a[i]=a[l]; a[l]=0; ++l; ++i; }
        else if (a[i]==2) { --r; a[i]=a[r]; a[r]=2; }
        else ++i;
    }
}`,
  "int a[]={2,0,2,1,1,0};colors(a,6);for(int i=0;i<6;i++)assert(a[i]==i/2);colors(NULL,0);")
addDrill("C",
  "C",
  1,
  "穩定排序小型陣列",
  "不用 qsort，把少量整數原地升冪排序。若已排序，希望接近線性時間。",
  "[4,2,2,-1] → [-1,2,2,4]；空表不做任何事。",
  "插入排序維護排序好的前綴，只把大於 key 的值往右搬。等值不動所以穩定。最佳 O(n)、最壞 O(n²)，額外 O(1)。",
  "氣泡排序搭配無交換提前停止也能達成，但交換次數通常更多。資料很大時改考慮合併排序。",
  `void insertion(int *a, size_t n) {
    for (size_t i=1; i<n; ++i) {
        int key=a[i];
        size_t j=i;
        while (j && a[j-1]>key) { a[j]=a[j-1]; --j; }
        a[j]=key;
    }
}`,
  "int a[]={4,2,2,-1};insertion(a,4);assert(a[0]==-1&&a[1]==2&&a[2]==2&&a[3]==4);insertion(NULL,0);")
addDrill("C",
  "P",
  2,
  "最大連續區間和",
  "n ≥ 1，找非空連續子陣列的最大總和，假設任意連續和可用 int64_t 表示。",
  "[-4,-2,-7] → -2；[3,-1,4,-9] → 6。",
  "每次只比較「從這個數重開」與「接續前一段」。前一段為負時重開。以首元素初始化才能保留全負情況。時間 O(n)、空間 O(1)。",
  "也能保存目前最小前綴和，用新前綴減它。若還要回傳左右界，同時保存最小前綴出現的位置。",
  `int64_t best_sum(const int *a, size_t n) {
    int64_t end=a[0], best=end;
    for (size_t i=1; i<n; ++i) {
        end=(end>0 ? end : 0)+a[i];
        if (end>best) best=end;
    }
    return best;
}`,
  "int a[]={-4,-2,-7},b[]={3,-1,4,-9};assert(best_sum(a,3)==-2&&best_sum(b,4)==6&&best_sum(a,1)==-4);")
addDrill("C",
  "N",
  1,
  "用遞迴計算 1 到 n",
  "n 介於 0 和 100。不得用迴圈，必須有明確終止情況。",
  "0 → 0；5 → 15；100 → 5050。",
  "把問題縮成 n 加上前 n-1 項的和。n=0 在遞減前終止，避免 unsigned 回捲。時間與最壞堆疊都為 O(n)。",
  "量產韌體可用較寬型別計算 n(n+1)/2 以節省堆疊；先提升再加一，避免中間值溢位。",
  `unsigned sum_to(unsigned n) {
    return n ? n + sum_to(n-1) : 0;
}`,
  "assert(sum_to(0)==0&&sum_to(5)==15&&sum_to(100)==5050);")
addDrill("C",
  "A",
  2,
  "會回捲的逾時計時器",
  "取樣值為 32-bit tick，在真實經過時間小於一整圈的前提下，回傳距離期限還剩幾個 tick，已到期回傳 0。",
  "start=0xFFFFFFFE、now=2、limit=6 → 2；limit=4 → 0。",
  "先用無號差還原經過時間，再做飽和減法。直接算 start+limit 並與 now 比較，可能在尚未回捲時就誤判。O(1)。",
  "長時間休眠可能錯過一整圈，就改用 64-bit 單調時鐘。記得確認窄位 MCU 如何一致地讀取寬計數器。",
  `uint32_t left_ticks(uint32_t start, uint32_t now, uint32_t limit) {
    uint32_t elapsed=(uint32_t)(now-start);
    return elapsed>=limit ? 0 : limit-elapsed;
}`,
  "assert(left_ticks(0xfffffffeu,2,6)==2&&!left_ticks(0xfffffffeu,2,4)&&left_ticks(10,10,3)==3);")
addDrill("C",
  "Q",
  2,
  "有長度上限的子字串搜尋",
  "在 n 個 byte 中搜尋長度 m 的模式，可含 NUL，找不到回傳 SIZE_MAX，空模式回傳 0。",
  "[1,0,2,0] 找 [0,2] → 1；模式較長 → SIZE_MAX。",
  "先排除 m>n 才計算 n-m，最後一個合法起點也要比較。用 byte 數量決定邊界，不依賴字串終止符。最壞 O(nm)、空間 O(1)。",
  "長模式或重複前綴多時改用 KMP，以 O(m) 空間換 O(n+m) 時間。",
  `size_t find_bytes(const uint8_t *a,size_t n,const uint8_t *p,size_t m) {
    if (!m) return 0;
    if (m>n) return SIZE_MAX;
    for (size_t i=0;i<=n-m;++i) {
        size_t j=0;
        while (j<m && a[i+j]==p[j]) ++j;
        if (j==m) return i;
    }
    return SIZE_MAX;
}`,
  "uint8_t a[]={1,0,2,0},p[]={0,2};assert(find_bytes(a,4,p,2)==1&&find_bytes(a,1,p,2)==SIZE_MAX&&find_bytes(NULL,0,NULL,0)==0);")
addDrill("C",
  "Q",
  2,
  "原地壓縮連續空白",
  "輸入 ASCII 字串，把每段連續半形空格縮成一個，捨去頭尾空格。回傳新長度。",
  "\"  ab   c \" → \"ab c\"；全空格 → 空字串。",
  "先看到空格只記待補旗標。下一個非空字元出現且已有輸出才補空格，所以首尾都能處理。寫指標不超前讀指標，O(n)、O(1)。",
  "也可先跳過頭部，逐字複製後再修剪尾端。若含 tab，需先定義空白字元的集合。",
  `size_t compact(char *s) {
    size_t w=0;
    bool pending=false;
    for (size_t r=0;s[r];++r) {
        if (s[r]==' ') { pending=w>0; continue; }
        if (pending) s[w++]=' ';
        pending=false;
        s[w++]=s[r];
    }
    s[w]=0;
    return w;
}`,
  "char s[]=\"  ab   c \",t[]=\"    \";assert(compact(s)==4&&!strcmp(s,\"ab c\")&&!compact(t)&&!t[0]);")
addDrill("C",
  "",
  2,
  "反向複製重疊區段",
  "在同一個 byte 陣列內從索引 s 搬 n bytes 到 d。來源、目的皆已驗證合法且可重疊，不使用額外陣列。",
  "abcdef 從 0 搬 4 bytes 到 2 → ababcd；由 2 搬回 0 → abcdcd。",
  "目的在後就從尾端開始，目的在前從開頭複製，避免破壞尚未讀取的資料。使用同一陣列內的索引比較。O(n)、O(1)。",
  "實務使用 memmove。若能證明不重疊才用 memcpy。直接比較兩個無關物件的指標大小不是可攜寫法。",
  `void relocate(uint8_t *a,size_t d,size_t s,size_t n) {
    if (d>s) {
        while (n) { --n; a[d+n]=a[s+n]; }
    } else {
        for (size_t i=0;i<n;++i) a[d+i]=a[s+i];
    }
}`,
  "uint8_t a[]=\"abcdef\";relocate(a,2,0,4);assert(!memcmp(a,\"ababcd\",6));relocate(a,0,2,4);assert(!memcmp(a,\"abcdcd\",6));relocate(NULL,0,0,0);")
addDrill("C",
  "",
  2,
  "找出環的入口",
  "若單向串列有環，傳回入環節點，否則傳 NULL。值可能相同，不得修改節點。",
  "A→B→C→B 回傳 B；自環回傳自己。",
  "快慢指標相遇時，慢指標走的距離是環長的倍數。將快指標放回頭，兩者同速前進，走完前綴長度後會在入口相遇。O(n)、O(1)。",
  "用位址集合記錄每個走過的節點，第一個重複者就是入口。平均線性但要 O(n) 記憶體。",
  `Node *cycle_entry(Node *h) {
    Node *p=h,*q=h;
    while (q && q->next) {
        p=p->next;
        q=q->next->next;
        if (p==q) {
            q=h;
            while (q!=p) { q=q->next; p=p->next; }
            return q;
        }
    }
    return NULL;
}`,
  "Node b={2,NULL},c={2,&b},a={2,&b};assert(!cycle_entry(&a));b.next=&c;assert(cycle_entry(&a)==&b);b.next=&b;assert(cycle_entry(&b)==&b);")
addDrill("C",
  "",
  2,
  "尋找兩串列的交會點",
  "兩條無環串列若共用同一尾段，回傳第一個共用節點地址，沒有就回傳 NULL。",
  "A→X 與 B→C→X 回傳 X；只有值一樣不算交會。",
  "指標走到底後換到對方的起點，各自走過兩段前綴，抵銷長度差。沒有交點時兩者最後同為 NULL。時間 O(m+n)、空間 O(1)。",
  "也可先數長度，較長的一條先走差值，然後一起前進。交換起點法不適用有環串列。",
  `Node *shared(Node *a, Node *b) {
    Node *p=a,*q=b;
    while (p!=q) {
        p=p ? p->next : b;
        q=q ? q->next : a;
    }
    return p;
}`,
  "Node x={3,NULL},a={1,&x},b={3,NULL};assert(!shared(&a,&b));b.next=&x;assert(shared(&a,&b)==&x&&!shared(NULL,&b));")
addDrill("C",
  "",
  2,
  "安全轉換十進位指令參數",
  "輸入非空純數字字串轉成 uint32_t，拒絕符號、空白及溢位，失敗時不更動 out。",
  "\"4294967295\" 成功；\"4294967296\"、\"\"、\"-1\" 失敗。",
  "每次乘十以前，先驗證 v ≤ (MAX-d)/10。完成全部檢查之後才寫 out。逐位處理 O(n)，空間 O(1)。",
  "可用 strtoul，但需處理 errno、尾指標、上限以及它會接受的正負號和空白。",
  `bool parse32(const char *p,uint32_t *out) {
    if (!*p) return false;
    uint32_t v=0;
    for (; *p; ++p) {
        if (*p<'0' || *p>'9') return false;
        uint32_t d=(uint32_t)(*p-'0');
        if (v>(UINT32_MAX-d)/10) return false;
        v=v*10+d;
    }
    *out=v;
    return true;
}`,
  "uint32_t v=0;assert(parse32(\"4294967295\",&v)&&v==UINT32_MAX&&!parse32(\"4294967296\",&v)&&v==UINT32_MAX&&!parse32(\"-1\",&v)&&!parse32(\"\",&v));")
addDrill("C",
  "",
  2,
  "旋轉 32 位元字",
  "把 x 循環左移 k 位。允許 k=0、32 及大於 32，不得出現位移 32 位。",
  "0x80000001 左旋 1 → 3；左旋 32 回原值。",
  "先將位數縮減為 0 至 31。零的情況提早返回，才不會在另一側做右移 32。其餘情況以 OR 合併。固定時間空間。",
  "也能改用 (32-k)&31 當右移量。若使用編譯器內建旋轉，需確認其型別及移位參數語意。",
  `uint32_t rotl32(uint32_t x, unsigned k) {
    k &= 31u;
    if (!k) return x;
    return (x << k) | (x >> (32-k));
}`,
  "assert(rotl32(0x80000001u,1)==3&&rotl32(93,32)==93&&rotl32(9,0)==9&&rotl32(1,65)==2);")
addDrill("C",
  "",
  2,
  "由旗標找首個可用槽位",
  "32 個資源中，1 表示已使用。傳回最低空閒索引並占用該位，滿載回傳 -1。單執行緒。",
  "used=0b1011 → 回傳 2、更新為 15；全滿不改動。",
  "從低位逐一檢查，只有初次命中才寫回。最壞 32 次，推廣到字長 w 為 O(w)。若會被 ISR 打斷，需保護整段讀改寫。",
  "可先取反得到空位遮罩，非零時用 count trailing zeros。注意有些內建函式對零輸入沒有定義。",
  `int claim(uint32_t *used) {
    for (int i=0;i<32;++i) {
        uint32_t m=UINT32_C(1)<<i;
        if (!(*used & m)) { *used|=m; return i; }
    }
    return -1;
}`,
  "uint32_t u=11;assert(claim(&u)==2&&u==15);u=UINT32_MAX;assert(claim(&u)==-1);u=0x7fffffffu;assert(claim(&u)==31);")
addDrill("C",
  "T",
  2,
  "把邏輯頁號拆成區塊與頁內索引",
  "給頁號 p、每區頁數 ppb 和可用區塊數 blocks，傳回區塊與頁內偏移。拒絕零除和越界，失敗不寫輸出。假設連續線性映射。",
  "p=130、ppb=64、blocks=3 → (2,2)；p=192 拒絕。",
  "先驗 ppb，再用 p/ppb 與 blocks 比較，避開總容量乘法溢位。餘數是區塊內的頁位置。這是位址分解，真實 FTL 另有映射與壞區處理。O(1)。",
  "若已知 ppb 為 2 的冪，可用位移及遮罩。常數除法也可能由編譯器最佳化。",
  `bool page_loc(uint32_t p,uint32_t ppb,uint32_t blocks,
              uint32_t *block,uint32_t *offset) {
    if (!ppb || p/ppb>=blocks) return false;
    *block=p/ppb;
    *offset=p%ppb;
    return true;
}`,
  "uint32_t b=0,o=0;assert(page_loc(130,64,3,&b,&o)&&b==2&&o==2&&!page_loc(192,64,3,&b,&o)&&b==2&&!page_loc(1,0,3,&b,&o));")
addDrill("C",
  "",
  2,
  "找出有序記錄的第一個失敗版本",
  "輸入前半通過、後半失敗的 bool 陣列，true 表示失敗。回傳第一個失敗索引，沒有就回傳 n。",
  "[false,false,true,true] → 2；空陣列 → 0；全通過 → n。",
  "維持 [0,lo) 已通過、[hi,n) 已失敗。失敗時收縮 hi 到 mid，否則丟掉 mid。每輪至少去掉一個候選，O(log n)、O(1)。",
  "若測試結果會反覆好壞，單調前提不成立，改線性掃描或先驗證版本與重現率。",
  `size_t first_bad(const bool *bad,size_t n) {
    size_t lo=0,hi=n;
    while (lo<hi) {
        size_t mid=lo+(hi-lo)/2;
        if (bad[mid]) hi=mid;
        else lo=mid+1;
    }
    return lo;
}`,
  "bool a[]={0,0,1,1};assert(first_bad(a,4)==2&&first_bad(a,2)==2&&first_bad(NULL,0)==0&&first_bad(a+2,2)==0);")
const cHeader=`#include <stdint.h>
#include <stddef.h>
#include <stdbool.h>
#include <string.h>
#include <assert.h>
typedef struct Node { int v; struct Node *next; } Node;
typedef struct DNode { struct DNode *prev, *next; } DNode;
typedef struct { Node *head, *tail; } Queue;
typedef struct { int data[8]; unsigned r,w; } Ring;`
addDrill("SV",
  "C",
  1,
  "有使能的模十計數器",
  "上升緣取樣，同步低有效重置優先。en=1 循環計數 0 到 9，停用時保持，非法狀態在下次使能時回 0。",
  "9 且 en=0 → 9；9 且 en=1 → 0；reset 和 en 同時有效 → 0。",
  "4 bits 足以表示 0 至 9。先處理重置，再處理 en。只有到達或超過上限才回捲。比較器與加法器在同條資料路徑。",
  "若改成可參數化的 N，計數器寬度用 max(1,$clog2(N))，明確擋掉 N=0。",
  `module decade(input logic clk, rst_n, en, output logic [3:0] q);
  always_ff @(posedge clk)
    if (!rst_n) q <= 0;
    else if (en) q <= (q >= 9) ? 4'd0 : q + 4'd1;
endmodule`,
  "在 8、9 插入停頓，另測非法值 15 的復原。")
addDrill("SV",
  "I",
  2,
  "紅綠燈有限狀態機",
  "同步重置為紅。離開重置後紅、綠、黃分別維持 3、4、1 個週期，輸出順序 RGY，不能同時亮兩燈。",
  "100 ×3 → 010 ×4 → 001 ×1 → 重複；由第一次非重置取樣前的紅燈開始計算。",
  "每次切換時把計數歸零，所以持續 N 拍應在 N-1 切換。燈號直接用 one-hot 暫存器輸出，default 修復非法狀態。",
  "也能用 3-bit 自由運行相位計數再解碼 0–2、3–6、7。若燈色或時長會改，分離狀態與時長通常更好維護。",
  `module traffic(input logic clk, rst_n, output logic [2:0] lamp);
  localparam logic [2:0] RED=3'b100, GREEN=3'b010, YELLOW=3'b001;
  logic [1:0] age;
  always_ff @(posedge clk) begin
    if (!rst_n) begin lamp<=RED; age<=0; end
    else case (lamp)
      RED: if (age==2) begin lamp<=GREEN; age<=0; end
           else age<=age+1'b1;
      GREEN: if (age==3) begin lamp<=YELLOW; age<=0; end
             else age<=age+1'b1;
      YELLOW: begin lamp<=RED; age<=0; end
      default: begin lamp<=RED; age<=0; end
    endcase
  end
endmodule`,
  "取樣八拍，檢查每拍 $onehot(lamp)，中途重置後重算各燈時長。")
addDrill("SV",
  "I",
  2,
  "同步慢變化單位元電平",
  "將異步單一狀態位元傳到目的時脈域。假設來源維持足夠久，目的 reset 已同步。設計兩級同步器。",
  "改變輸入後，需要兩次目的端取樣才在正常 RTL 模擬看到新值。短脈衝可能漏掉。",
  "第一級承接非同步輸入，第二級提供解析時間。只讓第二級驅動後續邏輯。兩級降低亞穩態傳播機率，沒有消除物理風險。",
  "短事件改用完整握手或有事件間距約束的 toggle。實體設計另加同步器屬性與 CDC、MTBF 檢查。",
  `module sync_level(input logic clk, rst_n, async_in, output logic level);
  logic stage;
  always_ff @(posedge clk) begin
    if (!rst_n) begin stage<=0; level<=0; end
    else begin stage<=async_in; level<=stage; end
  end
endmodule`,
  "讓輸入相對目的時脈掃過不同相位。RTL 無法證明實體亞穩態安全。")
addDrill("SV",
  "Iv",
  2,
  "Gray 指標編碼與還原",
  "設計 5-bit binary 到反射 Gray code 的轉換，並由該 Gray 值還原 binary。",
  "3 → 00010 → 3；4 → 00110 → 4；31 → 10000 → 31。",
  "編碼將原值與右移一格 XOR。還原時最高位相同，後續二進位是 Gray 從最高位到該位的前綴 XOR。",
  "平行前綴網路可縮短長位寬 XOR 鏈。跨域前應暫存 Gray 結果，避免組合毛刺。",
  `module gray_pair(input logic [4:0] b, output logic [4:0] g, decoded);
  assign g=b ^ (b >> 1);
  always_comb begin
    decoded[4]=g[4];
    for (int i=3;i>=0;i--) decoded[i]=decoded[i+1] ^ g[i];
  end
endmodule`,
  "枚舉全部 32 種輸入，檢查還原相等和相鄰編碼只有一位不同。")
addDrill("SV",
  "I",
  3,
  "非同步 FIFO 下一拍滿旗標",
  "深度 16，5-bit 二進位寫指標含繞行位。rgray_sync 是已同步到寫端的讀 Gray 指標，advance 表示已接受寫入。求下一寫指標與 full_next。",
  "讀指標 0 時，寫指標由 15 前進至 16，Gray 值 11000，滿旗標應為 1。",
  "滿時二進位指標相差 16，最高位相反而低位相同。反射 Gray 的最高兩位因此一起反相。先求下一指標，再與同步值比較。",
  "也可將同步的 Gray 轉回 binary 後比較地址和繞行位。增加 XOR 路徑。此題只有寫側比較器，完整 FIFO 仍要同步器與註冊旗標。",
  `module full16(input logic [4:0] wbin,rgray_sync, input logic advance,
              output logic [4:0] wnext,g_next, output logic full_next);
  assign wnext=wbin+{4'b0,advance};
  assign g_next=wnext ^ (wnext >> 1);
  assign full_next=(g_next==(rgray_sync ^ 5'b11000));
endmodule`,
  "針對 32 個讀指標位置測相距 15 與 16，另測 31 回 0。")
addDrill("SV",
  "I",
  3,
  "四相握手的接收端",
  "req 已同步至目的域。當 req 拉高只產生一次單拍事件 pulse，ack 保持到 req 拉低。來源等待 ack 降低才重送。",
  "req 取樣 0,1,1,1,0,1；pulse 更新為 0,1,0,0,0,1。",
  "ack 保存上一拍取樣值。利用 req 與舊 ack 偵測第一次接受，再於同一邊緣更新 ack，長請求不會重複觸發。",
  "若接收器會忙，加入 ready 條件並在實際接受後才升 ack。跨回來源的 ack 仍須同步。",
  `module rx_handshake(input logic clk,rst_n,req, output logic ack,pulse);
  always_ff @(posedge clk) begin
    if (!rst_n) begin ack<=0; pulse<=0; end
    else begin
      pulse<=req && !ack;
      ack<=req;
    end
  end
endmodule`,
  "長時間保持 req 和連續兩次完整握手，逐一對照事件數。")
addDrill("SV",
  "K",
  3,
  "同步 FIFO 的佔用量控制器",
  "深度 8，不做空表旁路。滿時可在同拍讀成功的前提下寫入。產生讀寫接受訊號和 0–8 計數。",
  "滿時 rd=wr=1 兩者都接受，count 保持 8；空時只寫入，變為 1。",
  "先判斷讀取能否成功，再把釋出的空間計入可寫條件。以實際接受事件更新 count。4 位才能表示 8，兩者同拍淨變化為零。",
  "也可用加繞行位的讀寫指標推導旗標。若同址同拍讀寫，資料 RAM 必須符合讀舊值的契約。",
  `module fifo_ctrl(input logic clk,rst_n,wr,rd,
  output logic push,pop, output logic [3:0] count);
  assign pop = rst_n && rd && count!=0;
  assign push = rst_n && wr && (count<8 || pop);
  always_ff @(posedge clk) begin
    if (!rst_n) count<=0;
    else case ({push,pop})
      2'b10: count<=count+1'b1;
      2'b01: count<=count-1'b1;
      default: count<=count;
    endcase
  end
endmodule`,
  "覆蓋 count 為 0、1、7、8，逐一交叉四組 rd、wr。")
addDrill("SV",
  "K",
  3,
  "FIFO 參考模型與資料比對",
  "寫 testbench 類別。已接受的 pop 在同一取樣點帶出 rdata，push 同拍在後。空讀、滿寫及資料錯誤要報錯，重置清空。",
  "push A；同拍 pop A、push B；接著 pop B。若讀回 X，不能算通過。",
  "先檢查 pop 再記 push，避免把新資料拿來滿足空讀。用 !== 把未知位與預期位的不同抓出來。此模型只檢查已接受的交易。",
  "讀取延遲固定一拍可把預期資料送進另一條比較管線。還需額外 checker 確認 DUT 沒有不當拒絕合法交易。",
  `class fifo_model;
  bit [7:0] q[$];
  function void sample(bit reset, bit pop, bit push,
                       logic [7:0] rdata, bit [7:0] wdata);
    if (reset) begin q.delete(); return; end
    if (pop) begin
      if (q.size()==0) $error("underflow");
      else if (q.pop_front() !== rdata) $error("mismatch");
    end
    if (push) begin
      if (q.size()>=8) $error("overflow");
      else q.push_back(wdata);
    end
  endfunction
endclass`,
  "測同拍交換、reset 後空讀，以及把單一輸出位元改為 X，確認報錯。")
addDrill("SV",
  "D",
  2,
  "驗證 32 位無號加法器",
  "輸入 a、b，組合輸出 sum 和 cout。寫一個測試平台函式，回傳 1 表示正確，輸入或結果含 X/Z 一律失敗。",
  "0xFFFFFFFF + 1 須為 cout=1、sum=0。最大值相加時低 32 位為 0xFFFFFFFE。",
  "先明確零擴充再計算 33 位參考值，才能同時檢查進位。先拒絕未知值，再做完整比較。",
  "再用逐位全加器當獨立模型，或用 formal 對所有輸入證明。帶符號 overflow 和 unsigned carry 需分別檢查。",
  `function automatic bit add_ok(input logic [31:0] a,b,sum,
                              input logic cout);
  logic [32:0] expected;
  if ($isunknown({a,b,sum,cout})) return 0;
  expected={1'b0,a}+{1'b0,b};
  return {cout,sum}===expected;
endfunction`,
  "覆蓋 0、最大值、進位跨多位、交錯位元、任一輸出為 X。")
addDrill("SV",
  "d",
  2,
  "AXI 停滯期間的 assertion",
  "在 AW 類通道上，valid=1 且 ready=0 時，下一拍必須保持有效與完整 payload。reset 期間停用檢查。",
  "第 1 拍停滯，第 2 拍 ready 升高但資料也變了，仍應失敗。",
  "使用非重疊蘊含 |=> 從下一拍才檢查。若持續停滯，每拍都會再觸發一次，因此能涵蓋任意長度等待。",
  "也可在 monitor 暫存等待中的 payload，直到握手再清除。另加 cover 確認真的出現過停滯，防止空泛通過。",
  `module stable_bus(input logic clk,rst_n,valid,ready,
                  input logic [47:0] payload);
  assert property (@(posedge clk) disable iff (!rst_n)
    valid && !ready |=> valid && $stable(payload));
  cover property (@(posedge clk) disable iff (!rst_n)
    (valid && !ready) ##1 (valid && ready));
endmodule`,
  "驗證單拍等待、多拍等待、提早撤回 valid、資料改變及中途 reset。")
addDrill("SV",
  "J",
  2,
  "隨機產生對齊交易",
  "用 SystemVerilog 約束產生 16-bit 起始地址，4-byte 對齊，長度為 1 至 16 個 4-byte beat，連續 INCR 不得跨 4 KiB。",
  "0x0FFC 長度 1 合法、2 非法；0x0FC0 長度 16 合法。",
  "以地址低 12 位求頁內偏移。偏移加上總 byte 數可以剛好等於 4096。零擴展為 32 位後再運算，避免窄欄位回捲。",
  "也可先隨機 beat 數，再依剩餘空間選起始槽。這會改變分布，應觀察長度與臨界位址的交叉覆蓋。",
  `class burst_item;
  rand bit [15:0] addr;
  rand int unsigned beats;
  constraint legal {
    addr[1:0]==0;
    beats inside {[1:16]};
    {20'b0,addr[11:0]} + 32'd4*beats <= 32'd4096;
  }
endclass`,
  "固定 addr=16'h0ffc 後分別約束 beats=1 和 2，檢查 randomize() 回傳值。")
addDrill("SV",
  "J",
  2,
  "隨機生成互異的槽號",
  "使用單次 randomize 產生四個互不相同的槽號，範圍 0 至 7，至少有一個為 0。",
  "[3,0,4,6] 合法；[1,1,0,3] 或 [1,2,3,4] 不合法。",
  "3-bit 自然限制範圍，用 unique 約束各元素互異，再用顯式 OR 規定零必須出現。兩者合起來保證只有一個零。",
  "也可把 1 至 7 洗牌取前三個，再加 0 並重排。若再加跨欄位相依條件，宣告式約束較容易維護。",
  `class slots_item;
  rand bit [2:0] slot[4];
  constraint rules {
    unique {slot};
    slot[0]==0 || slot[1]==0 || slot[2]==0 || slot[3]==0;
  }
endclass`,
  "覆蓋零出現在每一個位置。刻意要求兩個位置都為零，應無解。")
addDrill("SV",
  "D",
  2,
  "用 virtual 做多型比對器",
  "定義基底比對類別和只比低 4 位的子類別。由基底 handle 呼叫時，要能使用子類別版本。",
  "同樣輸入 A5 和 35，基底比較為假，指向子類別時為真。",
  "基底方法宣告 virtual，子類使用相同簽名。執行時依物件實際型別選方法。此處採 2-state bit，刻意不處理 X。",
  "若行為只有遮罩變化，可把 mask 當建構參數，減少不必要的繼承層級。",
  `class cmp_base;
  virtual function bit same(bit [7:0] a,b);
    return a==b;
  endfunction
endclass
class cmp_low extends cmp_base;
  function bit same(bit [7:0] a,b);
    return a[3:0]==b[3:0];
  endfunction
endclass`,
  "建立 cmp_low 物件，賦給 cmp_base 變數，再比較 8'hA5、8'h35。")
addDrill("SV",
  "d",
  3,
  "逾時競賽與子程序清理",
  "在 testbench 等待 done，高電位在第 1 至第 9 個邊緣才算成功，第 10 拍逾時。不得誤停呼叫者其他背景工作。假設 done 在取樣前穩定。",
  "第 9 拍 done=1 成功；第 10 拍才為 1 逾時。",
  "以獨立的 fork 子程序包住 join_any 與 disable fork，使清除範圍限於這次競賽。成功分支只看九拍，避免邊界同時決勝。",
  "若只用時脈週期作期限，單一 repeat 搭配 return 更直觀。多種非同步喚醒來源才需要競賽。",
  `module waiter(input logic clk,done);
  task automatic wait_done(output bit ok);
    ok=0;
    fork begin
      fork
        begin
          repeat (9) begin
            @(posedge clk);
            if (done) begin ok=1; break; end
          end
          if (!ok) wait (1'b0);
        end
        begin repeat (10) @(posedge clk); end
      join_any
      disable fork;
    end join
  endtask
endmodule`,
  "讓無關的心跳程序持續運作，測第 1、9、10 拍與始終沒有 done。")
addDrill("SV",
  "K",
  2,
  "功能覆蓋的邊界交叉",
  "深度 8 的 FIFO，在操作前取樣 occupancy 與 {wr,rd}，建立空、中間、滿三類和四種請求的交叉覆蓋。",
  "空且雙請求、滿且雙請求必須落入不同 bin；共 12 組。",
  "分開看兩個 coverpoint 都命中，仍可能沒有測過滿時讀寫。cross 讓每一組請求都對應到特定深度類別。",
  "若規格定義某些操作非法，可另寫 assertion。不要為了提高覆蓋率就自行排除可達情境。",
  `class fifo_cov;
  covergroup cg with function sample(int occ, bit [1:0] req);
    depth: coverpoint occ {
      bins empty={0}; bins mid={[1:7]}; bins full={8};
    }
    op: coverpoint req { bins actions[]={[0:3]}; }
    cross depth, op;
  endgroup
  function new(); cg=new(); endfunction
endclass`,
  "以 occ=0、4、8 配四種操作逐一取樣，再刻意缺一組對照報告。")
addDrill("SV",
  "v",
  2,
  "重疊序列偵測器",
  "每個有效時脈讀取一位，若最近三位為 101，更新後輸出 hit=1。允許重疊。同步 reset 清除歷史。",
  "輸入 1,0,1,0,1 → 0,0,1,0,1。",
  "保存前兩位，使用非阻塞賦值讓 hit 看到更新前的歷史與當拍輸入。最後的 1 仍保留，所以下一個序列可重疊。",
  "也可以用 FSM 表示已匹配前綴長度。序列長且前綴規則複雜時，明確狀態通常更容易追蹤。",
  `module detect101(input logic clk,rst_n,d, output logic hit);
  logic [1:0] history;
  always_ff @(posedge clk) begin
    if (!rst_n) begin history<=0; hit<=0; end
    else begin
      hit<=({history,d}==3'b101);
      history<={history[0],d};
    end
  end
endmodule`,
  "連續五個 1 不應命中；輸入 10 後 reset 再輸入 1 也不能命中。")
addDrill("Python",
  "L",
  2,
  "計算指定排列的子字串",
  "給 ASCII 字串 s、非空模式 p。計算有多少連續視窗恰好含有 p 的全部字元與相同次數，允許重疊。",
  "\"ababa\", \"ab\" → 4；\"aaa\",\"aa\" → 2。",
  "固定視窗長度，右邊加入一個字元，超過長度就移除最左。刪除零次項讓字典相等可直接表達同一組字頻。字母表固定時 O(n+m)。",
  "可以追蹤字頻差不為零的項目個數，縮減每步比較字典的成本。用排序比對則較容易先寫出暴力參考版。",
  `from collections import Counter
def windows(s, p):
    need, seen = Counter(p), Counter()
    ans = 0
    for i, ch in enumerate(s):
        seen[ch] += 1
        if i >= len(p):
            old = s[i-len(p)]
            seen[old] -= 1
            if not seen[old]:
                del seen[old]
        if seen == need:
            ans += 1
    return ans`,
  "assert windows(\"ababa\",\"ab\")==4 and windows(\"aaa\",\"aa\")==2 and windows(\"\",\"z\")==0")
addDrill("Python",
  "L",
  3,
  "最少幾次增刪邊才能成樹",
  "n ≥ 1，無向圖頂點編號 0 至 n-1。每次可刪一條邊或新增一條邊，求變成一棵樹的最少次數。",
  "4 點、三角形加孤點 → 刪 1 加 1，答案 2。",
  "c 個連通分量最多保留 n-c 條森林邊，餘下都要刪。還需要 c-1 條跨分量邊。用 DSU 遇到同根計一次冗餘。時間近線性、空間 O(n)。",
  "也可用 BFS 數分量，代入 m-(n-c)+(c-1)。若改成移動一條邊只算一步，成本公式要重新推導。",
  `def edit_tree(n, edges):
    parent = list(range(n))
    size = [1]*n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    parts, extra = n, 0
    for u, v in edges:
        x, y = find(u), find(v)
        if x == y:
            extra += 1
            continue
        if size[x] < size[y]:
            x, y = y, x
        parent[y] = x
        size[x] += size[y]
        parts -= 1
    return extra + parts - 1`,
  "assert edit_tree(4,[(0,1),(1,2),(2,0)])==2 and edit_tree(1,[])==0 and edit_tree(3,[])==2")
addDrill("Python",
  "L",
  2,
  "不同二元搜尋樹的數量",
  "使用 1 到 n 各一次，計算有幾種不同的 BST。空樹算一種，n ≤ 100。",
  "n=0 → 1；n=3 → 5；n=4 → 14。",
  "固定根後，左右子樹的節點集合已決定，兩側形狀獨立相乘，再加總所有根。空樹要設 1 才能表示某側為空。忽略大整數成本，時間 O(n²)、空間 O(n)。",
  "此計數等於 Catalan 數，可用 math.comb(2*n,n)//(n+1)。白板優先講清楚遞推再寫公式。",
  `def bst_count(n):
    ways = [1]
    for k in range(1,n+1):
        ways.append(sum(ways[i]*ways[k-1-i] for i in range(k)))
    return ways[n]`,
  "assert [bst_count(i) for i in range(5)]==[1,1,2,5,14]")
addDrill("Python",
  "D",
  2,
  "亂序回應比對器",
  "給預期與實際的 (id,value) 清單，跨 ID 可亂序，同 ID 必須按順序，不能遺漏或多出交易。傳回是否完全符合。",
  "預期 A1,B2,A3，實際 B2,A1,A3 → True；A3,A1,B2 → False。",
  "每個 ID 各自排隊，抵達時只比較同 ID 的隊首。掃完整份實際結果後仍須檢查剩餘預期。平均時間 O(n)、空間 O(n)。",
  "分組後逐組比較 list 也可以，但線上比對能更早指出第一個錯誤。補上 cycle 欄位後可再限制延遲。",
  `from collections import defaultdict, deque
def scoreboard(expected, actual):
    queues = defaultdict(deque)
    for key, val in expected:
        queues[key].append(val)
    for key, val in actual:
        if not queues[key] or queues[key].popleft() != val:
            return False
    return not any(queues.values())`,
  "e=[(\"A\",1),(\"B\",2),(\"A\",3)]; assert scoreboard(e,[e[1],e[0],e[2]]) and not scoreboard(e,e[::-1]) and not scoreboard(e,e[:2]) and not scoreboard([],e)")
addDrill("Python",
  "K",
  2,
  "找出未命中的 FIFO 覆蓋情境",
  "將 0、1–7、8 三種佔用量與四種讀寫請求交叉。輸入 (depth,wr,rd)，回傳缺少的組合集合。假設輸入合法。",
  "空資料有 12 個缺口；只測 (0,1,1) 兩次，還缺 11 個。",
  "先建規格全集，再用 discard 去掉每個已命中組合。重複事件不會影響缺口數。O(n) 時間，本題集合固定 12 項。",
  "若要知道命中分布，用 Counter 記每組次數，分開報告未命中與低頻。",
  `from itertools import product
def holes(samples):
    todo = set(product(("empty","mid","full"), (0,1), (0,1)))
    for depth, wr, rd in samples:
        kind = "empty" if depth == 0 else "full" if depth == 8 else "mid"
        todo.discard((kind,wr,rd))
    return todo`,
  "assert len(holes([]))==12 and len(holes([(0,1,1)]*2))==11 and not holes(product((0,4,8),(0,1),(0,1)))")
addDrill("Python",
  "T",
  2,
  "找出不穩定測項",
  "輸入 (case,version,passed) 的紀錄，passed 是布林。只回傳在同一版本內曾通過也曾失敗的 (case,version)。",
  "A 在 v1 成敗各一 → 列入；B 在 v1 成功、v2 失敗 → 不列入。",
  "同一測項要再按版本分桶，否則會把版本回歸誤認為不穩定。每桶只保留兩種狀態，平均 O(n) 時間、O(相異鍵數) 空間。",
  "以二位元狀態遮罩壓縮，或使用 SQL GROUP BY 搭配 COUNT(DISTINCT result)。實務還要考慮平台與種子。",
  `def unstable(rows):
    seen = {}
    for case, version, passed in rows:
        key = case, version
        seen.setdefault(key,set()).add(passed)
    return {key for key, values in seen.items() if len(values)==2}`,
  "assert unstable([(\"a\",1,True),(\"a\",1,False),(\"b\",1,True),(\"b\",2,False)])=={(\"a\",1)} and unstable([])==set()")
addDrill("Python",
  "",
  2,
  "在紀錄中找第一個超時請求",
  "輸入按時間排列的 (tick,id) 送出清單及完成時間字典，ID 不重複。單筆延遲超過 limit 或到 now 還沒結束且已超時，回傳第一個違規 ID。",
  "t=3 送出、t=8 結束、limit=5 合格；t=2 送出到 t=8 仍未完成，超時。",
  "對未完成者用 now 當暫時終點。依原送出順序掃描，注意剛好等於 deadline 仍合法。平均 O(n) 時間，額外空間 O(1)。",
  "線上持續監控且每筆期限不同，可用最小堆積按截止時間管理。完成者可惰性刪除。",
  `def first_late(sent, finished, limit, now):
    for tick, key in sent:
        if finished.get(key, now) - tick > limit:
            return key
    return None`,
  "assert first_late([(2,\"x\"),(3,\"y\")],{\"x\":7},5,9)==\"y\" and first_late([(3,1)],{1:8},5,8) is None")
addDrill("Python",
  "",
  2,
  "用固定種子重現壓力測試",
  "以獨立亂數產生器產生 n 筆長度為 1、2、4、8 之一的交易，總位址空間 64 bytes。起點須對齊長度且不能超界。",
  "相同環境下 seed=7 連跑兩次必須相同。每筆需符合 addr % length == 0 且 addr+length ≤ 64。",
  "先選長度，再從對齊的起點集合挑一個。最後一個起點是 64-length，剛好合法。O(n) 時間，回傳清單用 O(n) 空間。",
  "若要跨工具版本重現，除了種子還要保存實際交易序列與環境版本。長度等機率不代表每種地址等機率。",
  `from random import Random
def transactions(seed, n):
    rng = Random(seed)
    out = []
    for _ in range(n):
        length = rng.choice((1,2,4,8))
        addr = rng.randrange(0,64,length)
        out.append((addr,length))
    return out`,
  "t=transactions(7,200); assert t==transactions(7,200) and len(t)==200 and all(a%l==0 and a+l<=64 for a,l in t)")
bank.push(
[0,"H",1,"int a[]={4,7,9}; int *p=a; int x=*p++; 執行完兩句後，x 和 *p 各是多少？","4、7","7、7","4、5","5、7","後置 ++ 結合優先，*p++ 依 *(p++) 解析。用原地址讀第一個值，完整運算式結束時 p 已移到下一格。","改寫成 (*p)++ 時，變動的是原位置的內容。"],
[0,"H",2,"陣列範圍足夠時，C11 的 f(*p++, *p) 有何問題？假設兩個參數都讀同一個指標變數 p。","修改與讀取 p 之間未定序，行為未定義","固定先算左邊","固定先算右邊","只要有括號就安全","兩個引數的評估之間沒有需要的先後關係。這裡同時修改並讀取 p，不能依某個編譯器一次輸出作答。","拆成兩個完整敘述，先保存第一筆再讀第二筆。"],
[0,"G",2,"若 MAX(a,b) 展開為 ((a)>(b)?(a):(b))，int i=3; int x=MAX(i++,1); 結束時 x、i 各為何？","4、5","3、4","4、4","一定是未定義行為","條件先以 3 比較並把 i 加到 4，選中的分支再次執行 i++。條件與被選分支有先後順序。括號不能防止重複求值。","改用 inline 函式。若兩個引數都修改 i，還要另外分析未定序問題。"],
[0,"A",2,"某 ABI 規定 char 對齊 1、uint32_t 大小及對齊 4，結構以最大成員對齊並採最少填充。{char a; uint32_t b; char c;} 大小為何？","12 bytes","6 bytes","8 bytes","9 bytes","a 在 0，b 放在 4 至 7，c 在 8。為讓結構陣列的下一筆也對齊，尾端補到 12。","若能調整欄位順序，把 b 移到前面可縮至 8。先確認有無 ABI 或檔案格式相容需求。"],
[0,"A",2,"C11 中 uint8_t a=255; uint8_t b=1; 假設 int 是 32 位元，a+b 在指定給其他變數之前的型別和值是什麼？","int，256","uint8_t，0","unsigned int，0","int，-1","int 能表示 uint8_t 全範圍，因此先做整數提升再相加。將 256 賦回 uint8_t 時才轉成 0。","試算 ~a，說明為何需要明確轉回 8 位元。"],
[0,"B",2,"uint8_t b[4] 的第一個 byte 是 0xFF。用 32 位元 int 組大端數時，哪一式較可攜？","(uint32_t)b[0] << 24","(uint32_t)(b[0] << 24)","(int8_t)b[0] << 24","直接把 b 轉成 uint32_t * 再取值","在 C11 中先轉成無號 32 位再左移，避免 signed int 結果無法表示。先位移再轉型已經太晚。","組合其餘三個 byte 時注意順序與合法長度。"],
[0,"n",2,"函式要回傳可修改的緩衝區，且允許多個呼叫者同時使用。哪種 API 最容易分清所有權？","呼叫者提供目的緩衝區及容量","回傳區域陣列首址","回傳同一個 static 陣列給所有人","將字串常值轉成 char * 交人改寫","呼叫端決定緩衝區生命週期與大小，每個呼叫者可使用獨立空間。區域陣列回傳即失效，共用 static 會互相覆蓋。","約定容量不足時的回傳值及是否保留部分結果。"],
[0,"s",1,"C 中 int (*p)[8] 的正確解讀為何？","指向含 8 個 int 的陣列的指標","含 8 個 int 指標的陣列","指向 int 的雙重指標","回傳 int 的函式指標","先看括號內的 *p，再接外層 [8]。p+1 跳過整列的 8 個 int，與 int *p[8] 不同。","用二維陣列 int a[3][8] 示範 p=a 後 p[1][2] 的含義。"],
[0,"Q",2,"在 64 位元平台，size_t len 代表元素數。配置 len 個 uint32_t 前如何先排除乘法溢位？","len > SIZE_MAX / sizeof(uint32_t) 時拒絕","先乘完再看結果是否為負","只要 len 不是 0 就安全","把乘積轉成 int 檢查","size_t 為無號，乘積可能回捲成很小的正數。預先用除法建立最大合法數量，再分配並處理失敗。","若還要多放結尾標記，先確認 len+1 本身不會溢位。"],
[0,"R",3,"若 C 函式宣告 void f(int *restrict a, int *restrict b)，內部確實寫 *a 並透過 b 讀同一個 int，傳入相同位址會怎樣？","違反 restrict 存取契約，行為未定義","編譯器會自動複製變數","restrict 等於唯讀","必然觸發編譯錯誤","在這次執行期間，被修改的物件不能同時經不符合 based-on 要求的另一個指標路徑存取。編譯器可依此最佳化。","只有讀取且沒有修改時，不能只因兩個地址相同就判定有問題。"],
[1,"E",1,"單核心上，即使兩個執行緒共享同一個行程，切換時還需要保存什麼？","下一個要執行的位置與必要的暫存器、堆疊狀態","整個硬碟","另一份全域資料副本","所有硬體快取內容的逐 byte 備份","每個執行緒有獨立執行上下文。共用位址空間可以減少某些切換成本，卻不能共用當下的暫存器狀態。","比較執行緒切換、行程切換與只進出核心的差別。"],
[1,"E",2,"同優先權工作採 Round Robin。若時間片縮得比切換成本還短，最可能的結果是什麼？","大量時間耗在切換上下文","吞吐量一定增加","所有任務不再等待","系統自動變成 FIFO 排程","時間片短可縮短某些首次回應時間，但保存與還原狀態有成本。極端時有效工作比例會下降。","用有效工作量除以工作加切換時間估算利用率。"],
[1,"A",2,"一般 MCU 的硬體中斷與普通函式呼叫，核心差異為何？","中斷可打斷原本控制流程，進出時依架構保存及恢復現場","兩者都必須由 C 程式明確呼叫","中斷沒有堆疊成本","所有暫存器一定只靠硬體保存","中斷進入條件與保存集合取決於硬體和 ABI。編譯器產生的前後序也可能參與保存。","說明中斷巢狀對堆疊最大用量有什麼影響。"],
[1,"D",2,"DMA 完成時 CPU 如何知道？哪一個敘述最完整？","可由完成中斷或查詢完成狀態得知，還要依規範同步緩衝區","只要送出 DMA 就已完成","DMA 永遠不支援輪詢","固定睡眠一毫秒即可保證","完成通知與資料可見性是兩個條件。驅動要確認狀態和錯誤欄位，依平台執行所有權與快取同步。","在小量延遲敏感與大量突發交易下，各自何時用輪詢或中斷？"],
[1,"C",2,"32 KiB、4-way、64-byte cache line 的快取共有幾個 set？忽略額外 metadata。","128","64","256","512","總資料量 32768 bytes，除以 64 得到 512 個 line。每個 set 有四條，所以是 128。","在一般直接切分位址的模型，offset 6 bits、index 7 bits，剩下為 tag。"],
[1,"C",2,"兩核心更新不同計數器，卻因它們落在同一條 cache line 而頻繁互相失效，稱作什麼？","False sharing","Priority inversion","Memory leak","Page fault","快取一致性通常以整條 line 為單位。沒有共用同一變數，仍可能因共用 line 產生流量。","可分開對齊或改成每核心累計再彙總，並量測記憶體成本。"],
[1,"R",2,"條件變數等待為何常用 while 而非 if 包住 wait？","醒來時條件可能已被別人消耗，也可能是假喚醒","while 會自動釋放所有鎖","if 不可讀取共享狀態","wait 在成功前必定輪詢","等待操作會釋放關聯鎖，醒來時重新取得。其他執行緒可能已經取走資源，所以需在鎖內重查條件。","先定義共享條件，再說明何時選 signal 或 broadcast。"],
[1,"E",2,"一個任務拿著 spinlock 時被同核心 ISR 打斷，ISR 又嘗試取得同一鎖。若沒有其他保護，可能發生什麼？","ISR 忙等，原持鎖者卻不能繼續，造成死結","鎖會自動轉移給 ISR","ISR 會自動繼承任務身分","同核心就不可能競爭","忙等需要持有者能前進。此例持有者被中斷壓住而不能釋放。共享資料要使用平台提供的中斷安全保護或重新分工。","只禁本地中斷也無法單獨處理另一顆核心的存取。"],
[1,"A",2,"RTOS 的 ISR 成功喚醒更高優先權任務，且需要它盡快運行，常見處理是什麼？","依 RTOS 移植層在離開 ISR 時請求切換","在 ISR 中呼叫一般睡眠 API","直接從 ISR 跳到任務函式","一律等下一個週期 tick","適合 ISR 的通知 API 常能回報是否有高優先權任務被喚醒，再由對應的排程機制切換。仍須符合允許呼叫 RTOS 的中斷優先權。","描述通知計數與傳資料佇列分別能保留哪些資訊。"],
[1,"R",2,"單調遞增的序號使用 uint32_t。能否只用 a > b 判斷 a 比 b 新？","不行，回捲附近要有最大距離假設並採模數比較","可以，無號數永遠遞增","改用 signed 就會自動修好","改用浮點即可無限計數","例如 0 可能是 0xFFFFFFFF 的下一筆。若已知任兩筆真實距離嚴格小於半圈，可測無號差是否介於 1 與 2³¹-1。","若差值恰為半圈，單靠兩個數值不能決定先後。"]
)
bank.push(
[2,"D",2,"要驗證 32 位無號加法器的進位輸出，哪組向量最能檢查從最低位一路傳播到最高位的情況？","0xFFFFFFFF 加 1","0 加 0","1 加 2","0x80000000 加 0","最低位產生進位，後面每一位都把它往上傳。正確結果為低 32 位全零、cout 為 1。","隨機測試之外，逐一控制 carry generate、propagate 與 kill。"],
[2,"D",2,"SystemVerilog 中 base handle 指向 derived 物件。若基底函式沒有宣告 virtual，且基底也沒有繼承同名 virtual 方法，呼叫哪個版本？","依 handle 的靜態型別呼叫基底版本","一定呼叫子類版本","隨機選擇","不能把子類物件給基底 handle","非虛擬函式依宣告型別綁定。要讓不同實際物件提供不同實作，基底要宣告虛擬方法。","說明 virtual class 和 virtual function 的用途差別。"],
[2,"I",2,"兩個有關聯的控制位元從 01 改成 10。為何各自通過兩級同步器仍可能看到錯誤狀態？","兩條路徑可能在不同目的週期更新","兩級同步器只能同步 0","兩級同步器要求相同時脈","加入第二級一定會反相","不同線的解析時間與路徑差異可能讓目的端暫時看到 00 或 11。單一位元的可靠度不能保證整個向量同時到達。","能否改用一個事件通知配合保持穩定的資料，或非同步 FIFO？"],
[2,"I",3,"非同步 FIFO 完成一次讀取後，寫端的 full 仍短暫維持高，可能是哪一種正常現象？","更新後的讀指標尚在同步路徑中","資料一定遺失","兩端 Gray code 必須永遠相同","寫端一定有多寫一次","寫域只看得到同步過來的讀指標，可能暫時保守拒寫。只要符合旗標延遲規格，釋放較慢不等於溢位。","為何不能直接把讀端已空出的訊號當成寫入使能？"],
[2,"I",2,"非同步 reset 常採「非同步置位、每個時脈域同步解除」，主要想控制什麼？","解除時的 recovery/removal 風險與狀態不同步","讓兩個不同頻率的時鐘同相","省去所有時序檢查","避免任何 reset 脈衝","解除接近時脈邊緣時，暫存器可能在不同拍開始工作。分域控制解除有助於收斂，還要考慮域間啟動次序。","如果某個時脈尚未起振，該域何時才會離開重置？"],
[2,"J",2,"SystemVerilog 的 randomize() 回傳 0，測試平台應如何處理？","回報約束失敗，避免把舊欄位當成新刺激送出","照常送出並記為成功","表示所有 rand 欄位都被設為零","表示已得到合法交易","求解失敗不會給出符合此次條件的新隨機結果。要記錄 seed、內聯限制與物件狀態，才能重現。","將相斥的兩條約束縮成最小範例，確認哪一條來自規格。"],
[2,"J",3,"dist 中 [1:4] :/ 8 與 [1:4] := 8 的權重分配有何差異？",":/ 把 8 分給區間，:= 給每個值各 8","兩者都是每個值 8",":/ 只取第一個值",":= 一定依值遞增抽取","範圍有四個數時，:/ 的每值權重為 2，:= 的每值權重為 8。若另有其他候選，總相對機率就不同。","想讓單一邊界值和整段一般值出現機率相同，該如何配置？"],
[2,"J",2,"SystemVerilog 中兩個變數受同一合法性約束。加入 solve a before b 主要影響什麼？","變數的求解順序與可能的機率分布","強制 a 的數值小於 b","移除所有非法解以外的另一半組合","讓 b 永遠不再隨機","solve before 是排序指令，沒有附加數值關係。合法組合集合不變，但先挑哪個變數可能改變邊際分布。","用一個 enable 控制大量 payload 合法值，說明 enable 分布偏斜的原因。"],
[2,"K",2,"要測出二輸入 AND 閘的 A 輸入 stuck-at-0，且輸出可直接觀察，應輸入哪組值？","A=1、B=1","A=0、B=1","A=1、B=0","A=0、B=0","先在 A 驅動與故障值相反的 1，再用 B=1 讓差異傳到輸出。正常輸出 1，故障時輸出 0。","若測 A stuck-at-1，改用 A=0、B=1。"],
[2,"K",2,"FIFO 的 wr 和 rd 都曾單獨為 1，仍無法證明測過滿載時同拍讀寫。如何直接找出這個缺口？","交叉覆蓋操作前深度與 {wr,rd}","只計算送出資料總量","只增加時脈頻率","只看所有 RTL 行是否執行","各自命中不能推導同時命中。先固定取樣點，再把滿、空和中間狀態與四種請求交叉。","若要驗證回應結果，另需 assertion 或 scoreboard，coverage 只表示是否發生。"],
[2,"d",2,"AXI4 INCR 交易，AxLEN=3、AxSIZE=2，起點對齊且所有資料有效。總共傳輸多少 bytes？","16","6","8","12","AxLEN 編碼比拍數少 1，因此 4 拍。每拍位元組數是 2 的 AxSIZE 次方，等於 4。","若第一個地址為 0x0FF4，最後一個 byte 地址為 0x1003，已跨越 4 KiB。"],
[2,"d",2,"AXI4 寫入地址與資料走獨立通道。比對器若固定要求地址先於第一拍資料，會有什麼問題？","可能錯誤拒絕合法的先到資料","可以自動防止背壓","能省掉全部交易關聯","會讓所有資料加倍","不同通道獨立握手，W 資料可能先於 AW 到達。收集端須能暫存，依協定順序與 burst 長度關聯。","AXI4 的 W 通道沒有 WID，不能假設按 WID 配對。"],
[2,"d",2,"SVA 在第 k 拍觸發 a |=> b，且時脈相同，a 只是單拍布林。何時要求 b？","k+1 拍","k 拍","k-1 拍","任意未來一拍","非重疊蘊含在前件結束的下一個取樣點才開始後件。|-> 則從前件結束當拍開始。","若前件是 a ##2 c，先找到 c 成功的那一拍，再往後一拍。"],
[2,"v",2,"組合程序中先對 temp 做非阻塞賦值，再立即用 temp 計算 y，最需要擔心什麼？","y 在此次程序執行中讀到更新前的 temp","temp 自動變成 0","所有工具必定拒絕編譯","一定能消除 latch","非阻塞更新排入 NBA，後續敘述讀的是尚未更新的值。組合邏輯通常用阻塞賦值並補全所有分支。","在 always_comb 內不要依賴自己寫入的暫存變數再次觸發整段計算。"],
[2,"C",2,"模 N 計數器使用 $clog2(N) 推導寬度。N=1 時應如何避免零寬意圖出錯？","特別處理 N=1，至少保留一位並令輸出維持 0","假設 [-1:0] 一定位寬為零","改成兩個時脈","直接讓計數自然溢位","$clog2(1)=0，而負索引範圍可能仍是合法且非零位寬的向量。參數設計應明確限定 N≥1，並處理退化情況。","對 N 不是 2 的冪的情況，如何保證不跑到無效狀態？"],
[3,"L",2,"一個有 n 個頂點、m 條邊、c 個連通分量的無向圖，最少要刪多少條邊才成為森林並保留各分量連通？","m - n + c","n - c","m - c","c - 1","每個分量可留下頂點數減一條邊，合計 n-c。因此多出 m-(n-c) 條。孤立點亦視為一個分量。","若還要拼成單一樹，需要另外加入 c-1 條跨分量邊。"],
[3,"P",2,"最大連續子陣列和若要求非空，為何不能把全域最佳值初始化為 0 並只取較大者？","全負數輸入可能錯誤選到空集合","這會令時間複雜度倍增","只能處理偶數長度","必定發生整數溢位","全負時正確答案為最大的單一元素。全域最佳值從首元素開始，才能排除不合法的空集合。","改成可以不選任何元素時，輸出定義會如何變化？"],
[3,"B",2,"三色排序將 a[i] 的 2 換到未分類區最右端後，為何不能直接 i++？","交換回來的值尚未分類","i 一定等於 0","右端必定是 1","需要重新排序整個左半部","左側交換回來的可能是已知 1，但右側換回來的位置原本還在未知區。直接跳過可能把 0 留在錯誤位置。","用 [1,2,0] 示範提前增加 i 會留下什麼結果。"],
[4,"T",2,"比較兩版 SSD 韌體的長時間錯誤率時，哪個分母較適合分析每次讀取出錯的機率？","同口徑下的讀取操作次數","只看韌體版本編號","只計算有錯誤的裝置數","只比較測試天數","若兩版本吞吐量不同，相同時長並不代表相同暴露量。先固定負載與錯誤定義，分別報錯誤數和讀取總次數。","若問題是每裝置每小時異常風險，分母應換成裝置小時。"],
[4,"T",2,"同一項 SSD 測試僅在版本 B 失敗，怎樣驗證是否真的由韌體變更造成？","控制樣本與前置狀態，交叉跑 A、B 並記錄可重現條件","只把 B 的失敗全部重跑到成功","換掉所有硬體後只跑 A","只比對編譯時間","SSD 的填充程度、磨耗、溫度與前一輪狀態都可能影響結果。以相同條件多次重跑、改變順序，必要時縮小差異版本。","若升版後修改了媒體格式，先確認安全的還原方式和相容性，避免污染比較。"]
)
