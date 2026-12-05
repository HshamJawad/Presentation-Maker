/* Phase 4F — floating editor toolbar portal and viewport positioning. */
(function(global){
 'use strict';

 function create(options={}){
  const stage=options.stage;
  const isEditing=typeof options.isEditing==='function'?options.isEditing:()=>false;
  if(!stage)throw new TypeError('PresentationFloatingTools requires the slide stage.');

  function ensureLayer(active){
   let layer=document.getElementById('siybFloatingToolbarLayer');
   if(!layer){
    layer=document.createElement('div');
    layer.id='siybFloatingToolbarLayer';
    layer.setAttribute('aria-label','أشرطة أدوات تحرير العناصر');
    document.body.appendChild(layer);
   }
   layer.dataset.activeSlide=active?.dataset?.slideIndex??'';
   return layer;
  }

  function position(active){
   const layer=document.getElementById('siybFloatingToolbarLayer');
   if(!isEditing()||!active||!layer)return;
   if(document.body.classList.contains('toc-open')){
    layer.querySelectorAll(':scope > [data-floating-toolbar="1"]').forEach(bar=>{
     bar.style.setProperty('visibility','hidden','important');
     bar.style.setProperty('pointer-events','none','important');
    });
    return;
   }
   const stageRect=stage.getBoundingClientRect();
   // The scrollable stage is the real visible viewport in edit mode.
   // Keep the legacy portal clipping and visibility behavior unchanged.
   const clipTop=Math.max(0,stageRect.top);
   const clipBottom=Math.min(window.innerHeight,stageRect.bottom);
   const clipLeft=Math.max(0,stageRect.left);
   // The sidebar can visually cover the stage on compact/tablet layouts.
   // Use its measured edge, not only stageRect.right, as the true usable boundary.
   const sidebar=document.getElementById('pmSidebar');
   const sidebarRect=sidebar?.getBoundingClientRect?.();
   const sidebarCoversStage=sidebar&&getComputedStyle(sidebar).display!=='none'&&
    (!sidebar.classList.contains('is-mobile-open')||window.matchMedia('(min-width: 761px)').matches);
   const sidebarLeft=sidebarCoversStage&&sidebarRect?.width>0?sidebarRect.left:window.innerWidth;
   const clipRight=Math.min(window.innerWidth,stageRect.right,sidebarLeft-8);
   layer.querySelectorAll(':scope > [data-floating-toolbar="1"]').forEach(bar=>{
    const hide=()=>{
     bar.style.setProperty('visibility','hidden','important');
     bar.style.setProperty('pointer-events','none','important');
    };
    hide();
    const anchor=bar._floatingAnchor;
    if(!anchor||!anchor.isConnected||!active.contains(anchor))return;
    const ar=anchor.getBoundingClientRect();
    if(ar.bottom<=clipTop||ar.top<clipTop||ar.top>=clipBottom||ar.right<=clipLeft||ar.left>=clipRight)return;
    // Limit the portal toolbar to the visible stage column before measuring it.
    const availableWidth=clipRight-clipLeft-8;
    if(availableWidth<100)return;
    bar.style.setProperty('max-width',Math.min(310,availableWidth)+'px','important');
    bar.style.setProperty('box-sizing','border-box','important');
    const br=bar.getBoundingClientRect();
    const width=br.width,height=br.height;
    if(!width||!height||width>availableWidth)return;
    const top=ar.top-height-7;
    if(top<clipTop+2||top+height>clipBottom-2||width>clipRight-clipLeft)return;
    let left=ar.left+(ar.width-width)/2;
    left=Math.max(clipLeft+4,Math.min(clipRight-width-4,left));
    bar.style.setProperty('left',left+'px','important');
    bar.style.setProperty('top',top+'px','important');
    bar.style.setProperty('position','fixed','important');
    bar.style.setProperty('transform','none','important');
    bar.style.setProperty('visibility','visible','important');
    bar.style.setProperty('pointer-events','auto','important');
   });
  }

  function moveToLayer(active){
   if(!active)return;
   const layer=ensureLayer(active);
   layer.replaceChildren();
   const bars=[...active.querySelectorAll('.sequence-item-tools,.element-floating-tools')];
   bars.forEach(bar=>{
    const anchor=bar.parentElement;
    if(!anchor)return;
    bar._floatingAnchor=anchor;
    bar.dataset.floatingToolbar='1';
    bar.style.setProperty('visibility','hidden','important');
    bar.style.setProperty('pointer-events','none','important');
    layer.appendChild(bar);
   });
   position(active);
   requestAnimationFrame(()=>position(active));
  }

  function bindUpdates(){
   if(global.__siybFloatingToolsBound)return;
   global.__siybFloatingToolsBound=true;
   const refresh=()=>requestAnimationFrame(()=>{
    const active=stage.querySelector('.slide.active');
    if(active)position(active);
   });
   stage.addEventListener('scroll',refresh,{passive:true});
   document.addEventListener('scroll',refresh,{capture:true,passive:true});
   global.addEventListener('resize',refresh,{passive:true});
   global.visualViewport?.addEventListener('resize',refresh,{passive:true});
   global.visualViewport?.addEventListener('scroll',refresh,{passive:true});
   document.addEventListener('fullscreenchange',refresh);
  }

  return Object.freeze({ensureLayer,position,moveToLayer,bindUpdates});
 }

 global.PresentationFloatingTools=Object.freeze({create});
})(window);
