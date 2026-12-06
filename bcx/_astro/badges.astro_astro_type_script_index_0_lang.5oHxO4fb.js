import{bootstrapSession as g,batch as h}from"./lb.C88_FysY.js";import{e as s}from"./directory.BGz5Cmbj.js";const d=await g(),u='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>';(async()=>{if(!d)return;const i=document.getElementById("list");try{const t=await h([{kind:"query",collection:"badges",tag:"badges",limit:60},{kind:"query",collection:"badge_assertions",tag:"asserts",filter:{field:"userId",op:"eq",value:d.id},limit:60}],!0),o=t.badges?.data||[],n=t.asserts?.data||[],l=new Set(n.map(e=>e.badgeId)),r=document.getElementById("earned-count");n.length&&(r.textContent=`${n.length} earned`,r.hidden=!1),i.innerHTML=o.length||n.length?o.map(e=>{const a=l.has(e.id),c=e.icon?String(e.icon).startsWith("<")||String(e.icon).startsWith("<svg")?e.icon:`<img src="${s(e.icon)}" alt="" loading="lazy" />`:u;return`<div class="bx-card bx-card--pad bx-bdg-card ${a?"earned":""}">
              <div class="bx-bdg-ico">${c}</div>
              <h3 style="font-size:15px; margin:0 0 4px; font-weight:650">${s(e.name||"Badge")}</h3>
              <p class="bx-cont-sub" style="margin:0">${s(e.description||"")}</p>
              <span class="bx-badge ${a?"bx-badge--gold":"bx-badge--neutral"}" style="margin-top:12px">${a?"Earned":"Locked"}</span>
            </div>`}).join(""):`<div class="bx-state" style="grid-column:1/-1">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>
            <h3>Badges are coming to your journey</h3>
            <p>Keep learning — achievements unlock automatically as you hit milestones.</p>
            <a class="bx-btn bx-btn--primary bx-btn--sm" href="/app/my-classes">Resume learning</a>
          </div>`}catch(t){i.innerHTML=`<div class="bx-state" style="grid-column:1/-1">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <h3>Couldn't load badges</h3>
        <p>${s(t?.message||"The data plane did not respond.")} The rest of the console still works.</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`}})();
