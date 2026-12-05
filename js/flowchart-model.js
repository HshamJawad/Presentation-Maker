/* Phase 4G1 — flowchart data model and normalization. */
(function(global){
 'use strict';
 const palettes={
 sky:{label:'أزرق سماوي',fill:'#e7f3fa',stroke:'#329bc5'},
 blue:{label:'أزرق',fill:'#dbeafe',stroke:'#2563eb'},
 teal:{label:'فيروزي',fill:'#ccfbf1',stroke:'#0d9488'},
 green:{label:'أخضر',fill:'#dcfce7',stroke:'#16a34a'},
 amber:{label:'ذهبي',fill:'#fef3c7',stroke:'#d97706'},
 orange:{label:'برتقالي',fill:'#ffedd5',stroke:'#ea580c'},
 rose:{label:'وردي',fill:'#ffe4e6',stroke:'#e11d48'},
 violet:{label:'بنفسجي',fill:'#ede9fe',stroke:'#7c3aed'},
 slate:{label:'رمادي مزرق',fill:'#e2e8f0',stroke:'#475569'}
};
 function createDefault(){
 return {title:'مخطط جديد',orientation:'vertical',nodes:[
  {id:'n1',type:'process',text:'انقر هنا واكتب النص',x:550,y:120},
  {id:'n2',type:'process',text:'الخطوة التالية',x:550,y:300},
  {id:'n3',type:'process',text:'النتيجة',x:550,y:480}
 ],edges:[{from:'n1',to:'n2',label:''},{from:'n2',to:'n3',label:''}]};
}
 function clean(input){
 const base=createDefault(),data=input&&typeof input==='object'?input:base;
 const nodes=Array.isArray(data.nodes)?data.nodes:base.nodes;
 const cleanNodes=nodes.slice(0,30).map((n,i)=>({
  id:String(n.id||('n'+(i+1))).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,32)||('n'+(i+1)),
  type:['start','end','process','decision','io'].includes(n.type)?n.type:'process',
  text:String(n.text||'').slice(0,90),
  color:Object.prototype.hasOwnProperty.call(palettes,n.color)?n.color:'sky',
  x:Math.max(70,Math.min(1030,Number(n.x)||500)),
  y:Math.max(45,Math.min(5000,Number(n.y)||100+i*90))
 }));
 const ids=new Set(cleanNodes.map(n=>n.id));
 const edges=(Array.isArray(data.edges)?data.edges:[]).slice(0,60).filter(e=>ids.has(String(e.from))&&ids.has(String(e.to))&&e.from!==e.to).map(e=>({from:String(e.from),to:String(e.to),label:String(e.label||'').slice(0,24),arrow:e.arrow!==false,bend:Math.max(-120,Math.min(120,Number(e.bend)||0))}));
 return {title:String(data.title||'مخطط انسيابي').slice(0,90),orientation:data.orientation==='horizontal'?'horizontal':'vertical',nodes:cleanNodes,edges};
}
 global.PresentationFlowchartModel=Object.freeze({palettes:Object.freeze(palettes),createDefault,clean});
})(window);
