import{query as o}from"./lb.C88_FysY.js";import{e as s,a}from"./directory.BGz5Cmbj.js";(async()=>{const t=document.getElementById("docs");t.innerHTML='<div class="skeleton" style="height:72px"></div><div class="skeleton" style="height:72px"></div>';try{const r=(await o("cms_docs",{filter:{field:"status",op:"eq",value:"published"},sort:"_created_at:asc",limit:60})).data||[];t.innerHTML=r.length?r.map(e=>`
        <a class="card card-pad card-hover between" href="/docs/${s(e.section||"guide")}/${s(e.slug)}">
          <div style="min-width:0">
            <strong style="font-size:15px">${s(e.title||"Untitled")}</strong>
            <p class="hz-sub">${s(e.summary||"")}</p>
          </div>
          <span class="dc-go" style="display:inline-flex; align-items:center; gap:4px; color:var(--primary-strong); font-weight:600; font-size:13.5px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg> Read</span>
        </a>`).join(""):a("No docs published yet.")}catch(i){t.innerHTML=a(i?.message)}})();
