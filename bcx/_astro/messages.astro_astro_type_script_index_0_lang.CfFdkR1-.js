import{bootstrapSession as h,query as g,updateDoc as u,timeAgo as m}from"./lb.C88_FysY.js";import{e as d}from"./directory.BGz5Cmbj.js";const c=await h();if(!c){const e=encodeURIComponent(location.pathname+location.search);location.replace(`/login?next=${e}`)}let s=[];function f(e){const t=a=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`;return t(e==="enrollment"?'<path d="M22 10 12 5 2 10l10 5 10-5ZM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>':e==="certificate"?'<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>':e==="payment"?'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>':e==="announcement"?'<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>':'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>')}function p(){const e=new Map,t=[...s].sort((a,o)=>new Date(o._created_at||0).getTime()-new Date(a._created_at||0).getTime());for(const a of t){const o=a.title||"Notification",r=a.kind||"general",n=`${r}:${o}`;e.has(n)||e.set(n,{key:n,title:o,kind:r,items:[]}),e.get(n).items.push(a)}return Array.from(e.values())}function l(){const e=document.getElementById("list"),t=p();if(!t.length){e.innerHTML=`<div class="bx-state" style="border:0">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"/></svg>
        <h3>Inbox zero</h3>
        <p>Announcements and updates about your classes arrive here.</p>
      </div>`;return}e.innerHTML=t.map((a,o)=>{const r=a.items[0];return`<button type="button" class="bx-conv ${a.items.some(i=>!i.readAt)?"is-unread":""}" data-thread="${o}">
        <span class="bx-conv-ico">${f(a.kind)}</span>
        <span class="bx-conv-main">
          <span class="bx-conv-title">${d(a.title)}</span>
          <span class="bx-conv-snippet">${d(String(r.body||"").slice(0,90)||"No preview")}</span>
        </span>
        <span class="bx-conv-time">${r._created_at?m(r._created_at):""}</span>
      </button>`}).join(""),e.querySelectorAll("[data-thread]").forEach(a=>a.addEventListener("click",()=>v(Number(a.dataset.thread))))}async function v(e){const t=p()[e];if(!t)return;const a=document.getElementById("msg-pane"),o=document.getElementById("thread-body");document.getElementById("thread-title").textContent=t.title,a.dataset.open="1",o.innerHTML=t.items.map(n=>`
      <article class="bx-thread-card">
        <div class="bx-between">
          <h3>${d(n.title||t.title)}</h3>
          <span class="bx-cont-sub" style="flex:none">${n._created_at?m(n._created_at):""}</span>
        </div>
        <p>${d(n.body||"")}</p>
      </article>`).join("");const r=t.items.filter(n=>!n.readAt);if(r.length)try{await Promise.all(r.map(n=>u("notifications",n.id,{readAt:new Date().toISOString()},!0))),s=s.map(n=>t.items.some(i=>i.id===n.id)?{...n,readAt:n.readAt||new Date().toISOString()}:n)}catch{}l(),document.getElementById("list").querySelectorAll("[data-thread]").forEach((n,i)=>n.classList.toggle("is-active",i===e))}(async()=>{if(c)try{s=(await g("notifications",{filter:{field:"userId",op:"eq",value:c.id},sort:"_created_at:desc",limit:60})).data||[],l()}catch{document.getElementById("list").innerHTML=`<div class="bx-state" style="border:0">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <h3>Couldn't load messages</h3>
        <p>Please refresh to try again.</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`}})();document.getElementById("msg-back")?.addEventListener("click",()=>{document.getElementById("msg-pane").dataset.open="0"});document.getElementById("mark-all")?.addEventListener("click",async function(){this.disabled=!0;try{const e=s.filter(t=>!t.readAt);await Promise.all(e.map(t=>u("notifications",t.id,{readAt:new Date().toISOString()},!0))),s=s.map(t=>({...t,readAt:t.readAt||new Date().toISOString()})),l()}catch{}this.disabled=!1});
