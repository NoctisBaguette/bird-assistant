// From a verified client root, pass projected light/dark directories with BIRD_CAPTURE_DATA_OUT=1.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const gestures=require(path.resolve('.test-build/services/paper-gesture.js'));
async function sweep(dir) {
 const rows=[],browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-gpu']});
 try{
 const page=await browser.newPage({deviceScaleFactor:process.env.FILM?2:1});
 await page.addInitScript('window.bounds='+gestures.paperCloudBounds.toString()+';window.pose='+gestures.paperSharePose.toString());
 const views=JSON.parse(fs.readFileSync(path.join(dir,'source-routes.json'))).filter(x=>x.state==='journalArmed');
 for(const v of views){
 const movie=process.env.FILM&&v.filename.includes('pura-')&&v.theme==='light';
 if(process.env.FILM&&!movie)continue;
 await page.setViewportSize({width:v.width,height:v.height});
 const file=path.resolve(dir,v.filename);
 const {headerHeight,homeTiny}=JSON.parse(fs.readFileSync(file.replace('.html','.data.json'))).data;
 await page.goto(pathToFileURL(file).href);
 const row=await page.evaluate(async ({headerHeight,homeTiny})=>{
 await document.fonts.ready;for(const a of document.getAnimations())if(Number.isFinite(a.effect.getTiming().iterations))a.finish();
 await new Promise(r=>setTimeout(r,50));
 const $=k=>document.querySelector(k),h=$('.library-heading'),l=$('.library-shelf-links'),c=$('.deck-active .deck-card'),f=$('.paper-cloud'),w=$('.cloud-whisper');
 const r=c.getBoundingClientRect(),b=bounds(headerHeight,h.getBoundingClientRect().bottom,l.getBoundingClientRect().bottom,r.top,homeTiny);
 f.style.top=b.top+'px';f.style.height=b.height+'px';
 const start=r.top,end=f.getBoundingClientRect().bottom;
 window.paint=p=>{
 const s=pose(p,r.top+r.height*.6,r.width,r.height,b.top,b.bottom);
 c.style.cssText=s.style;f.style.opacity=s.fog;w.style.opacity=Math.max(0,2*s.fog-1);
 h.style.opacity=Math.max(0,1-2*s.fog);h.classList.toggle('shelf-under-cloud',s.fog>=.5);
 l.classList.toggle('shelf-under-cloud',s.fog>0);
 const hint=$('.paper-share-hint span');if(hint)hint.textContent=p>=1?'松手，让这一页飞向分享':'上划分享 · 下划删除';
 return {top:c.getBoundingClientRect().top,opacity:+getComputedStyle(f).opacity,hidden:getComputedStyle(h).visibility==='hidden'||+getComputedStyle(h).opacity===0};
 };
 let contact,firstFull,headingHidden=false;
 for(let i=0;i<=200;i++){
 const q=paint(i/200);
 if(q.opacity>=1&&firstFull==null)firstFull=i;
 if(q.top<=end&&contact==null){contact=i;headingHidden=q.hidden}
 }
 paint(0);return {start,end,contact,firstFull,headingHidden};
 },{headerHeight,homeTiny});
 rows.push({file:v.filename,...row});
 if(movie){
 fs.mkdirSync(process.env.FILM,{recursive:true});
 for(let i=0;i<100;i++){
 const x=i<10?0:i<30?(i-10)/100:i<43?.2:i<87?.2+.8*(i-43)/44:1;
 await page.evaluate(x=>paint(x),x);
 await page.screenshot({path:path.join(process.env.FILM,String(i).padStart(3,'0')+'.png')});
 }
 }
 }
 const bad=rows.filter(r=>r.firstFull==null||r.contact==null||r.contact<r.firstFull||!r.headingHidden);
 console.log(dir,rows.length,bad.length,bad.slice(0,2));
 fs.writeFileSync(path.join(dir,process.env.FILM?'movie-sample.json':'fog.json'),JSON.stringify(rows,null,1));
 if(!rows.length||bad.length)process.exitCode=1;
 }finally{await browser.close()}
}
Promise.all(process.argv.slice(2).map(sweep)).catch(e=>{console.error(e);process.exitCode=1});
