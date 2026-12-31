const fs = require('node:fs')
const lib = require('lucide')
const list = 'LayoutGrid Library BookOpen Timer BriefcaseBusiness FileUser Bookmark BookmarkCheck Settings2 Settings Search X ChevronRight ChevronLeft ChevronDown ArrowRight ArrowUpRight ArrowLeft CalendarDays CalendarCheck Flame Zap Target CircleCheck Check CheckCheck CircleX TriangleAlert RotateCcw RefreshCw Play SlidersHorizontal Cpu Braces CircuitBoard Network HardDrive Layers Database MessageCircleMore MessagesSquare Boxes CodeXml Code SquareTerminal Binary Microchip GitBranch Workflow ListFilter ListChecks NotebookPen StickyNote Clock History ChartNoAxesColumn ChartSpline Activity Trophy ExternalLink Download Upload Copy ClipboardCheck Pencil Trash2 Plus Sun Moon Menu Brain Lightbulb CircleHelp Sparkles ShieldCheck Save CloudOff Building2 MonitorCheck FileText Mail MapPin FolderOpen BookMarked BookOpenCheck BookHeart Flag Link LockKeyhole Info PanelTop Share2 MoveRight Circle Power List Restart Pause AlarmClock Send Minus Waves BookOpenText PencilLine Filter NotepadText Laptop Phone Smartphone ChartColumn ChartPie SquareCheckBig Square Loader CircleAlert Keyboard Undo2 ArrowDownToLine Monitor SmartphoneNfc ListRestart Goal'.split(' ')
const map={}
for (let name of list) {
 if(!lib[name]) {console.warn(name);continue}
 map[name]=lib[name].map(([tag,attr])=>'<'+tag+' '+Object.entries(attr).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')
}
fs.writeFileSync('docs/icons.js','/* Lucide | ISC license in lucide.txt */\nconst icons='+JSON.stringify(map))
fs.copyFileSync(require.resolve('lucide').replace(/dist[\\/].*/, 'LICENSE'),'docs/lucide.txt')
