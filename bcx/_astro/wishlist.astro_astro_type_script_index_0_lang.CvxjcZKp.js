import{cachedUser as d,invokeFn as c,toast as u}from"./lb.C88_FysY.js";import{e as i,c as g,p as b}from"./directory.BGz5Cmbj.js";const h='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';let n=[];const p=e=>{const s=String(e?.entitySlug||""),t=e.kind==="course"?"courses":"classes",r=e.slug||e.refSlug||"";return r?s?`/${i(s)}/${t}/${i(r)}`:`/${t}/${i(r)}`:"/discover"};function v(e){const s=e.kind==="course"?"Course":"Live class",t=e.title||e.refSlug||"Saved item",r=g(String(t),e.coverUrl||null),o=e.kind==="course"&&e.pricing?`<span class="bx-stat-value" style="font-size:14px">${b(e.pricing)}</span>`:"";return`<a class="bx-card bx-card--pad bx-wish-item" href="${p(e)}">
      <div class="bx-wish-cover">${r}</div>
      <div class="bx-between" style="gap:8px">
        <span class="bx-badge ${e.kind==="course"?"bx-badge--neutral":"bx-badge--gold"}">${s}</span>
        ${o}
      </div>
      <h3 style="font-size:15px; font-weight:650; margin:8px 0 0; font-family:var(--bx-font-serif); color:var(--bx-text)">${i(String(t))}</h3>
      ${e.subtitle?`<p class="bx-cont-sub" style="margin:4px 0 0">${i(String(e.subtitle))}</p>`:""}
      <button class="bx-wish-remove" data-id="${i(String(e.id??e.refId??""))}" aria-label="Remove ${i(String(t))} from saved" type="button">${h}</button>
    </a>`}function l(){const e=document.getElementById("wish-grid");if(!n.length){e.innerHTML=`<div class="bx-state" style="grid-column:1/-1">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.9 8.8-8.9a5.5 5.5 0 0 0 0-7.8Z"/></svg>
        <h3>Nothing saved yet</h3>
        <p>Tap the heart on any class or course to keep it here.</p>
        <a class="bx-btn bx-btn--primary bx-btn--sm" href="/discover">Browse classes</a>
      </div>`;return}e.innerHTML=n.map(s=>v(s)).join(""),e.querySelectorAll(".bx-wish-remove").forEach(s=>{s.addEventListener("click",async t=>{t.preventDefault(),t.stopPropagation();const r=s.dataset.id,o=n.find(a=>a.id===r);n=n.filter(a=>a.id!==r),l();try{await c("wishlist-toggle",{op:"remove",kind:o?.kind==="course"?"course":"class",refId:o?.refId},"user"),u("Removed from your saved list.","ok")}catch{}})})}(async()=>{const e=document.getElementById("wish-grid");if(d())try{if(n=(await c("wishlist-toggle",{op:"list"},"user"))?.items||[],!n.length){l();return}l()}catch(t){e.innerHTML=`<div class="bx-state"><h3>Could not load your wishlist</h3><p>${i(t?.message||"The data plane did not respond.")} Try again.</p><button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button></div>`}})();
