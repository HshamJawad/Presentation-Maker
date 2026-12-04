(function(global){
 'use strict';
 function create(options){
  if(!options||typeof options.getSlides!=='function'||typeof options.getHost!=='function')throw new TypeError('PresentationTOC requires slide and host accessors.');
  const getSlides=options.getSlides,getHost=options.getHost,isEditing=options.isEditing||(()=>false),getIndex=options.getIndex||(()=>0),escapeText=options.escapeText||((v)=>String(v??'')),navigate=options.navigate||(()=>{}),reorder=options.reorder||(()=>false),getContent=options.getContent||(()=>global.SIYBContent),confirmDelete=options.confirmDelete||((m)=>global.confirm(m));
  function render(){
   const host=getHost(),slides=getSlides();if(!host||!Array.isArray(slides))return false;
   const editing=!!isEditing();host.innerHTML='';
   if(editing){
    const tools=document.createElement('div');tools.className='toc-edit-tools';
    tools.innerHTML='<button type="button" data-toc-act="add">＋ إضافة شريحة</button><button type="button" data-toc-act="undo">↶ تراجع</button><button type="button" data-toc-act="redo">↷ إعادة</button><span>اسحب البطاقات لتغيير ترتيب الشرائح، أو استخدم الأسهم</span>';
    tools.addEventListener('click',event=>{const action=event.target.closest('[data-toc-act]')?.dataset.tocAct;if(!action)return;const content=getContent();if(!content)return;if(action==='add')content.addSlideAfter(getIndex());if(action==='undo')content.undo();if(action==='redo')content.redo();});
    host.appendChild(tools);
   }
   slides.forEach((slide,index)=>{
    const tile=document.createElement('div');tile.className='tile';tile.draggable=editing;tile.dataset.slideIndex=String(index);
    tile.innerHTML='<div class="tile-top"><small>'+String(index+1).padStart(2,'0')+' · '+escapeText(slide.sec)+'</small><span class="tile-actions"><button type="button" data-act="up" title="نقل للأعلى">↑</button><button type="button" data-act="down" title="نقل للأسفل">↓</button><button type="button" data-act="copy" title="نسخ">＋</button><button type="button" data-act="delete" title="حذف">×</button></span></div><b>'+escapeText(slide.title)+'</b><span class="tile-drag-hint">⠿ اسحب لإعادة الترتيب</span>';
    tile.addEventListener('click',event=>{const action=event.target.closest('[data-act]')?.dataset.act;if(action){event.stopPropagation();const content=getContent();if(action==='up')reorder(index,index-1);if(action==='down')reorder(index,index+1);if(action==='copy'&&content)content.duplicateSlide(index);if(action==='delete'&&getSlides().length>1&&confirmDelete('حذف هذه الشريحة؟ يمكنك التراجع.')&&content)content.deleteSlide(index);return;}navigate(index);});
    tile.addEventListener('dragstart',event=>{if(!isEditing()){event.preventDefault();return;}event.dataTransfer.setData('text/plain',String(index));event.dataTransfer.effectAllowed='move';tile.classList.add('dragging');});
    tile.addEventListener('dragend',()=>tile.classList.remove('dragging'));
    tile.addEventListener('dragover',event=>{if(isEditing()){event.preventDefault();tile.classList.add('drag-over');}});
    tile.addEventListener('dragleave',()=>tile.classList.remove('drag-over'));
    tile.addEventListener('drop',event=>{if(!isEditing())return;event.preventDefault();tile.classList.remove('drag-over');reorder(Number(event.dataTransfer.getData('text/plain')),Number(tile.dataset.slideIndex));});
    host.appendChild(tile);
   });
   return true;
  }
  return Object.freeze({render});
 }
 global.PresentationTOC=Object.freeze({create});
})(window);
