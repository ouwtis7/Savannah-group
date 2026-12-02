import {serveVideo} from './serve-video.mjs';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {loadEnvFile} from 'node:process';
import {validateEnquiry,sendEnquiry} from './contact-mail.mjs';
try{loadEnvFile('.env');}catch(error){if(error.code!=='ENOENT')throw error;}
const root=path.resolve('dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml'};
const attempts=new Map();
const reply=(res,status,message)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({message}));};
http.createServer(async(req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 if(pathname==='/api/contact'){
  if(req.method!=='POST'){res.setHeader('Allow','POST');reply(res,405,'Use the contact form to send a message.');return;}
  if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host){reply(res,403,'Please submit using this website.');return;}}catch{reply(res,403,'Invalid request.');return;}}
  if(!req.headers['content-type']?.startsWith('application/json')){reply(res,415,'Invalid request format.');return;}
  const now=Date.now();for(const [key,value] of attempts)if(value.until<now)attempts.delete(key);
  const key=req.socket.remoteAddress;const count=attempts.get(key)||{count:0,until:now+600000};
  if(count.count>=5){reply(res,429,'Too many attempts. Please try again in 10 minutes.');return;}
  count.count++;attempts.set(key,count);
  let body='';let data;
  try{let size=0;for await(const chunk of req){size+=chunk.length;if(size>20000){reply(res,413,'Your message is too long. Please shorten it.');return;}body+=chunk.toString();}data=validateEnquiry(JSON.parse(body));}
  catch(error){reply(res,400,error instanceof SyntaxError?'Invalid form data.':error.message);return;}
  try{await sendEnquiry(data);reply(res,200,'Thank you. Your enquiry has been sent to Savanna Group.');}
  catch(error){console.error('Contact delivery failed:',error.code||'DELIVERY_FAILED');reply(res,error.code==='NOT_CONFIGURED'?503:502,'Your message could not be sent. Please try again later or email info@savannahgroup.com.');}
  return;
 }
 try{const decoded=decodeURIComponent(pathname);const file=path.resolve(root,'.'+(decoded==='/'?'/index.html':decoded));if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}if(path.extname(file)==='.mp4'){await serveVideo(req,res,file);return;}const bytes=await readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(bytes);}catch{res.writeHead(404);res.end('Not found');}
}).listen(Number(process.env.PORT)||4173,process.env.HOST||'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+(process.env.PORT||4173)));
