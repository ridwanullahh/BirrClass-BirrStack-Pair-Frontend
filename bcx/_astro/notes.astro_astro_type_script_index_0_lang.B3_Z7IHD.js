import{bootstrapSession as v,query as p,fmtDate as b,insertDoc as y,toast as u,req as f}from"./lb.C88_FysY.js";import{e as s}from"./directory.BGz5Cmbj.js";const a=await v();if(!a){const t=encodeURIComponent(location.pathname+location.search);location.replace(`/login?next=${t}`)}const m=(t,e,n,o)=>`
    <div class="bx-card bx-card--pad bx-note" data-id="${s(t)}">
      <div class="bx-note-main">
        <strong style="font-size:14.5px">${s(e)}</strong>
        <p>${s(n)}</p>
        <span class="bx-cont-sub" style="display:block; margin-top:7px">${s(o)}</span>
      </div>
      <button class="bx-del" data-del aria-label="Delete note">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
        Delete
      </button>
    </div>`;async function g(t,e,n){e.disabled=!0;try{await f(`/collections/lesson_notes/${t}`,{method:"DELETE",auth:!0}),n.remove()}catch{e.disabled=!1,u("Could not delete the note — please try again.","err")}}function h(t){t.querySelectorAll("[data-del]").forEach(e=>e.addEventListener("click",()=>{const n=e.closest("[data-id]"),o=n.dataset.id;g(o,e,n)}))}(async()=>{if(!a)return;const t=document.getElementById("list");try{const n=(await p("lesson_notes",{filter:{field:"userId",op:"eq",value:a.id},sort:"_created_at:desc",limit:80})).data||[];t.innerHTML=n.length?n.map(o=>m(o.id,o.title||"Note",o.note||o.body||"",b(o._created_at))).join(""):`<div class="bx-state">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6M16 13H8m8 4H8"/></svg>
            <h3>No notes yet</h3>
            <p>Notes you write stay private to your account.</p>
          </div>`,h(t)}catch(e){t.innerHTML=`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <p>${s(e?.message||"Could not load notes.")}</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`}})();const c=document.getElementById("note-form");c.addEventListener("submit",async t=>{t.preventDefault();const e=document.getElementById("n-error"),n=document.getElementById("n-save");e.hidden=!0;const o=document.getElementById("title").value.trim(),i=document.getElementById("body").value.trim();if(!o||!i){e.textContent="Both a title and a note are required.",e.hidden=!1;return}n.disabled=!0;try{const r=await y("lesson_notes",{userId:a.id,title:o,note:i},!0),d=document.getElementById("list"),l=d.querySelector(".bx-state");l&&l.remove(),d.insertAdjacentHTML("afterbegin",m(r.id,o,i,"just now")),h(d),c.reset(),u("Note saved.","ok")}catch(r){e.textContent=r?.message||"Could not save the note.",e.hidden=!1}finally{n.disabled=!1}});
