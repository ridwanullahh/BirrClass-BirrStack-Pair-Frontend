import{cachedUser as a,invokeFn as i,toast as l,timeAgo as c}from"./lb.C88_FysY.js";import{e as o}from"./directory.BGz5Cmbj.js";function d(t){const e=document.getElementById("ann-list"),s=document.getElementById("ann-count");if(t.length&&(s.textContent=`${t.length} update${t.length===1?"":"s"}`,s.hidden=!1),!t.length){e.innerHTML='<div class="bx-ann-row"><div class="bx-cont-sub">No announcements yet — when your educators post updates they will land here.</div></div>';return}e.innerHTML=t.map(n=>`
      <article class="bx-ann-item">
        <span class="bx-ann-pin" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>
        </span>
        <div style="flex:1; min-width:0">
          <h3 class="bx-ann-title">${o(n.title||"Announcement")}</h3>
          <div class="bx-ann-meta">${o(n.entityName||n.className||n.authorName||"Your educator")} · ${c(n.publishedAt||n.at||n._created_at||Date.now())}</div>
          <p class="bx-ann-body">${o(n.body||n.message||"").slice(0,600)}</p>
        </div>
      </article>
    `).join("")}(async()=>{if(a())try{let e=[];try{e=(await i("my-announcements",{},"user"))?.items||[]}catch{e=[]}d(e)}catch(e){document.getElementById("ann-list").innerHTML=`<div class="bx-ann-row"><div class="bx-cont-sub">Could not load announcements — ${o(e?.message||"the data plane did not respond.")}. <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button></div></div>`,l("Announcements unavailable right now.","err")}})();
