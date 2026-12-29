'use strict';
// Work exclusively on a detached page. A book may have other pages, layers
// and source media that must never enter the suggestion request.
const Layout=(()=>{
 const P=PaperKit;
 let current;
 function release(){current=null;}
 const button=(id,label,css='secondary')=>btn('sd:plan.'+id,label,css);
 function open(book,commit,ratios){
  const leaf=P.journalPageDocument(book),photos=leaf.elements.filter(e=>e.type==='photo');
  const state={book,leaf,photos,commit,pending:0,choice:null,answer:null,ratios,ratio:book.ratio};
  current=state;
  const details=StoryBook.canExpand(book,leaf);
  const options=['原稿','主图','错落','对照'].map((t,i)=>'<button data-act="sd:plan.v'+i+'" aria-pressed="'+(i===0)+'"><i></i>'+t+'</button>').join('');
  sheet('页面排版','', '<section id="plan"><div class="plan-stage"><div class="plan-preview">'+paperFace('proof',leaf.width,leaf.height)+'</div>'+
   '<div id="planPages" hidden></div><div class="plan-variants">'+options+'</div></div>'+
   '<div class="plan-options"><div class="plan-line"><b>整册画幅</b><div class="kit-grid">'+ratios.map((r,i)=>button('r'+i,r,'ratio')).join('')+'</div></div>'+
   '<div class="plan-line"><b>AI 排版</b><small>通义千问 · 最多选四张</small></div>'+
   (photos.length?'<div class="plan-photos">'+photos.map((e,i)=>'<button data-act="sd:plan.p'+i+'" aria-label="照片 '+(i+1)+'" aria-pressed="'+(i<4)+'"><img decoding="async" src="'+esc(tileSource(e.src))+'" alt=""></button>').join('')+'</div>':'')+
   (details?'<label class="book-split"><input type="checkbox" id="planDetail" '+(book.version===2?'checked':'')+'><span>为所选照片写内页<small>'+(book.version===2?'只填入匹配的空白内页':'另建逐图内页，预览后再应用')+'</small></span></label>':'')+
   '<textarea id="planWords" rows="1" maxlength="400" placeholder="'+(photos.length>1?'第二张作主图，写两句水面的细节':photos.length?'突出主图，写两句观察细节':'写下观察细节，整理成一段手记')+'" aria-label="给千问的要求"></textarea>'+
   '<small id="planNote" role="status">生成时仅发送勾选照片的缩图、排版参数和输入的要求。原稿留在本机。</small>'+
   '<div id="planAnswer"></div><details><summary>更多排版操作</summary>'+btn('sd:arrange','直接切换本页排版','secondary top')+'</details></div>'+
   '<div class="pairs plan-actions">'+button('ask',SocialUI.own()?'生成建议':'连接鸟友号')+button('apply','应用本页','primary')+'</div></section>');
  state.root=$('#plan');
  const sheetNode=state.root.parentNode;
  sheetNode.classList.add('plan-sheet');
  const dismiss=sheetNode.querySelector('[data-act=close]');
  dismiss.className='plan-close';
  sheetNode.querySelector('h2').after(dismiss);
  const anchor=document.createElement('button');
  anchor.className='assist-open';
  anchor.dataset.act='sd:plan.assist';
  anchor.innerHTML=icon('quill',17)+'页面助手';
  dismiss.after(anchor);
  state.options=state.root.querySelector('.plan-options');
  $('#planWords').oninput=()=>{invalidate(state);Typing.schedule();};
  if(details)$('#planDetail').onchange=()=>invalidate(state);

  preview(state,leaf);
 }
 const live=s=>current===s&&s.root.isConnected;
 const note=t=>$('#planNote').textContent=t;
 function invalidate(s){
  if(!s.answer)return;
  s.answer=null;s.detail=null;s.mode=null;s.dirty=false;
  s.options.classList.remove('plan-alert');
  s.root.querySelectorAll('.plan-variants button').forEach((b,i)=>b.setAttribute('aria-pressed',i===0));
  $('#planAnswer').textContent='';s.options.classList.remove('suggested');
  note('要求或照片已更改，请重新生成。');
  preview(s,s.leaf);
 }
 function local(s,i,design){
  const copy=P.copy(s.leaf);
  if(!s.photos.length||s.photos.length>6)throw Error('照片排版适用于一至六张照片。');
  copy.variant=i;
  if(design)copy.style=design.style;
  if(P.managedPage(copy)){
   const plan={...design};
   if(copy.backgroundImage)delete plan.paper;
   if(!P.composePage(copy,plan))throw Error('这版放不下，试试另一种布局。');
  }else{
   // Freeform pages keep their media, ink and hand-positioned layers.
   copy.style=s.leaf.style;
   P.reflowJournalPhotos(copy);
  }
  return copy;
 }
 async function preview(s,leaf,detail=null,at=0){
  const n=++s.pending,apply=$('[data-act="sd:plan.apply"]');
  apply.disabled=true;s.choice=null;
  s.composition=leaf;s.detail=detail;
  const pages=$('#planPages');
  pages.hidden=!detail;
  s.root.classList.toggle('book-proof',!!detail);
  pages.innerHTML=detail?[null,...detail.changed].map((id,i)=>'<button data-act="sd:plan.show'+i+'" aria-pressed="'+(at===i)+'">'+(i?'第 '+(detail.next.pages.findIndex(p=>p.id===id)+1)+' 页':'封面')+'</button>').join(''):'';
  $('#proof').setAttribute('aria-busy','true');
  const resizing=s.ratio!==s.book.ratio;
  s.root.querySelectorAll('.ratio').forEach((b,i)=>b.setAttribute('aria-pressed',s.ratios[i]===s.ratio));
  apply.querySelector('span').textContent=resizing?'确认整册画幅':detail?'应用封面与内页':'应用本页';
  const buf=document.createElement('canvas');
  try{
   const next=P.copy(detail?detail.next:s.book);
   for(const key of ['style','background','variant','elements','strokes','headingId','paper','backgroundImage']){
    if(leaf[key]===undefined)delete next[key];else next[key]=P.copy(leaf[key]);
   }
   P.syncJournalPages(next);
   if(!P.validJournal(next))throw Error('版面超出限制，保留原稿。');
   if(resizing){
    P.changeJournalRatio(next,s.ratio);
    for(const p of [next,...(next.pages||[])]){
     const bg=p.backgroundImage;
     if(!bg)continue;
     const preset=P.journalPresets.find(o=>Object.values(o.variants).some(v=>bg.src.endsWith('/'+v.file)));
     if(preset)Object.assign(bg,{src:'/journal/assets/papers/'+preset.variants[s.ratio].file,iw:next.width,ih:next.height});
    }
    P.syncJournalPages(next);
    if(!P.validJournal(next))throw Error('当前画幅放不下，请保留原画幅。');
   }
   const proof=detail&&at?P.journalPageDocument(next,detail.changed[at-1]):resizing?P.journalPageDocument(next):leaf;
   buf.width=proof.width;buf.height=proof.height;
   await P.renderJournal(buf,proof);
   if(!live(s)||n!==s.pending)return;
   const old=$('#proof'),face=old.cloneNode(false);
   face.width=buf.width;face.height=buf.height;
   await showPaper(face,buf);
   if(!live(s)||n!==s.pending)return;
   face.removeAttribute('aria-busy');old.replaceWith(face);face.dataset.ready='yes';
   if(leaf!==s.leaf||resizing){s.choice=next;apply.disabled=false;}
  }catch(e){if(live(s)&&n===s.pending){$('#proof').removeAttribute('aria-busy');note(e.message||'预览失败，请换一种版式。');}}
 }
 async function thumb(src){
  let image;
  if(src.startsWith('staged/')||src.startsWith('data:')){
   // Ephemeral post attachments and flattened pages must not enter the book cache.
   image=new Image();
   await new Promise((ok,no)=>{image.onload=ok;image.onerror=()=>no(Error('照片暂不可读，请重新选择。'));image.src=src;});
  }else image=await P.loadCanvasImage(null,src);
  const c=document.createElement('canvas'),k=Math.min(1,960/Math.max(image.naturalWidth,image.naturalHeight));
  c.width=Math.max(1,Math.round(image.naturalWidth*k));c.height=Math.max(1,Math.round(image.naturalHeight*k));
  c.getContext('2d').drawImage(image,0,0,c.width,c.height);
  const url=await encodePaper(c,.78);
  if(!url.startsWith('data:image/jpeg;')||url.length>1398100)throw Error('无法生成缩图，请换一张照片。');
  return url;
 }
 function review(s){
  const {result,detail}=s.answer;
  const title='<label>页标题<input id="planTitle" maxlength="40" value="'+esc(result.title)+'"></label>';
  const body='<label>概述<textarea id="planBody" rows="3" maxlength="600">'+esc(result.body)+'</textarea></label>';
  const caps=(result.captions||[]).map((c,i)=>{
   const j=s.photos.findIndex(p=>p.id===c.id);
   return '<label>照片 '+(j+1)+' · 图注<input data-cap="'+i+'" maxlength="20" value="'+esc(c.text)+'"></label>'+
    (detail?'<label>内页文字<textarea rows="3" maxlength="200" data-prose="'+i+'">'+esc(c.note||c.text)+'</textarea></label>':'');
  }).join('');
  const multi=detail&&caps;
  const lead=result.design.lead&&s.photos.findIndex(p=>p.id===result.design.lead)+1;
  const ideas=[lead?'主图 · 照片 '+lead:'',({side:'图文分栏',columns:'并排',stack:'上下'})[result.design.layout]].filter(Boolean);
  $('#planAnswer').innerHTML='<div class="pairs">'+(s.photos.length?button('design','只排版'):'')+button('words',multi?'仅封面图文':'采用图文')+'</div>'+
   (multi?button('book','预览封面和内页','primary top'):'')+
   '<div class="plan-review"><b>'+esc(result.title||'文字建议')+'</b><small>'+esc(ideas.join(' · '))+'</small><p>'+esc(result.body)+'</p>'+
   '<details><summary>修改文字与图注</summary>'+title+body+caps+button('proof','更新预览','secondary top')+'</details></div>';
  $('#planAnswer').oninput=()=>{
   s.pending++;s.choice=null;s.dirty=true;s.detail=null;
   s.root.classList.remove('book-proof');
   $('[data-act="sd:plan.apply"]').disabled=true;
   $('#planPages').hidden=true;$('#proof').removeAttribute('aria-busy');
   note('文字已修改，请点「更新预览」。');
  };
 }
 function offer(s,mode){
  const {result,ids,directions}=s.answer;
  s.options.classList.remove('plan-alert');
  const words=mode!=='design';
  s.pending++;s.choice=null;$('[data-act="sd:plan.apply"]').disabled=true;
  s.mode=mode;s.dirty=true;s.detail=null;$('#planPages').hidden=true;
  let leaf,detail;
  if(words){
   const draft=P.copy(result);
   draft.title=$('#planTitle').value.trim();draft.body=$('#planBody').value.trim();
   if(!draft.body)throw Error('请保留有效的概述。');
   for(const [i,c] of (draft.captions||[]).entries()){
    c.text=$('[data-cap="'+i+'"]').value.trim();
    if(!c.text)throw Error('图注不能为空。');
    const el=$('[data-prose="'+i+'"]');
    if(el)c.note=el.value.trim();
   }
   const context={docId:s.leaf.id,before:P.journalFingerprint(s.leaf),destination:'overview',placement:0,
    includeTitle:!!draft.title,includeCaptions:true,photoIds:ids,purpose:'照片手帐',directions};
   leaf=P.applyJournalWriting(s.leaf,context,draft,!!s.photos.length).document;
   if(mode==='book')detail=StoryBook.expand(s.book,leaf,{...s.answer,result:draft});
   $('#planAnswer b').textContent=draft.title||'文字建议';
   $('#planAnswer p').textContent=draft.body;
  }else leaf=local(s,result.design.variant,{...result.design,...directions});
  s.dirty=false;
  s.root.querySelectorAll('.plan-variants button').forEach(el=>el.setAttribute('aria-pressed',false));
  s.root.querySelectorAll('#planAnswer button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.act==='sd:plan.'+mode));
  note(detail?'封面及 '+detail.changed.length+' 个内页可逐页核对，应用后可一起撤销。':words?'仅更新本页概述和图注，手帐名称不变。':P.managedPage(leaf)?'仅应用版式，保留原文。':'自由画布保留手动图层，按建议重排照片。');
  preview(s,leaf,detail);
 }
 function waiting(s,active){
  s.root.classList.toggle('thinking',active);
  s.root.setAttribute('aria-busy',String(active));
  s.root.parentNode.querySelector('.assist-open').disabled=active;
  s.root.querySelectorAll('.plan-photos button,textarea,input,.plan-variants button,.ratio,#planAnswer button').forEach(b=>b.disabled=active);
  $('[data-act="sd:plan.ask"] span').textContent=active?'停止等待':s.answer?'重新生成':'生成建议';
  if(!active)s.request=null;
 }
 function stop(s){
  const sent=s.sent;
  waiting(s,false);
  note(sent?'已停止等待，已发送的请求可能仍计入额度。':'已停止准备照片，尚未发送。');
  s.options.classList.add('plan-alert');s.options.scrollTop=0;
  preview(s,s.leaf);
 }
 async function ask(s){
  if(!SocialUI.own()){
   if(!online){online=true;native.permission(true);}
   release();
   return SocialUI.act('account');
  }
  const prompt=$('#planWords').value.trim();
  const picks=s.photos.filter((_,i)=>$('[data-act="sd:plan.p'+i+'"]').getAttribute('aria-pressed')==='true');
  if(!picks.length&&!prompt)return note('请选择照片或填写要求。');
  const ids=picks.map(p=>p.id),detail=!!(picks.length&&$('#planDetail')&&$('#planDetail').checked);
  const owner=SocialUI.memberId();
  const payload=StoryBook.brief(s,picks,prompt,detail),images=payload.images;
  if(Array.from(payload.prompt).length>2000)return note('请缩短要求后重试。');
  s.pending++;s.choice=null;$('[data-act="sd:plan.apply"]').disabled=true;
  s.answer=null;s.detail=null;s.dirty=false;s.composition=s.leaf;
  $('#planAnswer').textContent='';$('#planPages').hidden=true;
  s.options.classList.remove('suggested');
  s.options.classList.add('plan-alert');s.options.scrollTop=0;
  s.root.classList.remove('book-proof');
  const token=s.request=Symbol(),active=()=>live(s)&&s.request===token;
  s.sent=false;
  waiting(s,true);note('正在整理画面和图注…');
  try{
   for(let i=0;i<picks.length;i++){
    note('正在准备缩图 '+(i+1)+' / '+picks.length);
    images.push({id:'p'+i,label:'照片 '+(i+1),dataUrl:await thumb(picks[i].src)});
    if(!active())return;
   }
   if(!active())return;
   if(owner!==SocialUI.memberId())throw Error('账号已切换，请重新生成。');
   note('千问正在整理画面与图注，概述上限 '+payload.maxChars+' 字。');
   s.sent=true;
   const raw=await SocialUI.call('journalAI',{...payload,owner});
   if(!active())return;
   if(owner!==SocialUI.memberId())throw Error('账号已切换，请重新生成。');
   if(images.length&&(!raw||JSON.stringify(raw.imageReceipt)!==JSON.stringify(images.map(p=>p.id))))throw Error('返回照片与本次选择不符，已保留原稿。');
   const result=P.parseJournalSuggestion(raw,payload),map=id=>ids[images.findIndex(row=>row.id===id)];
   if(detail&&(!result.captions||result.captions.length!==ids.length))throw Error('逐图说明不完整，请重新生成或取消内页选项。');
   if(result.design.lead)result.design.lead=map(result.design.lead);
   for(const item of [...(result.design.prints||[]),...(result.captions||[])])item.id=map(item.id);
   const directions=P.photoDirections(prompt,ids);
   if(directions.tilt===0)for(const item of result.design.prints||[])item.rotation=0;
   s.answer={result,ids,directions,detail,owner};
   review(s);
   s.options.classList.remove('plan-alert');
   s.options.classList.add('suggested');
   offer(s,detail&&result.captions&&result.captions.length?'book':s.photos.length?'design':'words');
   s.options.scrollTop=0;
  }catch(e){
   if(active()){
    note(e.message||Coauthor.explain(e)||'生成失败，可以重试或使用本机排版。');
    s.options.classList.add('plan-alert');s.options.scrollTop=0;
    if(!s.answer)preview(s,s.leaf);
   }
  }finally{if(active())waiting(s,false);}
 }
 function act(arg){
  const s=current;
  if(!s||!live(s))return;
  const i=+arg.slice(1);
  try{
   if(s.request)return arg==='ask'?stop(s):undefined;
   if(s.answer&&s.answer.owner!==SocialUI.memberId()){
    invalidate(s);return note('账号已切换，请重新生成。');
   }
   if(arg.startsWith('show')&&s.detail)return preview(s,s.composition,s.detail,+arg.slice(4));
   if(arg[0]==='r'&&s.ratios[i]){
    if(s.dirty)return note('请先更新文字预览，再切换画幅。');
    s.ratio=s.ratios[i];
    note(s.ratio===s.book.ratio?'已恢复原画幅。':'确认后将调整整册画幅，其他页面的内容保留。');
    return preview(s,s.composition,s.detail);
   }
   if(arg==='apply'){if(s.choice)s.commit(s.choice);return;}
   if(arg==='assist'){
    if(!SocialUI.own()){
     if(!online){online=true;native.permission(true);}
     release();return SocialUI.act('account');
    }
    if(s.choice||s.dirty)return note('请先应用当前预览，或恢复原稿和原画幅后再打开页面助手。');
    return PageAssistant.open(s.book,s.commit,()=>live(s)&&page==='studio');
   }
   if(arg==='ask')return ask(s);
   if(arg==='proof')return offer(s,s.mode==='book'?'book':'words');
   if(['words','design','book'].includes(arg))return offer(s,arg);
   if(arg[0]==='p'){
    const el=$('[data-act="sd:plan.'+arg+'"]'),picked=el.getAttribute('aria-pressed')==='true';
    if(!picked&&s.root.querySelectorAll('.plan-photos [aria-pressed=true]').length>=4)return note('每次最多选四张。');
    el.setAttribute('aria-pressed',!picked);invalidate(s);return;
   }
   if(arg[0]==='v'){
    const leaf=i?local(s,i):s.leaf;
    s.options.classList.remove('plan-alert');
    s.dirty=false;
    s.root.querySelectorAll('.plan-variants button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    s.root.querySelectorAll('#planAnswer button').forEach(b=>b.setAttribute('aria-pressed',false));
    note(i?'本机预览 · 仅调整当前页。生成建议会发送所选缩图、要求和排版参数。':'正在查看原稿。生成建议会发送所选缩图、要求和排版参数。');
    preview(s,leaf);
   }
  }catch(e){note(e.message);}
 }
 return {open,act,release,thumb};
})();
