/* Phase 4G2 — flowchart SVG rendering. */
(function(global){
 'use strict';
 const model=global.PresentationFlowchartModel;
 if(!model)throw new Error('PresentationFlowchartModel must load before flowchart-svg.js');
 function create(options={}){
  const escapeHtml=typeof options.escapeHtml==='function'?options.escapeHtml:(value=>String(value??''));
  const FC_NODE_PALETTES=model.palettes;
  function flowNodeShape(node){
 const x=node.x,y=node.y,p=FC_NODE_PALETTES[node.color]||FC_NODE_PALETTES.sky;
 const paint=`style="fill:${p.fill};stroke:${p.stroke}"`;
 if(node.type==='start'||node.type==='end')return `<rect class="fc-node fc-${node.type}" ${paint} x="${x-95}" y="${y-36}" width="190" height="72" rx="36"/>`;
 if(node.type==='decision')return `<path class="fc-node fc-decision" ${paint} d="M ${x} ${y-54} L ${x+110} ${y} L ${x} ${y+54} L ${x-110} ${y} Z"/>`;
 if(node.type==='io')return `<path class="fc-node fc-io" ${paint} d="M ${x-88} ${y-39} L ${x+98} ${y-39} L ${x+88} ${y+39} L ${x-98} ${y+39} Z"/>`;
 return `<rect class="fc-node fc-process" ${paint} x="${x-100}" y="${y-39}" width="200" height="78" rx="13"/>`;
}
function flowTextLines(text){
 const words=String(text||'').split(/\s+/),lines=['',''];
 words.forEach(word=>{let slot=lines[0].length<=lines[1].length?0:1;lines[slot]+=(lines[slot]?' ':'')+word;});
 return lines.map(x=>x.length>25?x.slice(0,24)+'…':x);
}
function renderSvg(raw,preview=false,state={}){
  const inlineEditing=!!state.inlineEditing,fcRepairSelection=state.selection||{},fcSlideDragState=state.dragState||null;
 const renderChartIndex=raw?.__chartIndex;
 const data=model.clean(raw),nodes=data.nodes,byId=new Map(nodes.map(n=>[n.id,n]));
 const width=1100,height=Math.max(720,Math.ceil(Math.max(0,...nodes.map(n=>n.y+90))+70));
 const arrowMarkerId='fcArrow'+(preview?'Preview':'')+(renderChartIndex===undefined?'Standalone':String(renderChartIndex));
 const edgeMarkup=data.edges.map(edge=>{
  const a=byId.get(edge.from),b=byId.get(edge.to);if(!a||!b)return '';
  const aw=a.type==='decision'?110:(a.type==='start'||a.type==='end'?95:100),bw=b.type==='decision'?110:(b.type==='start'||b.type==='end'?95:100);
  const ah=a.type==='decision'?54:(a.type==='start'||a.type==='end'?36:39),bh=b.type==='decision'?54:(b.type==='start'||b.type==='end'?36:39);
  const dx=b.x-a.x,dy=b.y-a.y;
  let sx=a.x,sy=a.y,ex=b.x,ey=b.y,path='',mx=0,my=0;
  const bend=Number(edge.bend)||0;
  if(Math.abs(dy)>=Math.abs(dx)){
   const direction=dy>=0?1:-1;
   sy=a.y+direction*ah;ey=b.y-direction*bh;
   const trunkY=(sy+ey)/2+bend;
   path=`M ${sx} ${sy} L ${sx} ${trunkY} L ${ex} ${trunkY} L ${ex} ${ey}`;
   mx=(sx+ex)/2;my=trunkY;
  }else{
   const direction=dx>=0?1:-1;
   sx=a.x+direction*aw;ex=b.x-direction*bw;
   const trunkX=(sx+ex)/2+bend;
   path=`M ${sx} ${sy} L ${trunkX} ${sy} L ${trunkX} ${ey} L ${ex} ${ey}`;
   mx=trunkX;my=(sy+ey)/2;
  }
  const marker=edge.arrow===false?'':'marker-end="url(#'+arrowMarkerId+')"';
  return `<g ${!preview&&inlineEditing?`data-fc-edge-index="${data.edges.indexOf(edge)}" class="fc-edge-pick"`:''}><path class="fc-edge" d="${path}" ${marker}/>${edge.label?`<text class="fc-edge-label" x="${mx+8}" y="${my-8}">${escapeHtml(edge.label)}</text>`:''}</g>`;
 }).join('');
 const nodeMarkup=nodes.map(n=>{
  const lines=flowTextLines(n.text);
  return `<g ${preview?`class="fc-drag-node" data-fc-drag-id="${escapeHtml(n.id)}"`:(!preview&&inlineEditing?`class="fc-slide-node" data-fc-slide-node="${escapeHtml(n.id)}"`:'')}>${flowNodeShape(n)}${!preview&&inlineEditing&&fcRepairSelection.chartIndex===renderChartIndex&&fcRepairSelection.nodeId===n.id?`<g class="fc-connection-points" aria-hidden="true"><circle cx="${n.x}" cy="${n.y- (n.type==='decision'?54:(n.type==='start'||n.type==='end'?36:39))}" r="5"/><circle cx="${n.x}" cy="${n.y+ (n.type==='decision'?54:(n.type==='start'||n.type==='end'?36:39))}" r="5"/><circle cx="${n.x-(n.type==='decision'?110:(n.type==='start'||n.type==='end'?95:100))}" cy="${n.y}" r="5"/><circle cx="${n.x+(n.type==='decision'?110:(n.type==='start'||n.type==='end'?95:100))}" cy="${n.y}" r="5"/></g>`:''}${!preview&&inlineEditing?`<g class="fc-slide-drag-handle" data-fc-slide-drag-id="${escapeHtml(n.id)}" aria-label="اسحب لتحريك المستطيل" transform="translate(${n.x-74} ${n.y-22})"><rect class="fc-grip-hit-area" x="-15" y="-17" width="33" height="40" rx="8" fill="transparent" stroke="none"/><circle cx="-3" cy="-5" r="1.8" fill="#829eaa"/><circle cx="5" cy="-5" r="1.8" fill="#829eaa"/><circle cx="-3" cy="3" r="1.8" fill="#829eaa"/><circle cx="5" cy="3" r="1.8" fill="#829eaa"/><circle cx="-3" cy="11" r="1.8" fill="#829eaa"/><circle cx="5" cy="11" r="1.8" fill="#829eaa"/></g>`:''}<foreignObject x="${n.x-96}" y="${n.y-35}" width="192" height="70"><div xmlns="http://www.w3.org/1999/xhtml" class="fc-node-edit" ${!preview&&inlineEditing?`contenteditable="true" data-fc-inline-text="${escapeHtml(n.id)}"`:''}>${escapeHtml(n.text)}</div></foreignObject></g>`;
 }).join('');
 const guideMarkup=!preview&&fcSlideDragState&&fcSlideDragState.chartIndex===renderChartIndex&&fcSlideDragState.guides?fcSlideDragState.guides.map(g=>g.axis==='x'?`<line class="fc-alignment-guide" x1="${g.value}" y1="8" x2="${g.value}" y2="${height-8}"/>`:`<line class="fc-alignment-guide" x1="8" y1="${g.value}" x2="${width-8}" y2="${g.value}"/>`).join(''):'';
 return `<svg class="${preview?'flowchart-preview-svg':'user-flowchart-svg'}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="${escapeHtml(data.title)}"><defs><marker id="${arrowMarkerId}" viewBox="0 0 12 12" markerWidth="7" markerHeight="7" refX="11" refY="6" markerUnits="strokeWidth" orient="auto"><path d="M0 0 L12 6 L0 12 Z" fill="#668795" stroke="#668795" stroke-width="0.5"/></marker></defs>${guideMarkup}${edgeMarkup}${nodeMarkup}</svg>`;
}
  return Object.freeze({renderSvg});
 }
 global.PresentationFlowchartSvg=Object.freeze({create});
})(window);
