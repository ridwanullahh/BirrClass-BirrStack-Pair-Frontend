import{query as m,invokeFn as p,toast as u}from"./lb.C88_FysY.js";import{e as s}from"./directory.BGz5Cmbj.js";import{w as g}from"./admin-gate.DwBncGci.js";let a=[];function l(d=""){const e=document.getElementById("rows"),i=d.toLowerCase().trim(),o=a.filter(t=>!i||String(t.name||"").toLowerCase().includes(i)||String(t.slug||"").toLowerCase().includes(i));document.getElementById("count").textContent=`${o.length} shown · ${a.length} total`,e.innerHTML=o.length?o.map(t=>`
        <tr data-id="${s(t.id)}">
          <td><div class="bx-adm-cell-txt">
            <span class="is-main">${s(t.name||"Unnamed")}</span>
            <span class="bx-adm-cell-sub is-mono">/${s(t.slug||"")}</span>
          </div></td>
          <td><span class="bx-badge ${t.type==="educator"?"bx-badge--gold":"bx-badge--neutral"}">${s(t.type||"org")}</span></td>
          <td><span class="bx-badge ${t.status==="active"?"bx-badge--ok":t.status==="suspended"?"bx-badge--danger":"bx-badge--neutral"}">${s(t.status||"unknown")}</span></td>
          <td class="is-num">${t.stats?.enrolledLearners??0}</td>
          <td><div class="bx-adm-cell-actions">
            <a class="bx-btn bx-btn--ghost bx-btn--sm" href="/${s(t.slug)}">View</a>
            ${t.status==="active"?'<button class="bx-btn bx-btn--outline bx-btn--sm" data-act="suspend">Suspend</button>':'<button class="bx-btn bx-btn--outline bx-btn--sm" data-act="activate">Activate</button>'}
          </div></td>
        </tr>`).join(""):`<tr class="bx-adm-empty-row"><td colspan="5"><div class="bx-state" style="padding:22px">
          <h3>${a.length?"No entities match":"No entities yet"}</h3>
          <p>${a.length?"Adjust the filter to see more.":"Entity portals appear here the moment they are created."}</p>
        </div></td></tr>`,e.querySelectorAll("[data-act]").forEach(t=>t.addEventListener("click",async function(){const r=this.closest("tr").dataset.id,c=this.dataset.act;this.disabled=!0;try{await p("admin-entity-status",{entityId:r,status:c==="suspend"?"suspended":"active"},"user");const n=a.find(b=>b.id===r);n&&(n.status=c==="suspend"?"suspended":"active"),u(c==="suspend"?"Entity suspended.":"Entity activated.","ok"),l(document.getElementById("q").value)}catch(n){u(n?.message||"Action failed — the entity status did not change.","err"),this.disabled=!1}}))}(async()=>{if(!(await g()).ok)return;const d=document.getElementById("rows");try{a=(await m("entities",{sort:"_created_at:desc",limit:200})).data||[],l()}catch(e){d.innerHTML=`<tr class="bx-adm-empty-row"><td colspan="5"><div class="bx-state" style="padding:22px">
        <h3>Couldn't load entities</h3><p>${s(e?.message||"The data plane did not respond.")} Try again.</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div></td></tr>`,document.getElementById("count").textContent="";return}document.getElementById("q")?.addEventListener("input",e=>l(e.target.value))})();
