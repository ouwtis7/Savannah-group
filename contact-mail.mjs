import nodemailer from 'nodemailer';
export const recipient='info@savannahgroup.com';
export function validateEnquiry(value){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Please complete the form.');
 const limits={name:100,email:150,organization:150,service:100,message:4000};const data={};
 for(const [key,max] of Object.entries(limits)){
  if(typeof value[key]!=='string'||value[key].length>max)throw Error('Please check the form fields and try again.');
  data[key]=value[key].trim();
 }
 if(!data.name||/[\r\n]/.test(data.name)||!data.service||/[\r\n]/.test(data.service)||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||data.message.length<10)throw Error('Enter your name, a valid email address, and a message of at least 10 characters.');
 return data;
}
export function buildMessage(data,from){return {from,to:recipient,replyTo:data.email,subject:`Website enquiry: ${data.service} — ${data.name}`,text:`${data.message}\n\nName: ${data.name}\nEmail: ${data.email}\nOrganization: ${data.organization||'Not specified'}\nArea of interest: ${data.service}`};}
export async function sendEnquiry(data){
 const {SMTP_HOST,SMTP_PORT='587',SMTP_USER,SMTP_PASS,SMTP_FROM}=process.env;
 if(!SMTP_HOST||!SMTP_USER||!SMTP_PASS||!SMTP_FROM)throw Object.assign(Error('SMTP is not configured'),{code:'NOT_CONFIGURED'});
 const port=Number(SMTP_PORT);
 if(![465,587,25,2525].includes(port))throw Object.assign(Error('Invalid SMTP port'),{code:'NOT_CONFIGURED'});
 const transport=nodemailer.createTransport({host:SMTP_HOST,port,secure:port===465,requireTLS:port!==465,auth:{user:SMTP_USER,pass:SMTP_PASS},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:20000,disableFileAccess:true,disableUrlAccess:true});
 const result=await transport.sendMail(buildMessage(data,SMTP_FROM));
 if(!result.accepted?.some(address=>String(address).toLowerCase()===recipient))throw Error('Recipient rejected');
}
