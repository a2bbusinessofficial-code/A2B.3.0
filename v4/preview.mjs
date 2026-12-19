import {preview} from 'vite'
import {readFileSync,existsSync} from 'node:fs'
const redirects=new Map(readFileSync('dist-v4/_redirects','utf8').split(/\r?\n/).map(x=>x.split(/\s+/)).filter(x=>x[2]==='301'))
const server=await preview({configFile:false,appType:'mpa',build:{outDir:'dist-v4'},preview:{host:'127.0.0.1',port:4174,strictPort:true},plugins:[{
 name:'review-routes',
 configurePreviewServer(server){
  server.middlewares.use((req,res,next)=>{
   const {pathname,search}=new URL(req.url,'http://localhost')
   const path=pathname.replace(/\/$/,'')
   const target=redirects.get(path)
   res.setHeader('X-Robots-Tag','noindex, nofollow')
   if(target){res.writeHead(301,{Location:target+search});return res.end()}
   if(path.startsWith('/a2b/'))req.url='/a2b/'+search
   else if(pathname.startsWith('/downloads/'))res.setHeader('Content-Disposition','attachment')
   else if(!existsSync('dist-v4'+decodeURI(pathname))||pathname==='/404.html'){
    res.writeHead(404,{'Content-Type':'text/html;charset=utf-8'})
    return res.end(readFileSync('dist-v4/404.html'))
   }
   next()
  })
 }
}]})
server.printUrls()
