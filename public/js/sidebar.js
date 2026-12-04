/* Phase 2 — project-aware responsive sidebar. */
(function(){
 "use strict";
 const app=document.getElementById("app"),header=document.querySelector("#app > header");
 if(!app||!header||document.getElementById("pmSidebar"))return;
 const projects=window.PresentationProjects;
 if(!projects)return;
 const sidebar=document.createElement("aside");
 sidebar.id="pmSidebar";sidebar.setAttribute("aria-label","القائمة الرئيسية");
 sidebar.innerHTML=`<div class="pm-sidebar-head"><div class="pm-sidebar-brand"><span class="pm-brand-mark">P</span><div class="pm-brand-copy"><strong>Presentation Maker</strong><small>مساحة العمل</small></div></div><button type="button" class="pm-collapse" id="pmCollapse" aria-label="طي الشريط الجانبي" title="طي الشريط الجانبي">‹</button></div><div class="pm-sidebar-section"><div class="pm-section-title">مساحة العمل</div><button type="button" class="pm-side-link is-active" id="pmSlidesLink" title="الشرائح"><span class="pm-side-icon" aria-hidden="true">▤</span><span class="pm-side-label">الشرائح</span></button></div><div class="pm-projects"><div class="pm-projects-heading"><span class="pm-section-title">المشاريع</span><button type="button" class="pm-add-project" id="pmAddProject" aria-label="إنشاء عرض جديد" title="إنشاء عرض جديد">＋</button></div><div class="pm-project-list" id="pmProjectList"></div></div><div class="pm-sidebar-spacer"></div><div class="pm-sidebar-footer"><a class="pm-help-link" href="./help.html" target="_blank" rel="noopener"><span aria-hidden="true">?</span><strong>مركز المساعدة</strong></a><div class="pm-sidebar-footnote">تُحفظ المشاريع محلياً على هذا الجهاز</div></div>`;
 const overlay=document.createElement("button");overlay.type="button";overlay.id="pmSidebarOverlay";overlay.setAttribute("aria-label","إغلاق القائمة");overlay.hidden=true;
 app.insertBefore(sidebar,header);app.appendChild(overlay);
 const hamburger=document.createElement("button");hamburger.type="button";hamburger.id="pmHamburger";hamburger.className="pm-hamburger";hamburger.setAttribute("aria-label","فتح القائمة الجانبية");hamburger.setAttribute("aria-controls","pmSidebar");hamburger.setAttribute("aria-expanded","false");hamburger.title="القائمة";hamburger.innerHTML="<span></span><span></span><span></span>";header.insertBefore(hamburger,header.firstChild);
 const dialog=document.createElement("div");dialog.className="pm-project-dialog";dialog.id="pmProjectDialog";dialog.hidden=true;
 dialog.innerHTML=`<form class="pm-project-dialog-card" id="pmProjectForm" role="dialog" aria-modal="true" aria-labelledby="pmProjectDialogTitle"><h2 id="pmProjectDialogTitle">عرض جديد</h2><label for="pmProjectName">اسم المشروع</label><input id="pmProjectName" name="name" type="text" maxlength="80" required autocomplete="off"><div class="pm-project-dialog-actions"><button type="button" class="pm-dialog-cancel" id="pmProjectCancel">إلغاء</button><button type="submit" class="pm-dialog-save" id="pmProjectSave">إنشاء العرض</button></div></form>`;
 app.appendChild(dialog);
 let dialogMode="create",editingId=null;
 const input=dialog.querySelector("#pmProjectName"),form=dialog.querySelector("#pmProjectForm");
 function openDialog(mode,id,name){
  dialogMode=mode;editingId=id||null;
  dialog.querySelector("#pmProjectDialogTitle").textContent=mode==="rename"?"تعديل اسم المشروع":"عرض جديد";
  dialog.querySelector("#pmProjectSave").textContent=mode==="rename"?"حفظ الاسم":"إنشاء العرض";
  input.value=name||"عرض جديد";dialog.hidden=false;input.focus();input.select();
 }
 function closeDialog(){dialog.hidden=true;editingId=null;}
 function toast(message,isError=false){if(typeof window.showSiybToast==="function")window.showSiybToast(message,isError);else if(isError)alert(message);}
 form.addEventListener("submit",event=>{
  event.preventDefault();const name=input.value.trim();if(!name){input.focus();return;}
  try{
   if(dialogMode==="rename")projects.renameProject(editingId,name);
   else projects.createProject(name);
   closeDialog();renderProjects();
  }catch(error){toast(error.message||"تعذر حفظ المشروع.",true);}
 });
 dialog.querySelector("#pmProjectCancel").addEventListener("click",closeDialog);
 dialog.addEventListener("click",event=>{if(event.target===dialog)closeDialog();});
 document.addEventListener("keydown",event=>{if(event.key==="Escape"){if(!dialog.hidden)closeDialog();if(mobile()&&sidebar.classList.contains("is-mobile-open"))closeMobile();}});
 document.getElementById("pmAddProject").addEventListener("click",()=>openDialog("create",null,"عرض جديد"));
 const list=sidebar.querySelector("#pmProjectList");
 function renderProjects(){
  list.replaceChildren();
  projects.getProjects().forEach(project=>{
   const row=document.createElement("div");row.className="pm-project-row"+(project.active?" is-current":"");
   const button=document.createElement("button");button.type="button";button.className="pm-project-card"+(project.active?" is-current":"");button.title=project.name;
   const icon=document.createElement("span");icon.className="pm-project-icon";icon.setAttribute("aria-hidden","true");icon.textContent="▧";
   const copy=document.createElement("span");copy.className="pm-project-copy";
   const name=document.createElement("strong");name.textContent=project.name;
   const meta=document.createElement("small");meta.textContent=project.slideCount+" شريحة";
   const dot=document.createElement("span");dot.className="pm-current-dot";dot.hidden=!project.active;dot.setAttribute("aria-label","المشروع الحالي");
   copy.append(name,meta);button.append(icon,copy,dot);
   button.addEventListener("click",()=>{if(!project.active){try{projects.switchProject(project.id);}catch(error){toast(error.message||"تعذر فتح المشروع.",true);}}closeMobile();});
   const rename=document.createElement("button");rename.type="button";rename.className="pm-rename-project";rename.textContent="✎";rename.title="تعديل اسم "+project.name;rename.setAttribute("aria-label",rename.title);
   rename.addEventListener("click",()=>openDialog("rename",project.id,project.name));
   row.append(button,rename);list.appendChild(row);
  });
 }
 const KEY="presentation-maker-sidebar-collapsed-v1";
 const mobile=()=>window.matchMedia("(max-width: 760px)").matches;let collapsed=false;try{collapsed=localStorage.getItem(KEY)==="1"}catch(_){}\n hamburger.setAttribute("aria-expanded",String(!mobile()&&!collapsed));hamburger.setAttribute("aria-label",mobile()?"فتح القائمة الجانبية":(collapsed?"فتح الشريط الجانبي":"طي الشريط الجانبي"));
 const closeMobile=()=>{sidebar.classList.remove("is-mobile-open");overlay.hidden=true;hamburger.setAttribute("aria-expanded",String(!mobile()&&!collapsed));hamburger.setAttribute("aria-label",mobile()?"فتح القائمة الجانبية":(collapsed?"فتح الشريط الجانبي":"طي الشريط الجانبي"))};
 const toggle=()=>{if(mobile()){const open=sidebar.classList.toggle("is-mobile-open");overlay.hidden=!open;hamburger.setAttribute("aria-expanded",String(open));hamburger.setAttribute("aria-label",open?"إغلاق القائمة الجانبية":"فتح القائمة الجانبية")}else{collapsed=!collapsed;document.body.classList.toggle("pm-sidebar-collapsed",collapsed);hamburger.setAttribute("aria-expanded",String(!collapsed));hamburger.setAttribute("aria-label",collapsed?"فتح الشريط الجانبي":"طي الشريط الجانبي");try{localStorage.setItem(KEY,collapsed?"1":"0")}catch(_){}}};
 document.body.classList.toggle("pm-sidebar-collapsed",collapsed);hamburger.addEventListener("click",toggle);document.getElementById("pmCollapse").addEventListener("click",toggle);overlay.addEventListener("click",closeMobile);
 const openToc=()=>{const toc=document.getElementById("toc");if(toc)toc.classList.add("open");closeMobile()};
 document.getElementById("pmSlidesLink").addEventListener("click",openToc);
 window.addEventListener("resize",()=>{if(!mobile())closeMobile()});
 window.addEventListener("presentation:projects-changed",renderProjects);
 window.addEventListener("presentation:slides-changed",renderProjects);
 renderProjects();
 window.PresentationSidebar=Object.freeze({refresh:renderProjects,toggle});
})();