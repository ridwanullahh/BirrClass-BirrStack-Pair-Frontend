import{query as b,invokeFn as g,toast as p}from"./lb.C88_FysY.js";import{e as l}from"./directory.BGz5Cmbj.js";import{w as x}from"./admin-gate.DwBncGci.js";const m=25;let c=[],d=1;const y=n=>`<span class="bx-badge ${{platform_admin:"bx-badge--gold",platform_support:"bx-badge--gold",entity_admin:"bx-badge--ok",educator:"bx-badge--ink"}[n]||"bx-badge--neutral"}">${l(n)}</span>`,f=n=>`<span class="bx-badge ${n==="active"?"bx-badge--ok":n==="suspended"?"bx-badge--danger":"bx-badge--neutral"}">${l(n||"unknown")}</span>`;function h(){const n=(document.getElementById("q")?.value||"").toLowerCase().trim(),a=document.getElementById("f-role")?.value||"";return c.filter(e=>{const r=!n||String(e.name||"").toLowerCase().includes(n)||String(e.email||"").toLowerCase().includes(n),o=!a||(e.role||"user")===a;return r&&o})}function i(){const n=document.getElementById("rows"),a=h(),e=Math.max(1,Math.ceil(a.length/m));d=Math.min(d,e);const r=a.slice((d-1)*m,d*m);document.getElementById("count").textContent=`${a.length} match${a.length===1?"":"es"} · ${c.length} total`,n.innerHTML=r.length?r.map(t=>`
        <tr>
          <td><div class="bx-adm-cell-main">
            <span class="bx-avatar" style="width:30px; height:30px; font-size:12px">${l((t.name||t.email||"?")[0].toUpperCase())}</span>
            <div class="bx-adm-cell-txt"><span class="is-main">${l(t.name||"Unnamed")}</span><span class="bx-adm-cell-sub">${l(t.email||"")}</span></div>
          </div></td>
          <td>${y(t.role||"user")}</td>
          <td>${f(t.status||"")}</td>
          <td class="bx-cont-sub">${t._created_at?new Date(t._created_at).toLocaleDateString():"—"}</td>
          <td>
            <div class="bx-adm-rowops" data-uid="${l(t.id)}">
              <select class="bx-input bx-adm-opsel" data-op="role" aria-label="Change role for ${l(t.email||t.id)}">
                ${["user","educator","entity_admin","platform_support","platform_admin"].map(s=>`<option value="${s}"${(t.role||"user")===s?" selected":""}>${s}</option>`).join("")}
              </select>
              <button class="bx-btn bx-btn--outline bx-btn--sm" data-op="toggle-status" type="button">${(t.status||"")==="suspended"?"Activate":"Suspend"}</button>
            </div>
          </td>
        </tr>`).join(""):`<tr class="bx-adm-empty-row"><td colspan="4"><div class="bx-state" style="padding:22px">
          <h3>No users match</h3><p>Adjust the filter, or clear it to see everyone.</p>
        </div></td></tr>`;const o=document.getElementById("pager");o.hidden=a.length<=m,document.getElementById("pager-info").textContent=`Page ${d} of ${e} — ${a.length} shown`,document.getElementById("pg-prev").disabled=d<=1,document.getElementById("pg-next").disabled=d>=e}(async()=>{if(!(await x()).ok)return;const n=document.getElementById("rows");try{c=(await b("users",{sort:"_created_at:desc",limit:200})).data||[],i()}catch(a){n.innerHTML=`<tr class="bx-adm-empty-row"><td colspan="4"><div class="bx-state" style="padding:22px">
        <h3>Couldn't load users</h3><p>${l(a?.message||"The data plane did not respond.")} Try again.</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div></td></tr>`,document.getElementById("count").textContent="";return}n.addEventListener("click",async a=>{const e=a.target.closest('button[data-op="toggle-status"]');if(!e)return;const o=e.closest(".bx-adm-rowops")?.dataset.uid||"";if(!o)return;const t=e.textContent?.trim()==="Suspend";e.disabled=!0;try{await g("admin-user-update",{userId:o,action:t?"suspend":"activate"},"user"),p(t?"User suspended":"User activated");const s=c.find(u=>u.id===o);s&&(s.status=t?"suspended":"active"),e.textContent=t?"Activate":"Suspend"}catch(s){p(s?.message||"Update failed — try again","err")}finally{e.disabled=!1}}),n.addEventListener("change",async a=>{const e=a.target.closest('select[data-op="role"]');if(!e)return;const o=e.closest(".bx-adm-rowops")?.dataset.uid||"",t=e.value;if(o){e.disabled=!0;try{await g("admin-user-update",{userId:o,action:"role",role:t},"user"),p(`Role set to ${t}`);const s=c.find(u=>u.id===o);s&&(s.role=t),i()}catch(s){p(s?.message||"Role change failed","err"),i()}finally{e.disabled=!1}}}),document.getElementById("q")?.addEventListener("input",()=>{d=1,i()}),document.getElementById("f-role")?.addEventListener("change",()=>{d=1,i()}),document.getElementById("pg-prev")?.addEventListener("click",()=>{d=Math.max(1,d-1),i()}),document.getElementById("pg-next")?.addEventListener("click",()=>{d+=1,i()})})();
