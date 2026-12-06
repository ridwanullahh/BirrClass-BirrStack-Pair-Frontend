import{bootstrapSession as D,invokeFn as j,batch as C}from"./lb.C88_FysY.js";import{e as M}from"./directory.BGz5Cmbj.js";const c=await D();if(!c){const e=encodeURIComponent(location.pathname+location.search);location.replace(`/login?next=${e}`)}(async()=>{try{const e=await j("learner-risk",{},"user");if(!e?.ok)return;const l=document.getElementById("risk-band");if(!l)return;e.atRisk&&(l.hidden=!1,l.className="bx-risk",l.innerHTML=`
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4m0 4h.01"/></svg>
          <div style="flex:1; min-width:220px">
            <b>You're at risk of falling behind</b>
            <p>No lesson activity for ${e.daysInactive===999?"a while":e.daysInactive+" days"} across ${e.activeEnrollments} active class${e.activeEnrollments===1?"":"es"}.</p>
          </div>
          <a class="bx-btn bx-btn--primary bx-btn--sm" style="text-decoration:none" href="/app/my-classes">Resume learning</a>`)}catch{}})();const L=e=>`<div class="bx-state" style="padding:34px 20px">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18M8 16v-5M13 16V8M18 16v-3"/></svg>
    <h3>No data yet</h3>
    <p>${M(e)}</p>
    <a class="bx-btn bx-btn--primary bx-btn--sm" href="/discover">Discover classes</a>
  </div>`;(async()=>{if(c)try{const e=await C([{kind:"query",collection:"enrollments",tag:"enr",filter:{field:"learnerUserId",op:"eq",value:c.profile?.id||c.id},sort:"_created_at:desc",limit:100,count:!0},{kind:"query",collection:"lesson_progress",tag:"lp",filter:{field:"learnerUserId",op:"eq",value:c.profile?.id||c.id},limit:200},{kind:"query",collection:"certificates",tag:"certs",filter:{field:"learnerUserId",op:"eq",value:c.profile?.id||c.id},limit:50,count:!0}],!0),l=e.enr?.data||[],u=e.lp?.data||[],q=e.certs?.data||[],B=l.filter(t=>(t.progressPct??0)>=100||t.status==="completed").length,T=new Set(u.filter(t=>t.completedAt).map(t=>t.lessonId)).size,F=u.reduce((t,a)=>t+(a.minutesSpent??0),0);document.getElementById("kpis").innerHTML=`
        <div class="bx-statcard"><div class="bx-stat-value bx-tabular">${l.length}</div><div class="bx-stat-label">Total enrollments</div></div>
        <div class="bx-statcard"><div class="bx-stat-value bx-tabular">${B}</div><div class="bx-stat-label">Completed</div></div>
        <div class="bx-statcard"><div class="bx-stat-value bx-tabular">${T}</div><div class="bx-stat-label">Lessons done</div></div>
        <div class="bx-statcard"><div class="bx-stat-value bx-tabular">${Math.round(F/60)}h</div><div class="bx-stat-label">Time learning</div></div>`;const h={},m=new Date;for(let t=7;t>=0;t--){const a=new Date(m.getFullYear(),m.getMonth()-t,1);h[`${a.getFullYear()}-${a.getMonth()}`]=0}for(const t of l){const a=new Date(t._created_at),r=`${a.getFullYear()}-${a.getMonth()}`;r in h&&h[r]++}const b=Object.entries(h),I=b.map(([,t])=>t),g=Math.max(1,...I),y=document.getElementById("chart");if(l.length===0)y.innerHTML=L("Enroll a class and your monthly activity will chart itself here.");else{const x=300/b.length-10,v=b.map(([s,i],$)=>{const n=new Date(m.getFullYear(),m.getMonth()-(7-$),1).toLocaleString("en",{month:"short"}),o=Math.max(3,i/g*134),d=15+$*(300/b.length),H=148-o;return`<g>
            <rect class="bx-bar-r ${i===g&&i>0?"is-hot":""}" x="${d}" y="${H}" width="${x}" height="${o}" rx="4"><title>${n}: ${i}</title></rect>
            ${i>0?`<text class="bx-val" x="${d+x/2}" y="${H-5}" text-anchor="middle">${i}</text>`:""}
            <text class="bx-lab" x="${d+x/2}" y="164" text-anchor="middle">${n}</text>
          </g>`}).join("");y.innerHTML=`<svg class="bx-chart" viewBox="0 0 320 170" role="img" aria-label="Enrollments per month, last 8 months">
          <line class="bx-axis" x1="10" y1="148" x2="310" y2="148"></line>
          ${[.5,1].map(s=>`<line class="bx-grid-l" x1="10" y1="${148-s*134}" x2="310" y2="${148-s*134}"></line>`).join("")}
          ${v}
        </svg>`}const f=document.getElementById("spark"),p=new Array(12).fill(0),k=Date.now();for(const t of u){if(!t.completedAt)continue;const a=new Date(t.completedAt).getTime();if(Number.isNaN(a))continue;const r=Math.floor((k-a)/(7*864e5));r>=0&&r<12&&p[11-r]++}if(p.reduce((t,a)=>t+a,0)===0)f.innerHTML=L("Complete lessons and your weekly rhythm will draw itself here.");else{const x=Math.max(1,...p),v=300/(p.length-1),s=p.map((n,o)=>[10+o*v,148-n/x*132]),i=s.map(([n,o],d)=>`${d===0?"M":"L"}${n.toFixed(1)},${o.toFixed(1)}`).join(" "),$=`${i} L${s[s.length-1][0].toFixed(1)},148 L${s[0][0].toFixed(1)},148 Z`,w=[0,3,6,9,11].map(n=>{const o=new Date(k-(11-n)*7*864e5);return`<text class="bx-lab" x="${s[n][0].toFixed(1)}" y="164" text-anchor="middle">${o.toLocaleString("en",{month:"short"})} ${o.getDate()}</text>`}).join("");f.innerHTML=`<svg class="bx-chart" viewBox="0 0 320 170" role="img" aria-label="Lessons completed per week, last 12 weeks">
          <line class="bx-axis" x1="10" y1="148" x2="310" y2="148"></line>
          <path class="bx-spark-fill" d="${$}"></path>
          <path class="bx-spark-line" d="${i}"></path>
          ${s.map(([n,o],d)=>d===p.length-1||p[d]===x?`<circle class="bx-spark-dot" cx="${n.toFixed(1)}" cy="${o.toFixed(1)}" r="3"></circle>`:"").join("")}
          <text class="bx-val" x="${s[s.length-1][0].toFixed(1)}" y="${(s[s.length-1][1]-8).toFixed(1)}" text-anchor="end">${x}/wk peak</text>
          ${w}
        </svg>`}}catch(e){document.getElementById("kpis").innerHTML=`<div class="bx-state" style="grid-column:1/-1">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1A10 10 0 0 1 4.9 4.9m14.2 0a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        <p>${M(e?.message||"Could not load analytics.")}</p>
        <button class="bx-btn bx-btn--outline bx-btn--sm" onclick="location.reload()">Retry</button>
      </div>`,document.getElementById("chart").innerHTML="",document.getElementById("spark").innerHTML=""}})();
