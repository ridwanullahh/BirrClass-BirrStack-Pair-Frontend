import{invokeFn as m,toast as i,fmtDate as u}from"./lb.C88_FysY.js";import{e as a}from"./directory.BGz5Cmbj.js";import{w as p}from"./admin-gate.DwBncGci.js";let s=[],o=[];const v=e=>{const t=Math.max(0,Math.min(5,Math.round(Number(e)||0)));return"★".repeat(t)+"☆".repeat(5-t)},l=(e,t,n)=>`<tr class="bx-adm-empty-row"><td colspan="${e}"><div class="bx-state" style="padding:22px">
      <h3>${a(t)}</h3><p>${a(n)}</p>
      <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
    </div></td></tr>`;function x(){const e=document.getElementById("rev-rows");document.getElementById("rev-count").textContent=s.length?`${s.length} pending review${s.length===1?"":"s"}`:"",e.innerHTML=s.length?s.map(t=>`
        <tr>
          <td><div class="bx-adm-cell-txt">
            <span class="is-main">${a(t.comment||"(no comment text)")}</span>
            <span class="bx-adm-cell-sub">${a(t.authorName||"Anonymous author")}${t.courseId?` · course ${a(t.courseId)}`:""}</span>
          </div></td>
          <td><span title="${Number(t.rating)||0} of 5" style="color:var(--bx-accent); letter-spacing:1px">${v(Number(t.rating))}</span> <span class="bx-cont-sub">(${Number(t.rating)||0})</span></td>
          <td class="bx-cont-sub">${t.createdAt?u(t.createdAt):"—"}</td>
          <td>
            <div class="bx-adm-rowops" data-id="${a(t.id)}">
              <button class="bx-btn bx-btn--primary bx-btn--sm" data-op="approve" type="button" aria-label="Approve review from ${a(t.authorName||"anonymous author")}">Approve</button>
              <button class="bx-btn bx-btn--outline bx-btn--sm" data-op="reject" type="button" aria-label="Reject review from ${a(t.authorName||"anonymous author")}">Reject</button>
            </div>
          </td>
        </tr>`).join(""):`<tr class="bx-adm-empty-row"><td colspan="4"><div class="bx-state" style="padding:22px">
          <h3>Queue is clear — nothing awaiting moderation.</h3><p>New pending course reviews will appear here the moment they arrive.</p>
        </div></td></tr>`}function g(){const e=document.getElementById("con-rows");document.getElementById("con-count").textContent=o.length?`${o.length} new message${o.length===1?"":"s"}`:"",e.innerHTML=o.length?o.map(t=>`
        <tr>
          <td><div class="bx-adm-cell-txt">
            <span class="is-main">${a(t.name||"Unnamed sender")}</span>
            <span class="bx-adm-cell-sub">${a(t.email||"")}</span>
          </div></td>
          <td><div class="bx-adm-cell-txt">
            <span class="is-main">${a(t.subject||"(no subject)")}</span>
            <span class="bx-adm-cell-sub">${a(t.message||"")}</span>
          </div></td>
          <td class="bx-cont-sub">${t.createdAt?u(t.createdAt):"—"}</td>
          <td>
            <div class="bx-adm-rowops" data-id="${a(t.id)}">
              <button class="bx-btn bx-btn--outline bx-btn--sm" data-op="resolve" type="button" aria-label="Mark message from ${a(t.name||t.email||"sender")} as resolved">Mark resolved</button>
            </div>
          </td>
        </tr>`).join(""):`<tr class="bx-adm-empty-row"><td colspan="4"><div class="bx-state" style="padding:22px">
          <h3>Queue is clear — nothing awaiting moderation.</h3><p>New contact-form messages will appear here the moment they arrive.</p>
        </div></td></tr>`}async function b(){try{const e=await m("admin-moderation-list",{},"user");return s=e?.reviews||[],o=e?.contacts||[],x(),g(),!0}catch(e){const t=e?.message||"The moderation queue did not respond.";return document.getElementById("rev-rows").innerHTML=l(4,"Couldn't load reviews",t),document.getElementById("con-rows").innerHTML=l(4,"Couldn't load messages",t),document.getElementById("rev-count").textContent="",document.getElementById("con-count").textContent="",!1}}async function c(e,t,n,r){r.disabled=!0;try{await m("admin-moderation-resolve",{kind:e,id:t,action:n},"user"),i(n==="approve"?"Review approved":n==="reject"?"Review rejected":"Message marked resolved","ok"),await b()}catch(d){i(d?.status===403?"Admin role required — the server refused this action.":d?.message||"Action failed — try again","err"),r.disabled=!1}}(async()=>(await p()).ok&&(await b(),document.getElementById("rev-rows")?.addEventListener("click",e=>{const t=e.target.closest('button[data-op="approve"], button[data-op="reject"]');if(!t||t.disabled)return;const n=t.closest(".bx-adm-rowops")?.getAttribute("data-id")||"";n&&c("review",n,t.dataset.op,t)}),document.getElementById("con-rows")?.addEventListener("click",e=>{const t=e.target.closest('button[data-op="resolve"]');if(!t||t.disabled)return;const n=t.closest(".bx-adm-rowops")?.getAttribute("data-id")||"";n&&c("contact",n,"resolve",t)})))();
