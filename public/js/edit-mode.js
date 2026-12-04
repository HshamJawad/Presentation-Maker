/* Phase 4E — edit-mode transition controller. */
(function(global){
 'use strict';

 function create(options={}){
  const beforeEnable=typeof options.beforeEnable==='function'?options.beforeEnable:()=>{};
  const cancelSequence=typeof options.cancelSequence==='function'?options.cancelSequence:()=>{};
  const setEditing=typeof options.setEditing==='function'?options.setEditing:()=>{};
  const getTOC=typeof options.getTOC==='function'?options.getTOC:()=>null;
  const renderTiles=typeof options.renderTiles==='function'?options.renderTiles:()=>{};
  const draw=typeof options.draw==='function'?options.draw:()=>{};

  function setMode(on){
   const editing=!!on;
   if(editing)beforeEnable();
   cancelSequence();
   setEditing(editing);
   document.body.classList.toggle('inline-editing',editing);
   document.body.classList.toggle('edit-mode',editing);
   document.body.classList.toggle('presentation-mode',!editing);
   document.body.classList.remove('toc-open');
   const toc=getTOC();
   if(toc)toc.classList.remove('open');
   renderTiles();
   const editorBar=document.getElementById('inlineEditorBar');
   const editorButton=document.getElementById('editorBtn');
   const presentationButton=document.getElementById('presentationModeBtn');
   if(editorBar)editorBar.classList.toggle('visible',editing);
   if(editorButton)editorButton.classList.toggle('active',editing);
   if(presentationButton)presentationButton.classList.toggle('active',!editing);
   draw();
   return editing;
  }

  return Object.freeze({setMode});
 }

 global.PresentationEditMode=Object.freeze({create});
})(window);
