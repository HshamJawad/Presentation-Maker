/* Presentation Maker — editable PowerPoint export.
 * Uses the locally bundled PptxGenJS library. Text and simple shapes remain
 * editable; photos and complex SVG visualizations are embedded as graphics.
 */
(function(global){
 "use strict";
 const doc=global.document;
 const button=doc.getElementById("pptxExportBtn");
 if(!button||button.dataset.pptxBound==="1")return;
 button.dataset.pptxBound="1";

 const PX_PER_IN=96;
 const cleanText=value=>String(value||"").replace(/\u00a0/g," ").replace(/[ \t]+\n/g,"\n").trim();
 const cssColor=value=>{
  const v=String(value||"").trim();
  if(!v||v==="transparent")return null;
  let m=v.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  if(m){
   const rgb=[m[1],m[2],m[3]].map(n=>Math.max(0,Math.min(255,Math.round(Number(n)))).toString(16).padStart(2,"0")).join("").toUpperCase();
   return {color:rgb,transparency:m[4]===undefined?0:Math.round((1-Number(m[4]))*100)};
  }
  if(/^#[0-9a-f]{3}$/i.test(v))return {color:v.slice(1).split("").map(x=>x+x).join("").toUpperCase(),transparency:0};
  if(/^#[0-9a-f]{6}$/i.test(v))return {color:v.slice(1).toUpperCase(),transparency:0};
  return null;
 };
 const rectOf=(el,rootRect)=>{
  const r=el.getBoundingClientRect();
  const left=Math.max(0,r.left-rootRect.left),top=Math.max(0,r.top-rootRect.top);
  const right=Math.min(rootRect.width,r.right-rootRect.left),bottom=Math.min(rootRect.height,r.bottom-rootRect.top);
  return {x:left,y:top,w:Math.max(0,right-left),h:Math.max(0,bottom-top),raw:r};
 };
 const dataUrlFromBlob=blob=>new Promise((resolve,reject)=>{
  const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error||new Error("تعذر قراءة الصورة"));reader.readAsDataURL(blob);
 });
 async function imageData(img){
  const src=img.currentSrc||img.src;
  if(!src)return null;
  if(/^data:image\//i.test(src))return src;
  try{
   const response=await fetch(src,{mode:"cors",credentials:"same-origin"});
   if(!response.ok)throw new Error("Image fetch failed");
   return await dataUrlFromBlob(await response.blob());
  }catch(error){
   try{
    const canvas=doc.createElement("canvas");
    canvas.width=img.naturalWidth||img.width;canvas.height=img.naturalHeight||img.height;
    if(!canvas.width||!canvas.height)return null;
    canvas.getContext("2d").drawImage(img,0,0);
    return canvas.toDataURL("image/png");
   }catch(_){console.warn("[PPTX] Skipped an image that cannot be embedded:",src);return null;}
  }
 }
 function svgData(svg){
  const clone=svg.cloneNode(true);
  const nodes=[clone,...clone.querySelectorAll("*")];
  const allowed=["fill","stroke","stroke-width","stroke-linecap","stroke-linejoin","font-family","font-size","font-weight","text-anchor","dominant-baseline","opacity","stop-color","stop-opacity","transform"];
  nodes.forEach(node=>{
   if(!node.getAttribute||node.tagName.toLowerCase()==="defs"||node.tagName.toLowerCase()==="style")return;
   const computed=global.getComputedStyle(node),styles=[];
   allowed.forEach(prop=>{
    const value=computed.getPropertyValue(prop);
    if(value&&value!=="none"&&value!=="normal")styles.push(prop+":"+value);
   });
   if(styles.length)node.setAttribute("style",(node.getAttribute("style")||"")+";"+styles.join(";"));
  });
  if(!clone.getAttribute("xmlns"))clone.setAttribute("xmlns","http://www.w3.org/2000/svg");
  if(!clone.getAttribute("width"))clone.setAttribute("width",Math.max(1,svg.getBoundingClientRect().width)+"px");
  if(!clone.getAttribute("height"))clone.setAttribute("height",Math.max(1,svg.getBoundingClientRect().height)+"px");
  const source=new XMLSerializer().serializeToString(clone);
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(source);
 }
 function addBox(slide,box,rect,scaleX,scaleY){
  const bg=cssColor(box.backgroundColor);
  const borders=["top","right","bottom","left"].map(side=>({
   width:parseFloat(box.getPropertyValue("border-"+side+"-width"))||0,
   color:cssColor(box.getPropertyValue("border-"+side+"-color"))
  }));
  const hasBorder=borders.some(b=>b.width>0&&b.color&&b.color.transparency<100);
  if((!bg||bg.transparency>=100)&&!hasBorder)return;
  const border=borders.find(b=>b.width>0&&b.color&&b.color.transparency<100);
  const radius=parseFloat(box.borderTopLeftRadius)||0;
  const fill=bg&&bg.transparency<100?{color:bg.color,transparency:bg.transparency}:{color:"FFFFFF",transparency:100};
  const line=border?{color:border.color.color,transparency:border.color.transparency,width:Math.max(.35,border.width*.75)}:{color:"FFFFFF",transparency:100,width:0};
  slide.addShape(radius>4?"roundRect":"rect",{
   x:rect.x*scaleX,y:rect.y*scaleY,w:rect.w*scaleX,h:rect.h*scaleY,
   rectRadius:Math.min(.2,radius/ PX_PER_IN),
   fill,line, radius:Math.min(.2,radius/PX_PER_IN)
  });
 }
 function addText(slide,el,text,style,rect,scaleX,scaleY){
  text=cleanText(text);if(!text)return;
  const px=parseFloat(style.fontSize)||16;
  const weight=parseInt(style.fontWeight,10)||400;
  const align=style.textAlign==="center"?"center":(style.textAlign==="left"?"left":"right");
  const valign=(style.display==="flex"&&/center/.test(style.alignItems))?"mid":"top";
  const color=cssColor(style.color);
  const paddingLeft=parseFloat(style.paddingLeft)||0,paddingRight=parseFloat(style.paddingRight)||0;
  const paddingTop=parseFloat(style.paddingTop)||0,paddingBottom=parseFloat(style.paddingBottom)||0;
  const margin=[Math.max(0,paddingTop*.75),Math.max(0,paddingRight*.75),Math.max(0,paddingBottom*.75),Math.max(0,paddingLeft*.75)];
  slide.addText(text,{
   x:rect.x*scaleX,y:rect.y*scaleY,w:Math.max(.04,rect.w*scaleX),h:Math.max(.04,rect.h*scaleY),
   fontFace:"Arial",fontSize:Math.max(7,Math.min(72,px*.75)),color:color?color.color:"173442",
   bold:weight>=600,italic:style.fontStyle==="italic",
   underline:/underline/.test(style.textDecoration||""),
   strike:/line-through/.test(style.textDecoration||""),
   align,valign,rtlMode:true,margin,breakLine:false,fit:"shrink",
   paraSpaceAfterPt:0,transparency:color?color.transparency:0
  });
 }
 async function renderNode(slide,el,rootRect,scaleX,scaleY){
  if(!el||el.nodeType!==1)return;
  if(el.hasAttribute("data-pptx-ignore")||el.matches("script,style,link,button,input,textarea,select,option,.image-size-tools,.card-editor-delete,.card-editor-width,.card-editor-add,.inline-editor-bar,.floating-toolbar,.editor-toolbar"))return;
  const style=global.getComputedStyle(el);
  if(style.display==="none"||style.visibility==="hidden"||Number(style.opacity)===0)return;
  const rect=rectOf(el,rootRect);
  if(rect.w<1||rect.h<1)return;
  const tag=el.tagName.toLowerCase();
  if(tag==="img"){
   const data=await imageData(el);
   if(data){
    const nw=el.naturalWidth||rect.raw.width,nh=el.naturalHeight||rect.raw.height;
    let x=rect.x*scaleX,y=rect.y*scaleY,w=rect.w*scaleX,h=rect.h*scaleY;
    if(nw>0&&nh>0&&style.objectFit!=="fill"){
     const ratio=Math.min(w/nw,h/nh),iw=nw*ratio,ih=nh*ratio;
     x+=(w-iw)/2;y+=(h-ih)/2;w=iw;h=ih;
    }
    try{slide.addImage({data,x,y,w,h,altText:el.alt||""});}catch(error){console.warn("[PPTX] Image skipped",error);}
   }
   return;
  }
  if(tag==="svg"){
   try{slide.addImage({data:svgData(el),x:rect.x*scaleX,y:rect.y*scaleY,w:rect.w*scaleX,h:rect.h*scaleY});}
   catch(error){console.warn("[PPTX] SVG skipped",error);}
   return;
  }
  if(tag==="canvas"){
   try{slide.addImage({data:el.toDataURL("image/png"),x:rect.x*scaleX,y:rect.y*scaleY,w:rect.w*scaleX,h:rect.h*scaleY});}catch(_){}
   return;
  }
  addBox(slide,style,rect,scaleX,scaleY);
  const textTags=new Set(["h1","h2","h3","h4","h5","h6","p","li","span","strong","b","em","small","label","a","td","th","blockquote","figcaption"]);
  if(textTags.has(tag)){
   let text=el.innerText||el.textContent||"";
   if(tag==="li")text="• "+text;
   addText(slide,el,text,style,rect,scaleX,scaleY);
   return;
  }
  const directText=Array.from(el.childNodes||[]).filter(n=>n.nodeType===3).map(n=>n.nodeValue||"").join(" ").trim();
  if(directText)addText(slide,el,directText,style,rect,scaleX,scaleY);
  for(const child of Array.from(el.children||[]))await renderNode(slide,child,rootRect,scaleX,scaleY);
 }
 function notify(message,isError){
  const status=doc.getElementById("inlineSaveState");
  if(status){status.textContent=message;status.style.color=isError?"#ffd0c8":"#bde8c5";}
  if(typeof global.showSiybToast==="function")global.showSiybToast(message,!!isError);
 }
 async function exportDeck(){
  if(typeof global.PptxGenJS!=="function")throw new Error("مكتبة PowerPoint غير محملة. أعد تحميل الصفحة ثم حاول مجدداً.");
  const stage=doc.getElementById("stage");
  const sourceSlides=Array.from(stage?stage.querySelectorAll(":scope > .slide"):[]);
  if(!sourceSlides.length)throw new Error("لا توجد شرائح لتصديرها.");
  const active=sourceSlides.find(el=>el.classList.contains("active"))||sourceSlides[0];
  const measured=active.getBoundingClientRect();
  const sourceW=Math.max(1,measured.width||active.offsetWidth||1600);
  const sourceH=Math.max(1,measured.height||active.offsetHeight||680);
  const pptx=new global.PptxGenJS();
  const outW=13.333,outH=outW*(sourceH/sourceW);
  pptx.defineLayout({name:"PRESENTATION_MAKER_CUSTOM",width:outW,height:outH});
  pptx.layout="PRESENTATION_MAKER_CUSTOM";
  pptx.author="Presentation Maker";
  pptx.subject="Presentation exported from Presentation Maker";
  pptx.company="Presentation Maker";
  pptx.lang="ar-IQ";
  pptx.theme={headFontFace:"Arial",bodyFontFace:"Arial",lang:"ar-IQ"};
  const host=doc.createElement("div");
  host.setAttribute("aria-hidden","true");
  host.style.cssText="position:fixed;left:-30000px;top:0;width:"+sourceW+"px;height:"+sourceH+"px;overflow:hidden;visibility:visible;opacity:0;pointer-events:none;z-index:-1;";
  const resetStyle=doc.createElement("style");
  resetStyle.textContent=".pptx-export-render-host .slide *{animation:none!important;transition:none!important;caret-color:transparent!important}.pptx-export-render-host .slide{box-shadow:none!important}";
  host.className="pptx-export-render-host";host.appendChild(resetStyle);doc.body.appendChild(host);
  const scaleX=outW/sourceW,scaleY=outH/sourceH;
  try{
   for(let index=0;index<sourceSlides.length;index++){
    const clone=sourceSlides[index].cloneNode(true);
    clone.classList.add("active");
    clone.style.cssText+=";position:relative!important;inset:auto!important;left:auto!important;top:auto!important;width:"+sourceW+"px!important;height:"+sourceH+"px!important;max-width:none!important;max-height:none!important;opacity:1!important;transform:none!important;pointer-events:auto!important;z-index:1!important;margin:0!important;";
    clone.querySelectorAll("[contenteditable='true']").forEach(el=>el.removeAttribute("contenteditable"));
    host.appendChild(clone);
    const imgs=Array.from(clone.querySelectorAll("img"));
    await Promise.all(imgs.map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve;})));
    const rootRect=clone.getBoundingClientRect();
    const slide=pptx.addSlide();
    const isDark=clone.classList.contains("dark");
    slide.background={color:isDark?"003951":"F3F7F8"};
    if(!isDark){
     slide.addShape("rect",{x:outW-.055,y:0,w:.055,h:outH,fill:{color:"83B51A"},line:{color:"83B51A",transparency:100}});
    }
    for(const child of Array.from(clone.children))await renderNode(slide,child,rootRect,scaleX,scaleY);
    host.removeChild(clone);
   }
  }finally{host.remove();}
  const rawName=(doc.title||"Presentation_Maker").split("|")[0].trim();
  const safeName=rawName.replace(/[\\/:*?"<>|]/g,"_").replace(/\s+/g,"_")||"Presentation_Maker";
  const date=new Date().toISOString().slice(0,10);
  await pptx.writeFile({fileName:safeName+"_"+date+".pptx"});
  return sourceSlides.length;
 }
 button.addEventListener("click",async()=>{
  if(button.disabled)return;
  const original=button.textContent;
  button.disabled=true;button.textContent="جارٍ إنشاء PowerPoint…";
  try{
   const count=await exportDeck();
   notify("✓ تم تصدير ملف PowerPoint ("+count+" شريحة)",false);
  }catch(error){
   console.error("[PPTX export]",error);
   notify("تعذر تصدير PowerPoint: "+(error.message||"خطأ غير معروف"),true);
   global.alert("تعذر إنشاء ملف PowerPoint.\n"+(error.message||"يرجى المحاولة مجدداً."));
  }finally{button.disabled=false;button.textContent=original;}
 });
 global.PresentationPptxExport=Object.freeze({export:exportDeck});
})(window);
