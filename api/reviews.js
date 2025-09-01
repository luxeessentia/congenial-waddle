import fs from "fs/promises";
const FILE = new URL("../data/reviews.json", import.meta.url);
async function read(){ try{ const raw = await fs.readFile(FILE,"utf8"); return JSON.parse(raw); }catch{return []} }
async function write(d){ await fs.writeFile(FILE, JSON.stringify(d,null,2),"utf8"); }
export default async function handler(req,res){
  res.setHeader("Access-Control-Allow-Origin","*");
  if(req.method==="GET"){ const all = await read(); const approved = all.filter(r=> r.status==="approved"); return res.status(200).json({ ok:true, data: approved }); }
  if(req.method==="POST"){ const body = req.body || {}; const entry = { id:"r_"+Date.now(), name:body.name||"Anon", rating:body.rating||5, review:body.review||"", highlights:body.highlights||[], status:"pending" }; const data = await read(); data.push(entry); await write(data); return res.status(200).json({ ok:true, data:entry }); }
  res.status(405).json({ ok:false });
}
