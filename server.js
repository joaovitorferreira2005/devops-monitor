const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
function createServer(){
 let failed=false, total=0, errors=0; const start=Date.now(), logs=[];
 return http.createServer((req,res)=>{
 const begin=process.hrtime.bigint(); const url=req.url; total++;
 function send(status,data,type='application/json'){
 res.writeHead(status,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store'});res.end(type==='application/json'?JSON.stringify(data):data);
 if(status>=500)errors++; const entry={hora:new Date().toISOString(),metodo:req.method,rota:url,status,ms:Number(process.hrtime.bigint()-begin)/1e6}; logs.unshift(entry);if(logs.length>100)logs.pop();console.log(JSON.stringify(entry));}
 if(req.method==='POST' && url==='/api/falha'){failed=true;return send(200,{failed});}
 if(req.method==='POST' && url==='/api/recuperar'){failed=false;return send(200,{failed});}
 if(req.method==='GET' && url==='/health')return send(failed?503:200,{status:failed?'indisponivel':'online'});
 if(req.method==='GET' && url==='/api/metrics')return send(200,{uptime:Math.floor((Date.now()-start)/1000),total,errors,memory:Math.round(process.memoryUsage().rss/1048576),logs:logs.slice(0,30)});
 if(req.method==='GET' && url==='/')return send(200,fs.readFileSync(path.join(__dirname,'public','index.html'),'utf8'),'text/html');
 return send(404,{error:'Rota inexistente'});
 });
}
if(require.main===module)createServer().listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('DevOps Monitor iniciado'));
module.exports={createServer};
