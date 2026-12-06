import{batch as m,fmtDate as c,query as p}from"./lb.C88_FysY.js";import{e as n}from"./directory.BGz5Cmbj.js";import{w as u}from"./admin-gate.DwBncGci.js";const l=e=>`<span class="bx-badge ${e==="succeeded"?"bx-badge--ok":e==="pending"||e==="processing"?"bx-badge--warn":"bx-badge--danger"}">${n(e||"unknown")}</span>`;(async()=>{if(!(await u()).ok)return;const e=document.getElementById("kpis");try{const d=await m([{kind:"query",collection:"payments",tag:"pay",sort:"_created_at:desc",limit:100,count:!0},{kind:"query",collection:"enrollments",tag:"enr",filter:{field:"status",op:"eq",value:"active"},limit:1,count:!0}]),i=d.pay?.data||[],o=i.filter(t=>t.status==="succeeded"),r=o.reduce((t,s)=>t+(s.amount??0),0);e.innerHTML=`
        <div class="bx-adm-kpi"><div class="bx-adm-kpi-value">$${(r/100).toLocaleString()}</div><div class="bx-adm-kpi-label">Gross (succeeded)</div></div>
        <div class="bx-adm-kpi"><div class="bx-adm-kpi-value">${o.length}</div><div class="bx-adm-kpi-label">Succeeded payments</div></div>
        <div class="bx-adm-kpi"><div class="bx-adm-kpi-value">${typeof d.enr=="number"?d.enr:d.enr?.total??0}</div><div class="bx-adm-kpi-label">Active enrollments</div></div>`,document.getElementById("pay-count").textContent=`${i.length} in view`,document.getElementById("pay-rows").innerHTML=i.length?i.map(t=>`
          <tr>
            <td class="is-mono">${n(t.reference||t.id?.slice(0,14)||"—")}</td>
            <td class="is-num is-main">$${((t.amount??0)/100).toFixed(2)}</td>
            <td>${l(t.status||"")}</td>
            <td class="bx-cont-sub">${t._created_at?c(t._created_at):"—"}</td>
          </tr>`).join(""):`<tr class="bx-adm-empty-row"><td colspan="4"><div class="bx-state" style="padding:22px">
            <h3>No payments recorded yet</h3><p>Checkout sessions land here the moment they are created.</p>
          </div></td></tr>`;try{const s=(await p("payouts",{sort:"_created_at:desc",limit:60})).data||[];document.getElementById("payout-count").textContent=`${s.length} in view`,document.getElementById("payout-rows").innerHTML=s.length?s.map(a=>`
            <tr>
              <td class="is-mono">${n(String(a.entityId||"—").slice(0,12))}</td>
              <td class="is-num is-main">${n(a.currency||"$")}${((a.amount??0)/100).toFixed(2)}</td>
              <td class="bx-cont-sub">${n(String(a.method||"—").replace(/_/g," "))}</td>
              <td>${l(a.status||"")}</td>
              <td class="bx-cont-sub">${a.scheduledAt?c(a.scheduledAt):"—"}</td>
            </tr>`).join(""):`<tr class="bx-adm-empty-row"><td colspan="5"><div class="bx-state" style="padding:22px">
              <h3>No payouts yet</h3><p>Entity payouts appear here once they are scheduled.</p>
            </div></td></tr>`}catch{document.getElementById("payout-count").textContent="",document.getElementById("payout-rows").innerHTML=`<tr class="bx-adm-empty-row"><td colspan="5"><div class="bx-state" style="padding:22px">
          <h3>Payouts unavailable</h3><p>The payouts collection did not respond on this plane.</p>
        </div></td></tr>`}}catch(d){e.innerHTML=`<div class="bx-adm-notice bx-adm-notice--danger" style="grid-column:1/-1">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <div><h3>Finance data could not load</h3><p>${n(d?.message||"The data plane did not respond.")} <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()" style="margin-left:8px">Retry</button></p></div>
      </div>`}})();
