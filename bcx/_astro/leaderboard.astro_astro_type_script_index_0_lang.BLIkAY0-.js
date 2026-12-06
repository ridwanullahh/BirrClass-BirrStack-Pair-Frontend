import{bootstrapSession as g,batch as k}from"./lb.C88_FysY.js";import{e as m}from"./directory.BGz5Cmbj.js";const l=await g(),c=document.getElementById("lb-list");let d=[];function b(t){const a=Date.now(),p=t==="week"?d.filter(e=>a-new Date(e._created_at||e.createdAt||0).getTime()<7*864e5):d,o=new Map;for(const e of p){const n=String(e.userId||"anon"),s=o.get(n)||{name:e.userName||"",email:"",count:0,minutes:Number(e.minutesSpent)||0};s.count+=1,s.minutes+=Number(e.minutesSpent)||0,!s.name&&e.userName&&(s.name=e.userName),o.set(n,s)}const r=[...o.entries()].map(([e,n])=>({id:e,...n})).sort((e,n)=>n.count-e.count||n.minutes-e.minutes).slice(0,25),u=r[0]?.count||1;if(!r.length){c.innerHTML=`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8m-4-4v4M6 4h12v4a6 6 0 0 1-12 0V4Z"/><path d="M6 6H4a2 2 0 0 0 2 5m12-5h2a2 2 0 0 1-2 5"/></svg>
        <h3>No standings yet ${t==="week"?"this week":""}</h3>
        <p>Complete lessons to appear here. Every finished lesson counts toward the leaderboard.</p>
        <a class="bx-btn bx-btn--primary bx-btn--sm" href="/app/my-classes">Go to my classes</a>
      </div>`;return}c.innerHTML=r.map((e,n)=>{const s=n+1;(e.name||e.email||"L")[0]?.toUpperCase();const i=e.name||e.email.split("@")[0]||"Learner",h=e.id===l?.id?i:i.split(" ")[0]+" "+(i.split(" ")[1]?.[0]||"")+".",v=e.minutes?` · ${e.minutes}m`:"";return`<div class="bx-card bx-lb-row ${s<=3?`top${s}`:""} ${e.id===l?.id?"me":""}">
        <span class="bx-lb-rank" aria-label="Rank ${s}">${s}</span>
        <div class="bx-lb-name">
          <b>${m(h)}${e.id===l?.id?" · You":""}</b>
          <span>${e.count} lesson${e.count===1?"":"s"}${v}</span>
          <div class="bx-lb-bar"><i style="width:${Math.round(e.count/u*100)}%"></i></div>
        </div>
        <div class="bx-lb-score"><b>${e.count*10}</b><span>pts</span></div>
      </div>`}).join("")}(async()=>{try{d=(await k([{kind:"query",collection:"lesson_progress",tag:"progress",limit:300,sort:"_created_at:desc"}],!0)).progress?.data||[],b("week")}catch(t){c.innerHTML=`<div class="bx-state">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <h3>Couldn't load the leaderboard</h3>
        <p>${m(t?.message||"The data plane did not respond.")} Try again.</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`}})();document.querySelectorAll(".bx-seg-btn").forEach(t=>t.addEventListener("click",()=>{document.querySelectorAll(".bx-seg-btn").forEach(a=>{a.classList.remove("is-active"),a.setAttribute("aria-selected","false")}),t.classList.add("is-active"),t.setAttribute("aria-selected","true"),b(t.getAttribute("data-period")==="all"?"all":"week")}));
