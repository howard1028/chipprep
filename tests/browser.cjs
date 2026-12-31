const {chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const root=path.resolve('docs')
async function withPage(fn,url){
 const server=http.createServer((req,res)=>{
  let p=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'))
  if(!p.startsWith(root+path.sep)||!fs.existsSync(p)){res.writeHead(404);res.end('missing');return}
  res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'})[path.extname(p)]+';charset=utf-8')
  res.end(fs.readFileSync(p))
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 let b
 try{
  b=await chromium.launch({channel:'chrome',headless:true})
  const p=await b.newPage({viewport:{width:1440,height:1000},locale:'zh-TW',timezoneId:'Asia/Taipei'})
  p.setDefaultTimeout(4000)
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.log(e)})
  p.on('console',msg=>{if(msg.type()==='error')console.log(msg.text())})
  const target=url||'http://127.0.0.1:'+server.address().port+'/'
  await p.goto(target,{waitUntil:'domcontentloaded',timeout:25000})
  await fn(p,target)
  if(errors.length)throw Error(errors.join('\n'))
 }finally{await b?.close();server.close()}
}
module.exports=withPage
if(require.main===module)withPage(async p=>{
 await p.waitForSelector('.hero')
 for(const w of [1440,1024,390]){
 await p.setViewportSize({width:w,height:w===390?920:960})
 await p.screenshot({path:'tmp/home'+w+'.png'})
 }
 console.log(await p.title())
},process.argv[2])
