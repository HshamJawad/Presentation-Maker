/* Phase 2 — independent presentation projects, persisted locally. */
(function(global){
 "use strict";
 const KEY="presentation-maker-projects-v1";
 const adapter=global.PresentationProjectAdapter;
 if(!adapter)throw new Error("PresentationProjectAdapter must load before projects.js");
 let restoring=false;
 let store=loadStore();

 function now(){return new Date().toISOString();}
 function makeId(){
  return "project-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8);
 }
 function safeWrite(){
  try{global.localStorage.setItem(KEY,JSON.stringify(store));return true;}
  catch(error){console.warn("[PresentationProjects] Could not save projects:",error);return false;}
 }
 function loadStore(){
  try{
   const raw=global.localStorage.getItem(KEY);
   if(raw){
    const parsed=JSON.parse(raw);
    if(parsed&&parsed.version===1&&Array.isArray(parsed.projects)&&parsed.projects.length&&parsed.projects.every(p=>p&&typeof p.id==="string"&&p.snapshot&&typeof p.snapshot.backup==="string")){
     const active=parsed.projects.some(p=>p.id===parsed.activeProjectId)?parsed.activeProjectId:parsed.projects[0].id;
     return {version:1,activeProjectId:active,projects:parsed.projects};
    }
   }
  }catch(error){console.warn("[PresentationProjects] Existing project data could not be read:",error);}
  const created=now();
  const initial={id:"project-siyb-costing",name:"حساب التكاليف SYIB",createdAt:created,updatedAt:created,snapshot:adapter.capture(),slideCount:adapter.slideCount()};
  const initialStore={version:1,activeProjectId:initial.id,projects:[initial]};
  try{global.localStorage.setItem(KEY,JSON.stringify(initialStore));}catch(error){console.warn("[PresentationProjects] Initial project could not be saved:",error);}
  return initialStore;
 }
 function active(){return store.projects.find(p=>p.id===store.activeProjectId)||store.projects[0];}
 function emit(){
  if(typeof global.dispatchEvent==="function"&&typeof global.CustomEvent==="function"){
   global.dispatchEvent(new global.CustomEvent("presentation:projects-changed",{detail:{activeProjectId:store.activeProjectId,projects:getProjects()}}));
   global.dispatchEvent(new global.CustomEvent("presentation:slides-changed"));
  }
 }
 function getProjects(){
  return store.projects.map(p=>({id:p.id,name:p.name,createdAt:p.createdAt,updatedAt:p.updatedAt,slideCount:Number(p.slideCount)||1,active:p.id===store.activeProjectId}));
 }
 function syncActiveSnapshot(){
  if(restoring)return false;
  const current=active();if(!current)return false;
  current.snapshot=adapter.capture();
  current.slideCount=adapter.slideCount();
  current.updatedAt=now();
  safeWrite();
  return true;
 }
 function activate(project){
  restoring=true;
  try{adapter.restore(project.snapshot);}
  finally{restoring=false;}
  store.activeProjectId=project.id;
  safeWrite();
  emit();
  return true;
 }
 function createProject(name){
  const clean=String(name||"").trim().slice(0,80);
  if(!clean)throw new TypeError("يرجى إدخال اسم العرض.");
  syncActiveSnapshot();
  const created=now();
  const project={id:makeId(),name:clean,createdAt:created,updatedAt:created,snapshot:adapter.createBlankSnapshot(),slideCount:1};
  store.projects.push(project);
  store.activeProjectId=project.id;
  safeWrite();
  activate(project);
  return getProjects().find(p=>p.id===project.id);
 }
 function switchProject(id){
  const target=store.projects.find(p=>p.id===id);
  if(!target)return false;
  if(target.id===store.activeProjectId)return true;
  syncActiveSnapshot();
  return activate(target);
 }
 function renameProject(id,name){
  const target=store.projects.find(p=>p.id===id);
  const clean=String(name||"").trim().slice(0,80);
  if(!target||!clean)throw new TypeError("اسم المشروع غير صالح.");
  target.name=clean;target.updatedAt=now();safeWrite();emit();
  return true;
 }
 function deleteProject(id){
  const index=store.projects.findIndex(p=>p.id===id);
  if(index<0)return false;
  if(store.projects.length<=1)throw new Error("لا يمكن حذف المشروع الوحيد. أنشئ مشروعاً آخر أولاً.");
  const target=store.projects[index];
  if(target.id===store.activeProjectId){
   const next=store.projects[index+1]||store.projects[index-1];
   restoring=true;
   try{adapter.restore(next.snapshot);}
   finally{restoring=false;}
   store.projects.splice(index,1);
   store.activeProjectId=next.id;
   safeWrite();emit();
   return true;
  }
  store.projects.splice(index,1);
  safeWrite();emit();
  return true;
 }
 const api=Object.freeze({
  getProjects,createProject,switchProject,renameProject,deleteProject,syncActiveSnapshot,
  isRestoring:()=>restoring,
  getActiveProjectId:()=>store.activeProjectId,
  storageKey:KEY
 });
 global.PresentationProjects=api;
 // Rehydrate the selected project's full snapshot (including visual metadata) on every reload.
 activate(active());
})(window);
