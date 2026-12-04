/* Phase 4D — isolated editor zoom controls and interaction lifecycle. */
(function(global){
 'use strict';
 function create(options){
  options=options||{};
  const isEditing=options.isEditing||(()=>false);
  const reposition=options.reposition||(()=>{});
  let zoom=1,bound=false;
  const MIN=0.65,MAX=2.0,STEP=0.1;
  function set(value){
   zoom=Math.max(MIN,Math.min(MAX,Number(value)||1));
   document.documentElement.style.setProperty('--siyb-editor-zoom',String(zoom));
   const valueNode=document.getElementById('editorZoomValue');
   const range=document.getElementById('editorZoomRange');
   if(valueNode)valueNode.textContent=Math.round(zoom*100)+'%';
   if(range)range.value=String(Math.round(zoom*100));
   const activeSlide=document.querySelector('#stage .slide.active');
   if(activeSlide){
    activeSlide.style.setProperty('zoom',String(zoom),'important');
    activeSlide.style.setProperty('--siyb-editor-zoom',String(zoom));
    requestAnimationFrame(()=>reposition(activeSlide));
   }
   return zoom;
  }
  function markup(){
   return `<div class="editor-zoom-toolbar" id="editorZoomToolbar" role="group" aria-label="تكبير مساحة التحرير">
    <button type="button" data-editor-zoom="out" title="تصغير" aria-label="تصغير">−</button>
    <span class="zoom-value" id="editorZoomValue">100%</span>
    <input id="editorZoomRange" type="range" min="65" max="200" step="5" value="100" aria-label="مستوى التكبير">
    <button type="button" data-editor-zoom="in" title="تكبير" aria-label="تكبير">＋</button>
    <button type="button" data-editor-zoom="fit" title="إعادة التكبير إلى 100%" aria-label="إعادة التكبير إلى 100%">100%</button>
   </div>`;
  }
  function bind(){
   const toolbar=document.getElementById('editorZoomToolbar');
   if(toolbar)toolbar.dataset.bound='1';
   if(!bound){
    bound=true;
    document.addEventListener('click',event=>{
     const button=event.target.closest?.('#editorZoomToolbar [data-editor-zoom]');
     if(!button||!isEditing())return;
     const action=button.dataset.editorZoom;
     if(action==='in')set(zoom+STEP);
     else if(action==='out')set(zoom-STEP);
     else if(action==='fit')set(1);
    },true);
    document.addEventListener('input',event=>{
     if(event.target?.id==='editorZoomRange'&&isEditing())set(Number(event.target.value)/100);
    },true);
    document.addEventListener('change',event=>{
     if(event.target?.id==='editorZoomRange'&&isEditing())set(Number(event.target.value)/100);
    },true);
    document.addEventListener('wheel',event=>{
     if(!isEditing()||!event.target.closest?.('#stage'))return;
     if(!(event.ctrlKey||event.metaKey))return;
     event.preventDefault();event.stopPropagation();
     set(zoom+(event.deltaY<0?0.05:-0.05));
    },{capture:true,passive:false});
    document.addEventListener('keydown',event=>{
     if(!isEditing()||!(event.ctrlKey||event.metaKey))return;
     const active=document.activeElement;
     if(active&&active.matches('input,textarea,select,[contenteditable="true"]'))return;
     if(event.key==='+'||event.key==='='||event.key==='Add'){
      event.preventDefault();set(zoom+STEP);
     }else if(event.key==='-'||event.key==='_'||event.key==='Subtract'){
      event.preventDefault();set(zoom-STEP);
     }else if(event.key==='0'){
      event.preventDefault();set(1);
     }
    },true);
   }
   set(zoom);
  }
  return Object.freeze({set,markup,bind,getZoom:()=>zoom});
 }
 global.PresentationEditorZoom=Object.freeze({create});
})(window);
