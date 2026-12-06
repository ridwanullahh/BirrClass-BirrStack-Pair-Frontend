import{bootstrapSession as d,query as l,fmtDate as c}from"./lb.C88_FysY.js";import{e as t}from"./directory.BGz5Cmbj.js";const a=await d();(async()=>{if(!a)return;const i=document.getElementById("list");try{const r=(await l("certificates",{filter:{field:"learnerUserId",op:"eq",value:a.id},sort:"_created_at:desc",limit:50})).data||[],n=document.getElementById("cert-count");r.length&&(n.textContent=`${r.length} earned`,n.hidden=!1),i.innerHTML=r.length?r.map(e=>{const s=e.code||e.verificationCode||e.id;return`<div class="bx-card bx-card--pad bx-cert">
              <div class="bx-cert-ribbon" aria-hidden="true"></div>
              <div class="bx-cert-ico">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>
              </div>
              <h3 style="font-size:16.5px; font-family:var(--bx-font-serif); margin:0; font-weight:600">${t(e.title||e.courseTitle||"Certificate of completion")}</h3>
              <p class="bx-cont-sub" style="margin:0">Issued ${c(e.issuedAt||e._created_at)}${e.grade?` · Grade: ${t(e.grade)}`:""}</p>
              <p class="bx-cert-code" style="margin:0">Code: ${t(s)}</p>
              <div class="bx-row" style="gap:8px; margin-top:6px">
                <a class="bx-btn bx-btn--gold bx-btn--sm" href="/verify/${encodeURIComponent(s)}">Verify</a>
                ${e.url?`<a class="bx-btn bx-btn--outline bx-btn--sm" href="${t(e.url)}" target="_blank" rel="noopener">Open</a>`:""}
              </div>
            </div>`}).join(""):`<div class="bx-state">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>
            <h3>No certificates yet</h3>
            <p>Complete a class or course to earn your first verifiable certificate.</p>
            <a class="bx-btn bx-btn--primary bx-btn--sm" href="/discover">Start learning</a>
          </div>`}catch(o){i.innerHTML=`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <h3>Couldn't load certificates</h3>
        <p>${t(o?.message||"The data plane did not respond.")} The rest of the console still works.</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`}})();
