import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {renderToString} from 'react-dom/server'
import Shop from './shop'
import Admin from './admin/page'
import {catalog} from './db'
import {publicOrigin} from './domain'
import {POST} from './api/route'
import {GET as wa} from './api/whatsapp/route'
import {GET as tg} from './api/telegram/route'
import {GET as mail} from './api/email/route'
import * as reply from './api/reply/route'
const safe=(x:any)=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const json=(x:any)=>JSON.stringify(x).replaceAll('<','\\u003c')
const routes=new Map([['GET /api/whatsapp',wa],['GET /api/telegram',tg],['GET /api/email',mail],['POST /api',POST],['GET /api/reply',reply.GET],['POST /api/reply',reply.POST]])
createServer(async(req,res)=>{
 const send=(body:any,status=200,type='text/plain; charset=utf-8')=>{res.writeHead(status,{'Content-Type':type});res.end(body)}
 try{
 res.setHeader('X-Content-Type-Options','nosniff')
 const url=new URL(req.url!,publicOrigin), path=url.pathname.replace(/\/+$/,'')||'/'
 if(path==='/health')return send('OK')
 if(path.startsWith('/api')){
 const run=routes.get(req.method+' '+path)
 if(!run)return send('Not found',404)
 const chunks=[];let n=0
 for await(const b of req){n+=b.length;if(n>3500000)return send('Too large',413);chunks.push(b)}
 const request=new Request(url,{method:req.method,headers:req.headers as any,body:n?Buffer.concat(chunks):undefined})
 const cookie=(v:string,ttl:number,secure=true)=>res.setHeader('Set-Cookie','kr='+v+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+ttl+(secure?'; Secure':''))
 const r=await run(request,{get:()=>({value:req.headers.cookie?.match(/(?:^|;\s*)kr=([^;]+)/)?.[1]}),set:(_:any,v:string,o:any)=>cookie(v,o.maxAge,o.secure),delete:()=>cookie('',0)})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));return
 }
 if(!['GET','HEAD'].includes(req.method!))return send('Method not allowed',405)
 if(/^\/(store\.(css|js)|(art|logos)\/[a-zA-Z0-9_.-]+\.(png|jpg|webp))$/.test(path)){
 const file=await readFile('public'+path).catch(()=>null)
 if(!file)return send('Missing',404)
 return send(file,200,({css:'text/css',js:'text/javascript',png:'image/png',jpg:'image/jpeg',webp:'image/webp'} as any)[path.split('.').pop()!])
 }
 if(path==='/robots.txt')return send('User-agent: *\nDisallow: /admin\nDisallow: /api\nSitemap: '+publicOrigin+'/sitemap.xml')
 const c=await catalog()
 if(path==='/sitemap.xml')return send('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...c.pages.map(x=>x.id),...c.products.map(x=>'product/'+x.id)].map(x=>'<url><loc>'+safe(publicOrigin+'/'+x)+'</loc></url>').join('')+'</urlset>',200,'application/xml')
 const product=c.products.find(x=>path==='/product/'+x.id),page=c.pages.find(x=>path==='/'+x.id),admin=path==='/admin'
 if(path!=='/'&&!admin&&!product&&!page)return send('Page not found',404)
 const data=admin?{admin:true}:{...c,product,page,settings:{...c.settings,whatsapp:'redirect',telegram:'redirect',email:'redirect'}}
 const body=renderToString(admin?<Admin/>:<Shop {...data}/>)
 const item=product||page||c.settings
 const meta=admin?'<meta name="robots" content="noindex">':'<link rel="canonical" href="'+safe(publicOrigin+path)+'"><meta name="description" content="'+safe(item.description)+'">'
 const schema=product?'<script type="application/ld+json">'+json({'@context':'https://schema.org','@type':'Product',name:product.name,description:product.description,image:new URL(product.image||'/',publicOrigin).href})+'</script>':''
 send('<!doctype html><html lang="en"><head><meta charset="utf-8">' + (admin ? '' : "<meta name=\"google-site-verification\" content=\"5SXVZnnmcngFaSxTcz6G7WgSvDWsq-T7R30ajqsZn2U\" /><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag(\"js\",new Date());window.dataLayer.push({\"gtm.start\":Date.now(),event:\"gtm.js\"});</script><script async src=\"https://www.googletagmanager.com/gtm.js?id=GTM-MZBWH9N2\"></script>") + '<meta name="viewport" content="width=device-width,initial-scale=1"><title>'+safe(admin?'Admin':item.title||item.name)+' | CodeCheap</title>'+meta+schema+'<link rel="stylesheet" href="/store.css"></head><body>' + (admin ? '' : "<noscript><iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-MZBWH9N2\" height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe></noscript>") + '<div id="root">'+body+'</div><script type="application/json" id="props">'+json(data)+'</script><script defer src="/store.js"></script></body></html>',200,'text/html; charset=utf-8')
 }catch(e){console.error(e.message);if(!res.headersSent)send('Service unavailable',503);else res.end()}
}).listen(Number(process.env.PORT||80),'0.0.0.0',()=>console.log('CodeCheap listening on '+(process.env.PORT||80)))
