import{bootstrapSession as u,batch as x}from"./lb.C88_FysY.js";import{e as p}from"./directory.BGz5Cmbj.js";const o=await u();if(!o){const n=encodeURIComponent(location.pathname+location.search);location.replace(`/login?next=${n}`)}function v(n){const s=Math.max(0,Math.min(100,n)),t=24,r=2*Math.PI*t;return`<span class="bx-ring-sm" role="img" aria-label="${s}% complete">
      <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="${t}" fill="none" stroke="var(--bx-surface-3)" stroke-width="5"></circle>
        <circle cx="28" cy="28" r="${t}" fill="none" stroke="${s>=100?"var(--bx-ok)":"var(--bx-primary)"}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${r}" stroke-dashoffset="${r*(1-s/100)}" style="transition:stroke-dashoffset .6s cubic-bezier(.22,.61,.36,1)"></circle>
      </svg>
      <b>${s}%</b>
    </span>`}(async()=>{if(!o)return;const n=document.getElementById("list");try{const s=await x([{kind:"query",collection:"enrollments",tag:"enr",filter:{field:"learnerUserId",op:"eq",value:o.profile?.id||o.id},sort:"_updated_at:desc",limit:40},{kind:"query",collection:"lesson_progress",tag:"lp",filter:{field:"learnerUserId",op:"eq",value:o.profile?.id||o.id},limit:100},{kind:"query",collection:"classes",tag:"cls",limit:60}],!0),t=s.enr?.data||[],r=new Map((s.cls?.data||[]).map(e=>[String(e.id),e])),i=s.lp?.data||[],g=t.length?Math.round(t.reduce((e,c)=>e+Math.min(100,c.progressPct??0),0)/t.length):0,m=i.filter(e=>e.completedAt).length,h=t.filter(e=>(e.progressPct??0)>=100||e.status==="completed").length;document.getElementById("ps-classes").textContent=String(t.length),document.getElementById("ps-lessons").textContent=String(m),document.getElementById("ps-avg").textContent=`${g}%`,document.getElementById("ps-completed").textContent=String(h),n.innerHTML=t.length?t.map(e=>{const b=(r.get(e.classId)||{}).title||e.title||"Class",l=i.filter(d=>d.enrollmentId===e.id&&d.completedAt).length,a=Math.min(100,Math.round(e.progressPct??0));return`<div class="bx-card bx-prog">
          <div class="bx-prog-row">
            ${v(a)}
            <div class="bx-prog-main">
              <div class="bx-between" style="gap:10px">
                <span class="bx-prog-title">${p(b)}</span>
                ${a>=100?'<span class="bx-badge bx-badge--ok">Completed</span>':`<span class="bx-badge bx-badge--neutral">${e.status==="dropped"?"Dropped":"Active"}</span>`}
              </div>
              <span class="bx-prog-sub">${l?`${l} lesson${l===1?"":"s"} completed`:a>=100?"Completed — ma sha Allah!":"Progress updates as you complete lessons."}</span>
              <span class="bx-bar"><span style="width:${a}%"></span></span>
            </div>
          </div>
        </div>`}).join(""):`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z"/></svg>
        <h3>Nothing to track yet</h3>
        <p>Enroll in a class and your progress will map itself here.</p>
        <a class="bx-btn bx-btn--primary bx-btn--sm" href="/discover">Discover classes</a>
      </div>`}catch(s){n.innerHTML=`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <h3>Couldn't load progress</h3>
        <p>${p(s?.message||"Network issue.")}</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`}})();
