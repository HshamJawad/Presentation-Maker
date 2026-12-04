/* Phase 4I — isolated calculation engine; arithmetic and global API preserved. */
(function(global){
 'use strict';
 const round2=n=>Math.round((Number(n)+Number.EPSILON)*100)/100;
 function unitCost(direct,loadingRate){
  const a=Number(direct),r=Number(loadingRate);
  if(!Number.isFinite(a)||!Number.isFinite(r)||a<0||r<0) throw new Error('أدخل قيماً رقمية صحيحة وغير سالبة.');
  const indirect=round2(a*r/100);
  return {direct:round2(a),loadingRate:r,indirect,total:round2(a+indirect),formula:`${a.toFixed(2)} × ${r.toFixed(2)}% = ${indirect.toFixed(2)}؛ الإجمالي = ${round2(a+indirect).toFixed(2)}`};
 }
 function syncGauge(root,value){
  const wrap=root?.querySelector('.total-gauge-wrap'); if(!wrap||!Number.isFinite(Number(value)))return false;
  const target=Math.max(0,Number(value)),max=Math.max(target,Number(wrap.dataset.gaugeMax)||target||1);
  wrap.dataset.gaugeTarget=String(target);wrap.dataset.gaugeMax=String(max);
  const decimals=2,suffix=wrap.dataset.gaugeSuffix||'',circ=2*Math.PI*70;
  const valueNode=wrap.querySelector('.gauge-value'),arc=wrap.querySelector('.gauge-progress');
  if(valueNode)valueNode.textContent=target.toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals})+suffix;
  if(arc){arc.style.strokeDasharray=String(circ);arc.style.strokeDashoffset=String(circ*(1-Math.min(1,target/max)));}
  wrap.dataset.started='1';wrap.dataset.gaugeMax=String(max);wrap.classList.add('is-running');return true;
 }
 global.SIYBCalculationEngine=Object.freeze({unitCost,syncGauge,round2});
})(window);
