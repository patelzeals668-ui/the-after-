/* Original photographic camera-move frames. No third-party product assets. */
const fs=require("node:fs/promises");
const path=require("node:path");
const crypto=require("node:crypto");
const root=path.resolve(__dirname,"..");
const dir=path.join(root,"public","experience","generated");
const inputs=["hero.jpg","manufacturing.jpg","cloud.jpg"];
const count=48,width=960,height=540,per=16;
(async()=>{
 let sharp;try{sharp=require("sharp")}catch(error){console.warn("Experience: sharp unavailable; canvas uses photo fallback.",error.message);return}
 const source=await Promise.all(inputs.map(file=>fs.readFile(path.join(root,"public","images",file))));
 const key=crypto.createHash("sha256").update("v1-48-960x540").update(Buffer.concat(source)).digest("hex");
 const stamp=path.join(dir,"manifest.json");
 try{const previous=JSON.parse(await fs.readFile(stamp,"utf8"));if(previous.key===key){await Promise.all(Array.from({length:count},(_,i)=>fs.access(path.join(dir,String(i).padStart(3,"0")+".webp"))));return}}catch{}
 await fs.mkdir(dir,{recursive:true});
 const prepared=await Promise.all(source.map(buffer=>sharp(buffer).rotate().resize(1200,675,{fit:"cover",position:"attention"}).toBuffer()));
 for(let i=0;i<count;i++){
  const shot=Math.floor(i/per),p=(i%per)/(per-1),smooth=p*p*(3-2*p);
  const w=Math.round(1200-160*smooth),h=Math.round(w*9/16);
  const left=Math.round((1200-w)*(shot===1?.65:.35)),top=Math.round((675-h)*.45);
  await sharp(prepared[shot]).extract({left,top,width:w,height:h}).resize(width,height).webp({quality:82}).toFile(path.join(dir,String(i).padStart(3,"0")+".webp"));
 }
 await fs.writeFile(stamp,JSON.stringify({key,count,width,height,source:"camera crops from existing context photographs; not real motion footage"}));
 console.log("Experience: prepared "+count+" local WebP frames.");
})().catch(error=>{console.warn("Experience frame generation failed; photo fallback remains available.",error.message)});
