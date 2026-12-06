import{_ as $}from"./preload-helper.BvWc8Lw1.js";import{invokeFn as m}from"./lb.C88_FysY.js";import{e as a,c as g,p as f}from"./directory.BGz5Cmbj.js";const v=await k();async function k(){try{return await(await $(()=>import("./lb.C88_FysY.js"),[])).bootstrapSession()}catch{return null}}let x=[];function w(t){const n=t.status||"active";return n==="completed"?'<span class="bx-badge bx-badge--ok">Completed</span>':n==="dropped"?'<span class="bx-badge bx-badge--danger">Dropped</span>':n==="pending_payment"?'<span class="bx-badge bx-badge--neutral">Payment pending</span>':'<span class="bx-badge">Active</span>'}function b(t="all"){const n=document.getElementById("list"),o=x.filter(e=>t==="all"||(e.status||"active")===t),s=document.getElementById("enr-count");if(s&&(s.textContent=`${o.length} ${o.length===1?"enrollment":"enrollments"}`),!o.length){n.innerHTML=`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        <h3>${t==="all"?"No enrollments yet":`No ${t} enrollments`}</h3>
        <p>Classes you join will live here with progress tracking.</p>
        <a class="bx-btn bx-btn--primary bx-btn--sm" href="/discover">Discover classes</a>
      </div>`;return}n.innerHTML=o.map(e=>{const d=e.title||"Class",i=Math.min(100,Math.round(e.progressPct??0)),l=e.entitySlug||"",c=e.slug&&l?`/${a(l)}/${e.kind==="course"?"courses":"classes"}/${a(e.slug)}`:"",r=e.nextLesson,h=e.status==="pending_payment"&&e.slug&&e.entitySlug?`/checkout?${e.kind==="course"?"course":"class"}=${encodeURIComponent(e.slug)}&entity=${encodeURIComponent(e.entitySlug)}`:"",p=e.status==="pending_payment"?h:r&&r.lessonId?`/app/lessons/?id=${encodeURIComponent(r.lessonId)}&enrollment=${encodeURIComponent(e.enrollmentId||e.id)}`:c,y=e.status==="pending_payment"?"Finish payment":e.status==="completed"?"Review course":i>0?"Resume learning":"Start learning",u=l?`/portal?entity=${encodeURIComponent(l)}`:"";return`<div class="bx-card bx-enr">
        <div class="bx-enr-cover">${g(d,e.cover)}</div>
        <div class="bx-enr-main">
          <div class="bx-row" style="gap:8px; flex-wrap:wrap">${w(e)} ${e.entityName?`<span class="bx-badge bx-badge--neutral">${a(e.entityName)}</span>`:""}</div>
          <h3 class="bx-enr-title">${a(d)}</h3>
          ${r?`<p class="bx-cont-sub" style="margin-top:3px">Next: ${a(r.title||"Lesson")}</p>`:""}
          <span class="bx-bar"><span style="width:${i}%"></span></span>
          <span class="bx-cont-sub" style="display:block; margin-top:6px">Progress: ${i}%${e.completedLessons?` · ${e.completedLessons} lessons done`:""}${e.enrolledAt?` · joined ${new Date(e.enrolledAt).toLocaleDateString()}`:""}</span>
        </div>
        <div class="bx-enr-aside">
          ${p?`<a class="bx-btn bx-btn--primary bx-btn--sm" href="${p}">${y}</a>`:""}
          ${c?`<a class="bx-btn bx-btn--outline bx-btn--sm" href="${c}">Details</a>`:""}
          ${u?`<a class="bx-btn bx-btn--outline bx-btn--sm" href="${u}">Portal</a>`:""}
        </div>
      </div>`}).join("")}(async()=>{if(v){try{x=(await m("my-enrollments",{},"user"))?.rows||[],b()}catch(t){document.getElementById("list").innerHTML=`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <h3>Couldn't load your classes</h3>
        <p>${a(t?.message||"Network issue.")}</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`}document.querySelectorAll("[data-status]").forEach(t=>t.addEventListener("click",()=>{document.querySelectorAll("[data-status]").forEach(n=>n.setAttribute("aria-pressed",String(n===t))),b(t.dataset.status)}))}})();(async()=>{if(v)try{const n=(await m("wishlist-toggle",{op:"list"},"user"))?.items||[];if(!n.length)return;const o=document.getElementById("saved-strip");o.hidden=!1,document.getElementById("saved-count").textContent=`${n.length} saved`,document.getElementById("saved-row").innerHTML=n.map(s=>`
        <a class="bx-saved-card" href="/${a(s.entitySlug||"")}/${s.kind==="class"?"classes":"courses"}/${a(s.slug||s.courseId||s.classId)}">
          <div class="bx-saved-cover">${g(s.title||"Course",s.coverUrl)}</div>
          <div class="bx-saved-body">
            <strong>${a(s.title||"Course")}</strong>
            ${s.subtitle?`<span class="bx-cont-sub" style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap">${a(s.subtitle)}</span>`:""}
            <div class="bx-between"><span class="bx-item-price" style="font-size:13.5px">${f(s.pricing)}</span><span class="bx-cont-go">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg> View</span></div>
          </div>
        </a>`).join("")}catch{}})();
