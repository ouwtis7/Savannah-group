import {validateEnquiry,sendEnquiry} from '../contact-mail.mjs';
const reply=(res,status,message)=>{res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.statusCode=status;res.end(JSON.stringify({message}));};
const attempts=new Map();
export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return reply(res,405,'Use the contact form to send a message.');}
 if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return reply(res,403,'Please submit using this website.');}catch{return reply(res,403,'Invalid request.');}}
 if(!req.headers['content-type']?.startsWith('application/json'))return reply(res,415,'Invalid request format.');
 const now=Date.now();for(const [key,value] of attempts)if(value.until<now)attempts.delete(key);
 const key=req.headers['x-forwarded-for']||req.socket?.remoteAddress||'unknown',count=attempts.get(key)||{count:0,until:now+600000};if(count.count>=5)return reply(res,429,'Too many attempts. Please try again in 10 minutes.');count.count++;attempts.set(key,count);
 let data;try{let raw;if(req.body!==undefined)raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);else{raw='';for await(const chunk of req){raw+=chunk.toString();if(Buffer.byteLength(raw)>20000)return reply(res,413,'Your message is too long.');}}if(Buffer.byteLength(raw)>20000)return reply(res,413,'Your message is too long.');data=validateEnquiry(JSON.parse(raw));}catch{return reply(res,400,'Please check the form fields and try again.');}
 try{await sendEnquiry(data);return reply(res,200,'Thank you. Your enquiry has been sent to Savanna Group.');}catch(error){console.error('Contact delivery failed:',error.code||'DELIVERY_FAILED');return reply(res,error.code==='NOT_CONFIGURED'?503:502,'Your message could not be sent. Please try again later or email info@savannahgroup.com.');}
}
