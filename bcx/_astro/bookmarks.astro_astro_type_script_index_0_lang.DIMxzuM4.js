import{bootstrapSession as l,query as d,fmtDate as c,req as m,toast as h}from"./lb.C88_FysY.js";import{e as o}from"./directory.BGz5Cmbj.js";const s=await l();if(!s){const t=encodeURIComponent(location.pathname+location.search);location.replace(`/login?next=${t}`)}(async()=>{if(!s)return;const t=document.getElementById("list");try{const n=(await d("lesson_bookmarks",{filter:{field:"userId",op:"eq",value:s.id},sort:"_created_at:desc",limit:80})).data||[];t.innerHTML=n.length?n.map(e=>`
          <div class="bx-card bx-card--pad bx-between" data-id="${o(e.id)}">
            <div style="min-width:0">
              <strong style="font-size:14.5px">${o(e.title||e.lessonTitle||"Lesson")}</strong>
              <p class="bx-cont-sub" style="margin-top:3px">${e.moduleTitle?o(e.moduleTitle)+" · ":""}saved ${c(e._created_at)}</p>
            </div>
            <div class="bx-row" style="gap:8px; flex:none">
              ${e.lessonId?`<a class="bx-btn bx-btn--outline bx-btn--sm" href="/app/lessons/?id=${encodeURIComponent(String(e.lessonId))}">Open</a>`:""}
              <button class="bx-del" data-del aria-label="Remove bookmark">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
                Remove
              </button>
            </div>
          </div>`).join(""):`<div class="bx-state">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            <h3>No bookmarks yet</h3>
            <p>Bookmark lessons while learning to find them fast here.</p>
            <a class="bx-btn bx-btn--primary bx-btn--sm" href="/discover">Find a class</a>
          </div>`,t.querySelectorAll("[data-del]").forEach(e=>e.addEventListener("click",async()=>{const i=e.closest("[data-id]"),r=e;r.disabled=!0;try{await m(`/collections/lesson_bookmarks/${i.dataset.id}`,{method:"DELETE",auth:!0}),i.remove()}catch{r.disabled=!1,h("Could not remove the bookmark — please try again.","err")}}))}catch(a){t.innerHTML=`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <p>${o(a?.message||"Could not load bookmarks.")}</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`}})();
