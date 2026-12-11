import nodemailer from "nodemailer";

const recent = new Map<string,number>();
export async function POST(req: Request) {
  const fail = (status:number) => new Response(null,{status});
  const origin = req.headers.get("origin");
  if(!origin || !URL.canParse(origin) || new URL(origin).host !== req.headers.get("host") || !/^https?:/.test(origin) ||
    req.headers.get("content-type") !== "application/json") return fail(403);
  if(Number(req.headers.get("content-length") || Infinity)>24000) return fail(413);
  const data = await req.json().catch(()=>null);
  if(!data || data.website || ![data.person,data.email,data.message].every(v=>typeof v==="string" && v.trim())) return fail(400);
  const {person,email,message}=data;
  if(person.length>80 || /[\r\n]/.test(person) || message.length>2000 || email.length>254 ||
     !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) return fail(400);
  const {SMTP_HOST:host,SMTP_USER:user,SMTP_PASS:pass,CONTACT_TO:to}=process.env;
  if(!host || !user || !pass || !to) return fail(503);
  const now=Date.now(), key=req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for") || "local";
  for(const [ip,expires] of recent) if(expires<=now) recent.delete(ip);
  if(recent.has(key)) return fail(429);
  recent.set(key,now+30000);
  try {
    const smtp=nodemailer.createTransport({host,port:465,secure:true,auth:{user,pass},connectionTimeout:8000,greetingTimeout:8000,socketTimeout:12000});
    await smtp.sendMail({from:user,to,replyTo:email,subject:"【SPOTLIGHT Harmony】お問い合わせ",text:["お名前　"+person,"返信先　"+email,"",message].join("\n")});
    return new Response(null,{status:204});
  } catch {return fail(502);}
}
