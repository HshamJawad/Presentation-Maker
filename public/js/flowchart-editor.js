/* Phase 4G3 — isolated interactive flowchart modal editor. */
(function(global){
 'use strict';
 function create(options){
  const clean=options.clean,createDefault=options.createDefault,renderSvg=options.renderSvg,escapeHtml=options.escapeHtml;
  const state={slideIndex:null,editIndex:null,data:null,dragId:null,dragSvg:null};
  let modal=null,bound=false;
  const esc=value=>escapeHtml(String(value??''));
  function getModal(){return modal||document.getElementById('flowchartEditorModal');}
  function flowchartOptions(selected,exclude=''){
   const data=state.data||createDefault();
   return data.nodes.filter(n=>n.id!==exclude).map(n=>'<option value="'+esc(n.id)+'" '+(n.id===selected?'selected':'')+'>'+esc(n.text||n.id)+'</option>').join('');
  }
  function renderFields(){
   const host=getModal();if(!host||!state.data)return;
   const data=state.data;
   host.querySelector('#flowchartTitle').value=data.title;
   host.querySelector('#flowchartOrientation').value=data.orientation;
   host.querySelector('#flowchartNodes').innerHTML=data.nodes.map((n,i)=>'<div class="flowchart-node-row" data-fc-node-row="'+esc(n.id)+'"><input data-fc-node-text="'+esc(n.id)+'" value="'+esc(n.text)+'" aria-label="نص العقدة '+(i+1)+'" placeholder="نص العقدة"><select data-fc-node-type="'+esc(n.id)+'" aria-label="نوع الشكل"><option value="start" '+(n.type==='start'?'selected':'')+'>بداية</option><option value="end" '+(n.type==='end'?'selected':'')+'>نهاية</option><option value="process" '+(n.type==='process'?'selected':'')+'>إجراء</option><option value="decision" '+(n.type==='decision'?'selected':'')+'>قرار</option><option value="io" '+(n.type==='io'?'selected':'')+'>إدخال/إخراج</option></select><button type="button" data-fc-remove-node="'+esc(n.id)+'" title="حذف العقدة">×</button></div>').join('');
   host.querySelector('#flowchartEdges').innerHTML=data.edges.map((e,i)=>'<div class="flowchart-edge-row" data-fc-edge-row="'+i+'"><select data-fc-edge-from="'+i+'" aria-label="من">'+flowchartOptions(e.from)+'</select><select data-fc-edge-to="'+i+'" aria-label="إلى">'+flowchartOptions(e.to,e.from)+'</select><input data-fc-edge-label="'+i+'" value="'+esc(e.label)+'" maxlength="24" placeholder="نعم / لا"><button type="button" data-fc-remove-edge="'+i+'" title="حذف الربط">×</button></div>').join('')||'<p class="flowchart-help">لا توجد روابط بعد. أضف رابطاً لربط العقد.</p>';
   host.querySelector('#flowchartPreview').innerHTML=renderSvg(data,true);
  }
  function autoLayout(data,orientation){
   const d=clean(data);d.orientation=orientation;
   const nodes=d.nodes;
   if(orientation==='horizontal'){
    const positions=[[90,340],[300,340],[530,340],[790,205],[790,475],[1000,205],[1000,475]];
    nodes.forEach((node,i)=>{const p=positions[i]||[100+(i%4)*250,100+Math.floor(i/4)*150];node.x=p[0];node.y=p[1];});
   }else{
    const positions=[[550,65],[550,175],[550,295],[300,465],[800,465],[300,590],[800,590]];
    nodes.forEach((node,i)=>{const p=positions[i]||[180+(i%3)*370,100+Math.floor(i/3)*150];node.x=p[0];node.y=p[1];});
   }
   return d;
  }
  function ensureModal(){
   if(modal&&modal.isConnected)return modal;
   modal=document.getElementById('flowchartEditorModal');if(modal)return modal;
   modal=document.createElement('div');modal.id='flowchartEditorModal';modal.className='flowchart-modal-overlay';
   modal.innerHTML=`<div class="flowchart-modal" role="dialog" aria-modal="true" aria-labelledby="flowchartModalTitle">
    <div class="flowchart-modal-head"><div><small>محرر المخططات الانسيابية</small><h2 id="flowchartModalTitle">إضافة مخطط</h2></div><button type="button" data-fc-close aria-label="إغلاق">×</button></div>
    <div class="flowchart-modal-body">
     <section class="flowchart-editor-panel">
      <label class="flowchart-field"><b>عنوان المخطط</b><input id="flowchartTitle" maxlength="90" value="مخطط سير العمل"></label>
      <div class="flowchart-section-bar"><h3>العقد والأشكال</h3><button type="button" id="flowchartAddNode">＋ إضافة عقدة</button></div>
      <div id="flowchartNodes"></div>
      <div class="flowchart-section-bar"><h3>الروابط والتفرعات</h3><button type="button" id="flowchartAddEdge">＋ إضافة رابط</button></div>
      <div id="flowchartEdges"></div>
      <p class="flowchart-help">اختر العقدة المصدر والوجهة، واكتب تسمية الفرع مثل «نعم» أو «لا». يمكنك سحب الأشكال في المعاينة لتغيير مواقعها.</p>
     </section>
     <section class="flowchart-preview-panel">
      <h3>معاينة المخطط — اسحب الأشكال لتعديل مواقعها</h3>
      <div class="flowchart-layout-tools"><label>الاتجاه <select id="flowchartOrientation"><option value="vertical">عمودي</option><option value="horizontal">أفقي</option></select></label><button type="button" id="flowchartAutoLayout">ترتيب تلقائي</button></div>
      <div class="flowchart-preview-wrap" id="flowchartPreview"></div>
     </section>
    </div>
    <div class="flowchart-modal-actions"><button type="button" class="fc-cancel" data-fc-close>إلغاء</button><button type="button" class="fc-save" id="flowchartSave">حفظ المخطط</button></div>
   </div>`;
   document.body.appendChild(modal);
   bindModal();
   return modal;
  }
  function refreshPreview(){
   const host=getModal()?.querySelector('#flowchartPreview');
   if(host&&state.data)host.innerHTML=renderSvg(state.data,true);
  }
  function startDrag(event){
   const group=event.target.closest?.('[data-fc-drag-id]');if(!group)return;
   const svg=group.ownerSVGElement;if(!svg)return;
   state.dragId=group.dataset.fcDragId;state.dragSvg=svg;
   try{group.setPointerCapture(event.pointerId);}catch(_){}
   event.preventDefault();
  }
  function moveDrag(event){
   const id=state.dragId,svg=state.dragSvg;if(!id||!svg||!state.data)return;
   const rect=svg.getBoundingClientRect();if(!rect.width||!rect.height)return;
   const viewHeight=svg.viewBox?.baseVal?.height||720;const x=(event.clientX-rect.left)/rect.width*1100,y=(event.clientY-rect.top)/rect.height*viewHeight;
   const node=state.data.nodes.find(n=>n.id===id);if(!node)return;
   node.x=Math.max(110,Math.min(990,x));node.y=Math.max(55,Math.min(5000,y));
   refreshPreview();
  }
  function endDrag(){state.dragId=null;state.dragSvg=null;}
  function bindModal(){
   if(bound)return;bound=true;
   modal.addEventListener('click',event=>{
    if(event.target===modal||event.target.closest('[data-fc-close]'))close();
    const removeNode=event.target.closest('[data-fc-remove-node]');
    if(removeNode&&state.data){
     const id=removeNode.dataset.fcRemoveNode;
     state.data.nodes=state.data.nodes.filter(n=>n.id!==id);
     state.data.edges=state.data.edges.filter(edge=>edge.from!==id&&edge.to!==id);
     renderFields();return;
    }
    const removeEdge=event.target.closest('[data-fc-remove-edge]');
    if(removeEdge&&state.data){state.data.edges.splice(Number(removeEdge.dataset.fcRemoveEdge),1);renderFields();}
   });
   modal.querySelector('#flowchartAddNode').onclick=()=>{
    if(!state.data)return;const id='node'+Date.now().toString(36);
    const nextY=Math.min(4800,Math.max(350,...state.data.nodes.map(node=>Number(node.y)||0))+150);state.data.nodes.push({id,type:'process',text:'خطوة جديدة',x:550,y:nextY});renderFields();
   };
   modal.querySelector('#flowchartAddEdge').onclick=()=>{
    if(!state.data||state.data.nodes.length<2)return;
    state.data.edges.push({from:state.data.nodes[0].id,to:state.data.nodes[1].id,label:''});renderFields();
   };
   modal.querySelector('#flowchartOrientation').onchange=event=>{
    if(!state.data)return;state.data=autoLayout(state.data,event.target.value);renderFields();
   };
   modal.querySelector('#flowchartAutoLayout').onclick=()=>{
    if(!state.data)return;state.data=autoLayout(state.data,modal.querySelector('#flowchartOrientation').value);renderFields();
   };
   modal.querySelector('#flowchartSave').onclick=save;
   modal.querySelector('#flowchartPreview').addEventListener('pointerdown',startDrag);
   document.addEventListener('pointermove',moveDrag,{passive:false});
   document.addEventListener('pointerup',endDrag);
   document.addEventListener('pointercancel',endDrag);
   ['input','change'].forEach(type=>modal.addEventListener(type,event=>{
    if(!state.data)return;const target=event.target;
    if(target.id==='flowchartTitle'){state.data.title=target.value;return;}
    const textId=target.dataset.fcNodeText,typeId=target.dataset.fcNodeType;
    if(textId){const node=state.data.nodes.find(item=>item.id===textId);if(node)node.text=target.value;refreshPreview();return;}
    if(typeId){const node=state.data.nodes.find(item=>item.id===typeId);if(node)node.type=target.value;refreshPreview();return;}
    const from=target.dataset.fcEdgeFrom,to=target.dataset.fcEdgeTo,label=target.dataset.fcEdgeLabel;
    if(from!==undefined&&state.data.edges[Number(from)])state.data.edges[Number(from)].from=target.value;
    if(to!==undefined&&state.data.edges[Number(to)])state.data.edges[Number(to)].to=target.value;
    if(label!==undefined&&state.data.edges[Number(label)])state.data.edges[Number(label)].label=target.value;
    if(from!==undefined||to!==undefined||label!==undefined)refreshPreview();
   }));
  }
  function open(editIndex=null){
   const slideIndex=options.getSlideIndex(),existing=editIndex===null?null:options.getFlowchart(slideIndex,editIndex);
   state.slideIndex=slideIndex;state.editIndex=existing?editIndex:null;
   state.data=clean(existing||createDefault());state.dragId=null;state.dragSvg=null;
   const host=ensureModal();host.querySelector('#flowchartModalTitle').textContent=existing?'تعديل المخطط':'إضافة مخطط';
   renderFields();host.classList.add('open');return true;
  }
  function close(){
   const host=getModal();if(host)host.classList.remove('open');endDrag();return true;
  }
  function save(){
   try{
    const host=ensureModal(),data=clean(state.data);
    data.title=String(host.querySelector('#flowchartTitle').value||'مخطط انسيابي').trim().slice(0,90)||'مخطط انسيابي';
    if(data.nodes.length<2){options.alert('أضف عقدتين على الأقل للمخطط.');return false;}
    if(!data.edges.length){options.alert('أضف رابطاً واحداً على الأقل بين العقد.');return false;}
    if(state.editIndex===null)options.addFlowchart(state.slideIndex,data);
    else options.updateFlowchart(state.slideIndex,state.editIndex,data);
    close();return true;
   }catch(error){options.onError?.(error);options.alert('تعذر حفظ المخطط: '+(error?.message||'خطأ غير معروف'));return false;}
  }
  return Object.freeze({open,close,save,getState:()=>({slideIndex:state.slideIndex,editIndex:state.editIndex,data:state.data})});
 }
 global.PresentationFlowchartEditor=Object.freeze({create});
})(window);
