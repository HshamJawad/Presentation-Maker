/* Phase 4H — user-controlled export, import, and backup UI.
 * Data formats and mutations remain owned by window.SIYBContent.
 * Classic-script global: loaded before app.js.
 */
(function(global){
 'use strict';
 function create(options){
  const {
   contentApi,getSlideIndex,isInlineEditing,setInlineMode,goToSlide,
   showStatus,confirmAction,alertAction,documentRef,windowRef
  }=options||{};
  if(!contentApi||typeof contentApi.exportJSON!=='function'||typeof contentApi.importJSON!=='function') {
   throw new Error('PresentationTransferController requires the SIYBContent export/import API.');
  }
  const doc=documentRef||document,win=windowRef||window;
  const exportButton=doc.getElementById('inlineExport');
  const importButton=doc.getElementById('inlineImport');
  const importFileInput=doc.getElementById('inlineImportFile');
  const resetAllButton=doc.getElementById('inlineResetAll');
  if(!exportButton||!importButton||!importFileInput||!resetAllButton) {
   throw new Error('Required transfer controls are missing from the page.');
  }
  const notify=(message,isError=false)=>{
   if(typeof showStatus==='function')showStatus(message,isError);
  };
  const onExport=()=>{
   try{
    const payload=contentApi.exportJSON();
    const blob=new Blob([payload],{type:'application/json;charset=utf-8'});
    const url=win.URL.createObjectURL(blob);
    const link=doc.createElement('a');
    link.href=url;
    link.download='SIYB_Content_Edits_'+new Date().toISOString().slice(0,10)+'.json';
    doc.body.appendChild(link);
    link.click();
    link.remove();
    win.setTimeout(()=>win.URL.revokeObjectURL(url),1000);
    notify('✓ تم تصدير نسخة التعديلات');
   }catch(error){
    console.error(error);
    notify('تعذر تصدير التعديلات',true);
   }
  };
  const onImportClick=()=>importFileInput.click();
  const onImportChange=async()=>{
   const file=importFileInput.files&&importFileInput.files[0];
   if(!file)return;
   try{
    const raw=await file.text();
    const data=JSON.parse(raw);
    if(!confirmAction('سيؤدي الاستيراد إلى استبدال التعديلات الحالية بالتعديلات الموجودة في الملف. هل تريد المتابعة؟'))return;
    const result=contentApi.importJSON(data);
    notify(result.saved?'✓ تم استيراد التعديلات وحفظها ('+result.editedSlides+' شرائح)':'تم الاستيراد لكن تعذر الحفظ المحلي',!result.saved);
    if(typeof goToSlide==='function')goToSlide(typeof getSlideIndex==='function'?getSlideIndex():0);
    if(typeof isInlineEditing==='function'&&isInlineEditing()&&typeof setInlineMode==='function')setInlineMode(true);
   }catch(error){
    console.error(error);
    notify('ملف غير صالح أو غير متوافق: '+(error.message||'خطأ غير معروف'),true);
    alertAction('تعذر استيراد الملف. تأكد أنه ملف JSON صادر من محرر SIYB متوافق.');
   }finally{
    importFileInput.value='';
   }
  };
  const onResetAll=()=>{
   if(!confirmAction('تحذير: سيتم حذف جميع التعديلات المحلية وإعادة الشرائح الـ39 إلى المحتوى الأصلي. يفضّل تصدير نسخة احتياطية أولاً. هل تريد المتابعة؟'))return;
   contentApi.resetAll();
   notify('✓ تمت استعادة جميع الشرائح إلى الأصل');
   if(typeof isInlineEditing==='function'&&isInlineEditing()&&typeof setInlineMode==='function')setInlineMode(true);
  };
  exportButton.addEventListener('click',onExport);
  importButton.addEventListener('click',onImportClick);
  importFileInput.addEventListener('change',onImportChange);
  resetAllButton.addEventListener('click',onResetAll);
  return {
   export: onExport,
   import: onImportChange,
   resetAll: onResetAll,
   destroy(){
    exportButton.removeEventListener('click',onExport);
    importButton.removeEventListener('click',onImportClick);
    importFileInput.removeEventListener('change',onImportChange);
    resetAllButton.removeEventListener('click',onResetAll);
   }
  };
 }
 global.PresentationTransferController={create};
})(window);
