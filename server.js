// Local server: YouTube embeds fail on file:// pages
const http=require('http'),fs=require('fs'),path=require('path');
module.exports=ready=>http.createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Referrer-Policy':'strict-origin-when-cross-origin'});
  res.end(fs.readFileSync(path.join(__dirname,'public','index.html')));
}).listen(47815,'127.0.0.1',()=>ready('http://localhost:47815'));
if(require.main===module)module.exports(u=>console.log('Open '+u));
