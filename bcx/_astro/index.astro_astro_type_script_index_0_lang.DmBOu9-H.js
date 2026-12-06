import{bootstrapSession as U,invokeFn as g,toast as n,fmtMoney as j,fmtDate as P}from"./lb.C88_FysY.js";import{e as s}from"./directory.BGz5Cmbj.js";const R=await U();R||location.replace("/login?next="+encodeURIComponent("/portal"));const A=document.getElementById("pt-root");let v=null,y="overview",o={overview:null,roster:null,members:null,finance:null,assignments:null,coupons:null,bundles:null,seats:null,scholarships:null,domains:null,sessions:null,progression:null};const T=["overview","classes","courses","learners","assignments","announcements","team","finance"],M=["coupons","bundles","seats","scholarships","domains","sessions"],z={coupons:"Coupons",bundles:"Bundles",seats:"Team seats",scholarships:"Scholarships",domains:"Domains",sessions:"Sessions"};let L=null;const C=(c,E="USD")=>"$"+(Number(c)||0).toLocaleString(void 0,{maximumFractionDigits:2}),N=c=>c?new Date(c).toLocaleDateString(void 0,{month:"short",day:"numeric"}):"";function I(c){return`<div class="pt-card"><div class="pt-empty"><strong>Could not load this section</strong><p style="margin:6px 0 12px">${s(c||"The data plane did not respond.")}</p><button class="pt-btn" onclick="location.reload()">Retry</button></div></div>`}async function F(){const c=new URLSearchParams(location.search).get("entity");try{const u=(await g("session-resolve",{},"user"))?.membership,t=u?.entities?u.entities.map(a=>a.entityId).filter(Boolean):u?.entityId?[u.entityId]:[];let e=null;if(c){const a=await g("entity-access",{slug:c},"user").catch(()=>null),r=a?.canManage!=null?a.canManage:["owner","admin","teacher","instructor","platform_admin"].includes(String(a?.role||""));a?.ok&&r&&(e={id:a.entityId,name:a.entity.name,slug:a.slug,kind:a.entity.kind,verified:a.entity.verified,status:a.entity.status,role:a.role})}if(!e)for(const a of t)try{const r=await g("entity-access",{entityId:a},"user"),f=r?.canManage!=null?r.canManage:["owner","admin","teacher","instructor","platform_admin"].includes(String(r?.role||""));if(r?.ok&&f){e={id:r.entityId,name:r.entity.name,slug:r.slug,kind:r.entity.kind,verified:r.entity.verified,status:r.entity.status,role:r.role};break}}catch{}return e}catch{return null}}async function w(c){y=c;try{if(c==="overview"&&!o.overview&&(o.overview=await g("entity-overview",{entityId:v.id},"user")),c==="learners"&&!o.roster&&(o.roster=await g("entity-roster",{entityId:v.id},"user")),c==="team"&&!o.members&&(o.members=await g("entity-members",{entityId:v.id},"user")),c==="finance"&&!o.finance&&(o.finance=await g("entity-finance",{entityId:v.id},"user")),c==="assignments"&&!o.assignments&&(o.assignments=await g("entity-assignments",{entityId:v.id},"user")),(c==="bundles"||c==="seats"||c==="scholarships"||c==="sessions")&&!o.overview)try{o.overview=await g("entity-overview",{entityId:v.id},"user")}catch{o.overview={__error:"request failed"}}c==="coupons"&&!o.coupons&&(o.coupons=await g("coupon-list",{entityId:v.id},"user")),c==="bundles"&&!o.bundles&&(o.bundles=await g("bundle-list",{entityId:v.id},"user")),c==="seats"&&!o.seats&&(o.seats=await g("seat-list",{entityId:v.id},"user")),c==="scholarships"&&!o.scholarships&&(o.scholarships=await g("entity-aid-list",{entityId:v.id},"user")),c==="domains"&&!o.domains&&(o.domains=await g("domain-request-mine",{entityId:v.id},"user")),c==="sessions"&&(o.sessions||(o.sessions=await g("academic-session-list",{entityId:v.id},"user")),o.progression||(o.progression=await g("school-progression",{entityId:v.id},"user")))}catch(E){o[c]={__error:E?.message||"request failed"}}q()}function B(c,E){return`<div class="pt-kpi"><b>${c}</b><span>${E}</span></div>`}function q(){const c=o.overview,E=`
      <div class="pt-shell">
        <div class="pt-head">
          <div class="pt-idcard">
            <div class="pt-ava">${s((v.name||"B").slice(0,1).toUpperCase())}</div>
            <div style="min-width:0">
              <div class="pt-name">${s(v.name||"Entity portal")}</div>
              <div class="pt-sub">${s(v.kind||"organization")} · /${s(v.slug)} ${v.verified?'· <span class="pt-badge">Verified</span>':v.status==="pending"?'· <span class="pt-badge pt-badge--warn">Verification pending</span>':""}</div>
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <a class="pt-btn" href="/${s(v.slug)}">View public portal</a>
            <a class="pt-btn" href="/app">Learner console</a>
          </div>
        </div>
        <nav class="pt-tabs" role="tablist" aria-label="Portal sections">
          ${(v.kind==="school"?[T[0],"sessions",...T.slice(1),...M.filter(t=>t!=="sessions")]:[...T,...M]).map(t=>`<button class="pt-tab ${y===t?"is-active":""}" data-tab="${t}" role="tab" aria-selected="${y===t}">${z[t]||t[0].toUpperCase()+t.slice(1)}</button>`).join("")}
        </nav>
        <div id="pt-body"></div>
      </div>`;let u="";if(y==="overview")if(!c)u='<div class="pt-card"><div class="pt-empty">Loading overview…</div></div>';else if(c.__error)u=I(c.__error);else{const t=c.kpis||{};u=`
          <div class="pt-grid" style="margin-bottom:14px">
            ${B(t.classes??0,"Classes")}
            ${B(t.courses??0,"Courses")}
            ${B(t.enrollments??0,"Enrollments")}
            ${B(t.learners??0,"Learners")}
            ${B(C(t.revenue||0),"Revenue")}
            ${B(t.members??0,"Team")}
          </div>
          <div class="pt-card">
            <h3>Classes</h3>
            ${(c.classes||[]).length?c.classes.map(e=>`
              <div class="pt-row">
                <div style="min-width:0">
                  <strong style="font-size:14px">${s(e.title||"")}</strong>
                  <span class="pt-mut" style="display:block">${e.modality||"online"} · ${e.enrolled??0} enrolled</span>
                </div>
                <div style="display:flex; gap:8px; align-items:center">
                  <span class="pt-badge ${e.status==="published"?"":"pt-badge--muted"}">${s(e.status||"draft")}</span>
                  <a class="pt-btn pt-btn--sm" href="/${s(v.slug)}/classes/${s(e.slug)}">Open</a>
                </div>
              </div>`).join(""):'<div class="pt-empty">No classes yet — create your first one below.</div>'}
            <div style="margin-top:14px"><button class="pt-btn pt-btn--primary" id="pt-new-class">New class</button></div>
          </div>
          <div class="pt-card">
            <h3>Courses</h3>
            ${(c.courses||[]).length?c.courses.map(e=>`
              <div class="pt-row">
                <div style="min-width:0">
                  <strong style="font-size:14px">${s(e.title||"")}</strong>
                  <span class="pt-mut" style="display:block">${e.enrolled??0} enrolled</span>
                </div>
                <div style="display:flex; gap:8px; align-items:center">
                  <span class="pt-badge ${e.status==="published"?"":"pt-badge--muted"}">${s(e.status||"draft")}</span>
                  <a class="pt-btn pt-btn--sm" href="/${s(v.slug)}/courses/${s(e.slug)}">Open</a>
                </div>
              </div>`).join(""):'<div class="pt-empty">No courses yet — create your first one below.</div>'}
            <div style="margin-top:14px"><button class="pt-btn pt-btn--primary" id="pt-new-course">New course</button></div>
          </div>
          ${(c.recentPayments||[]).length?`<div class="pt-card"><h3>Recent payments</h3>${c.recentPayments.map(e=>`<div class="pt-row"><span>${C(e.amount,e.currency)}</span><span class="pt-mut">${s(e.reference||"")}</span><span class="pt-badge ${["successful","settled","succeeded"].includes(e.status)?"":"pt-badge--muted"}">${s(e.status||"")}</span><span class="pt-mut">${N(e.createdAt)}</span></div>`).join("")}</div>`:""}`}else if(y==="learners"){const t=o.roster;t?t.__error?u=I(t.__error):u=`
          ${t.atRiskCount?`<div class="pt-note">${t.atRiskCount} learner${t.atRiskCount===1?" has":"s have"} been inactive for 7+ days — consider an announcement or a check-in message.</div>`:""}
          <div class="pt-card">
            <h3>Learner roster — ${(t.rows||[]).length}</h3>
            ${(t.rows||[]).length?t.rows.map(e=>`
              <div class="pt-row">
                <div style="min-width:0">
                  <strong style="font-size:14px">${s(e.learnerName)}</strong>
                  <span class="pt-mut" style="display:block">${s(e.learnerEmail)} · ${s(e.itemTitle||e.kind)} · joined ${N(e.enrolledAt)}</span>
                </div>
                <div style="display:flex; gap:10px; align-items:center">
                  <span class="pt-bar"><span style="width:${Math.min(100,Math.round(e.progressPct||0))}%"></span></span>
                  <span class="pt-mut">${Math.round(e.progressPct||0)}%</span>
                  ${e.atRisk?'<span class="pt-badge pt-badge--warn">At risk</span>':`<span class="pt-badge ${e.status==="completed"?"":"pt-badge--muted"}">${s(e.status||"")}</span>`}
                </div>
              </div>`).join(""):'<div class="pt-empty">No learners enrolled yet — publish a class and share its link.</div>'}
          </div>`:u='<div class="pt-card"><div class="pt-empty">Loading roster…</div></div>'}else if(y==="team"){const t=o.members;t?t.__error?u=I(t.__error):u=`
          <div class="pt-card">
            <h3>Invite a team member</h3>
            <form id="pt-invite-form">
              <div class="pt-formgrid">
                <div class="pt-field"><label for="iv-email">Email</label><input class="pt-input" id="iv-email" type="email" required placeholder="educator@example.com"></div>
                <div class="pt-field"><label for="iv-role">Role</label><select class="pt-select" id="iv-role"><option value="instructor">Instructor</option><option value="admin">Admin</option><option value="finance">Finance</option></select></div>
              </div>
              <button class="pt-btn pt-btn--primary" type="submit">Send invite</button>
            </form>
          </div>
          <div class="pt-card">
            <h3>Members — ${(t.members||[]).length}</h3>
            ${(t.members||[]).length?t.members.map(e=>`
              <div class="pt-row">
                <div style="min-width:0"><strong style="font-size:14px">${s(e.name||e.email||"Member")}</strong><span class="pt-mut" style="display:block">${s(e.email||"")}</span></div>
                <div style="display:flex; gap:8px; align-items:center">
                  <span class="pt-badge ${e.role==="owner"?"":"pt-badge--muted"}">${s(e.role||"member")}</span>
                  ${e.role!=="owner"?`<button class="pt-btn pt-btn--sm" data-rm="${s(e.id)}" title="Remove member">Remove</button>`:""}
                </div>
              </div>`).join(""):'<div class="pt-empty">No members yet.</div>'}
          </div>
          ${(t.invites||[]).length?`<div class="pt-card"><h3>Pending invitations</h3>${t.invites.map(e=>`<div class="pt-row"><span>${s(e.email)}</span><span class="pt-badge pt-badge--muted">${s(e.role||"")}</span><span class="pt-badge ${e.status==="pending"?"pt-badge--warn":""}">${s(e.status||"")}</span></div>`).join("")}</div>`:""}`:u='<div class="pt-card"><div class="pt-empty">Loading team…</div></div>'}else if(y==="finance"){const t=o.finance;if(!t)u='<div class="pt-card"><div class="pt-empty">Loading finance…</div></div>';else if(t.__error)u=I(t.__error);else{const e=t.summary||{};u=`
          <div class="pt-grid" style="margin-bottom:14px">
            ${B(C(e.gross||0),"Gross")}
            ${B(C(e.net||0),"Net (after "+(e.commissionPct||0)+"%)")}
            ${B(e.settledCount??0,"Settled")}
            ${B(e.pendingCount??0,"Pending")}
          </div>
          <div class="pt-card"><h3>Payments</h3>${(t.payments||[]).length?t.payments.map(a=>`<div class="pt-row"><span><strong>${C(a.amount,a.currency)}</strong></span><span class="pt-mut">${s(a.reference||"")} · ${s(a.kind||"")}</span><span class="pt-badge ${["successful","settled","succeeded"].includes(a.status)?"":a.status==="pending"?"pt-badge--warn":"pt-badge--muted"}">${s(a.status||"")}</span><span class="pt-mut">${N(a.createdAt)}</span></div>`).join(""):'<div class="pt-empty">No payments recorded yet.</div>'}</div>
          ${t.wallet?`<div class="pt-card"><h3>Wallet</h3><div class="pt-row"><span>Available</span><strong>${C(t.wallet.available,t.wallet.currency)}</strong></div><div class="pt-row"><span>Pending</span><strong>${C(t.wallet.pending,t.wallet.currency)}</strong></div></div>`:""}`}}else if(y==="assignments"){const t=o.assignments;t?t.__error?u=I(t.__error):u=`
          <div class="pt-card">
            <h3>Grading queue — ${(t.submissions||[]).length} submissions</h3>
            ${(t.submissions||[]).length?t.submissions.map(e=>`
              <div class="pt-row" style="align-items:flex-start">
                <div style="min-width:0; flex:1">
                  <strong style="font-size:14px">${s(e.assignmentTitle||"Assignment")}</strong>
                  <span class="pt-mut" style="display:block">${s(e.learnerName)} · attempt ${e.attempt??1} · ${N(e.submittedAt)}</span>
                  ${e.text?`<p class="pt-mut" style="margin:6px 0 0; white-space:pre-wrap">${s(String(e.text).slice(0,300))}</p>`:""}
                  ${e.linkUrl?`<a class="pt-btn pt-btn--sm" style="margin-top:6px" href="${s(e.linkUrl)}" target="_blank" rel="noopener">Open link</a>`:""}
                </div>
                <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap">
                  ${e.status==="graded"?`<span class="pt-badge">${e.scorePct}%</span>`:`<input class="pt-input" style="width:70px" type="number" min="0" max="100" placeholder="%" data-score="${s(e.id)}" aria-label="Score percent"><button class="pt-btn pt-btn--primary pt-btn--sm" data-grade="${s(e.id)}">Grade</button>`}
                </div>
              </div>`).join(""):'<div class="pt-empty">No submissions yet.</div>'}
          </div>
          <div class="pt-card"><h3>Assignments — ${(t.assignments||[]).length}</h3>${(t.assignments||[]).length?t.assignments.map(e=>`<div class="pt-row"><strong style="font-size:14px">${s(e.title||"")}</strong><span class="pt-mut">${e.submissions??0} submissions ${e.dueAt?"· due "+N(e.dueAt):""}</span></div>`).join(""):'<div class="pt-empty">No assignments created yet.</div>'}</div>`:u='<div class="pt-card"><div class="pt-empty">Loading assignments…</div></div>'}else if(y==="announcements")u=`
        <div class="pt-card">
          <h3>Post an announcement</h3>
          <form id="pt-ann-form">
            <div class="pt-field"><label for="an-class">Class</label><select class="pt-select" id="an-class">${(c?.classes||[]).map(t=>`<option value="${s(t.id)}">${s(t.title||"")}</option>`).join("")||'<option value="">No classes yet</option>'}</select></div>
            <div class="pt-field"><label for="an-title">Title</label><input class="pt-input" id="an-title" required maxlength="160" placeholder="Live session moved to Thursday"></div>
            <div class="pt-field"><label for="an-body">Message</label><textarea class="pt-textarea" id="an-body" required maxlength="4000" placeholder="Write the update for your enrolled learners…"></textarea></div>
            <button class="pt-btn pt-btn--primary" type="submit">Publish to enrolled learners</button>
          </form>
        </div>`;else if(y==="classes"||y==="courses"){const t=y==="classes"?c?.classes||[]:c?.courses||[],e=y==="classes"?"class":"course";u=`
        <div class="pt-card">
          <h3>Create a ${e}</h3>
          <form id="pt-create-form" data-kind="${e}">
            <div class="pt-formgrid">
              <div class="pt-field"><label for="cf-title">Title</label><input class="pt-input" id="cf-title" required placeholder="${e==="class"?"Quran Tajweed for beginners":"Arabic Reading Foundations"}"></div>
              <div class="pt-field"><label for="cf-level">Level</label><select class="pt-select" id="cf-level"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option><option value="all">All levels</option></select></div>
              <div class="pt-field"><label for="cf-price">Price (USD, 0 = free)</label><input class="pt-input" id="cf-price" type="number" min="0" step="1" value="0"></div>
              ${y==="classes"?'<div class="pt-field"><label for="cf-modality">Modality</label><select class="pt-select" id="cf-modality"><option value="online">Online</option><option value="hybrid">Hybrid</option><option value="in-person">In person</option></select></div>':'<div class="pt-field"><label for="cf-language">Language</label><input class="pt-input" id="cf-language" value="English"></div>'}
            </div>
            <div class="pt-field"><label for="cf-desc">Description</label><textarea class="pt-textarea" id="cf-desc" placeholder="What will learners get?"></textarea></div>
            <div style="display:flex; gap:8px">
              <button class="pt-btn pt-btn--primary" type="submit">Create draft</button>
              <button class="pt-btn" type="submit" data-publish="1">Create + publish</button>
            </div>
          </form>
        </div>
        <div class="pt-card">
          <h3>All ${e}s — ${t.length}</h3>
          ${t.length?t.map(a=>`
            <div class="pt-row">
              <div style="min-width:0"><strong style="font-size:14px">${s(a.title||"")}</strong><span class="pt-mut" style="display:block">${a.enrolled??0} enrolled · ${a.pricing&&a.pricing.kind==="paid"?C(a.pricing.amount):"Free"}</span></div>
              <div style="display:flex; gap:8px; align-items:center">
                <span class="pt-badge ${a.status==="published"?"":"pt-badge--muted"}">${s(a.status||"draft")}</span>
                ${a.status!=="published"?`<button class="pt-btn pt-btn--sm pt-btn--primary" data-pub="${s(a.id)}">Publish</button>`:""}
                <a class="pt-btn pt-btn--sm" href="/${s(v.slug)}/${e}s/${s(a.slug)}">Open</a>
              </div>
            </div>`).join(""):'<div class="pt-empty">None yet.</div>'}
        </div>`}else if(y==="coupons"){const t=o.coupons;if(!t)u='<div class="pt-card"><div class="pt-empty">Loading coupons…</div></div>';else if(t.__error)u=I(t.__error);else{const e=c?.classes||[],a=c?.courses||[];u=`
          <div class="pt-sec pt-card">
            <h3>Create a coupon</h3>
            <form id="pt-coupon-form">
              <div class="pt-formgrid">
                <div class="pt-field"><label for="cp-code">Code</label><input class="pt-input" id="cp-code" required maxlength="40" placeholder="EID20" aria-label="Coupon code"></div>
                <div class="pt-field"><label for="cp-kind">Kind</label><select class="pt-select" id="cp-kind" aria-label="Discount kind"><option value="percent">Percent off</option><option value="amount">Fixed amount off</option></select></div>
                <div class="pt-field"><label for="cp-value">Value</label><input class="pt-input" id="cp-value" type="number" min="1" required placeholder="20" aria-label="Discount value"></div>
                <div class="pt-field"><label for="cp-max">Max redemptions</label><input class="pt-input" id="cp-max" type="number" min="0" step="1" value="0" aria-label="Maximum redemptions, 0 means unlimited"></div>
                <div class="pt-field"><label for="cp-exp">Expires on</label><input class="pt-input" id="cp-exp" type="date" aria-label="Expiry date, optional"></div>
              </div>
              <div class="pt-formgrid">
                <div class="pt-field"><label for="cp-classes">Limit to class IDs (optional)</label><input class="pt-input" id="cp-classes" placeholder="${e.length?"e.g. "+s(e[0].id):"comma-separated, empty = all classes"}" aria-label="Class IDs, comma separated"></div>
                <div class="pt-field"><label for="cp-courses">Limit to course IDs (optional)</label><input class="pt-input" id="cp-courses" placeholder="${a.length?"e.g. "+s(a[0].id):"comma-separated, empty = all courses"}" aria-label="Course IDs, comma separated"></div>
              </div>
              <p class="pt-hint">Percent coupons take 1-100; amount coupons take a fixed USD value. 0 max redemptions means unlimited.</p>
              <div style="margin-top:10px"><button class="pt-btn pt-btn--primary" type="submit">Create coupon</button></div>
            </form>
          </div>
          <div class="pt-sec pt-card">
            <h3>Coupons — ${(t.rows||[]).length}</h3>
            ${(t.rows||[]).length?t.rows.map(r=>{const f=Array.isArray(r.classIds)?r.classIds:[],h=Array.isArray(r.courseIds)?r.courseIds:[],i=f.length||h.length?` · limited to ${[f.length?f.length+" class"+(f.length===1?"":"es"):"",h.length?h.length+" course"+(h.length===1?"":"s"):""].filter(Boolean).join(", ")}`:"";return`
              <div class="pt-row">
                <div style="min-width:0">
                  <strong style="font-size:14px; letter-spacing:.05em">${s(r.code||"")}</strong>
                  <span class="pt-mut" style="display:block">${r.kind==="amount"?C(r.value)+" off":r.value+"% off"} · ${Number(r.redemptions)||0} redeemed${Number(r.maxRedemptions)>0?" of "+s(r.maxRedemptions):" · no limit"}${r.expiresAt?" · expires "+N(r.expiresAt):""}${i}</span>
                </div>
                <span class="pt-badge ${r.status==="active"?"":"pt-badge--muted"}">${s(r.status||"active")}</span>
              </div>`}).join(""):'<div class="pt-empty">No coupons yet — create one and share the code with learners.</div>'}
          </div>`}}else if(y==="bundles"){const t=o.bundles;if(!t)u='<div class="pt-card"><div class="pt-empty">Loading bundles…</div></div>';else if(t.__error)u=I(t.__error);else{const e=c?.courses||[];u=`
          <div class="pt-sec pt-card">
            <h3>Create a bundle</h3>
            ${e.length>=2?`
            <form id="pt-bundle-form">
              <div class="pt-field"><label for="bd-title">Title</label><input class="pt-input" id="bd-title" required maxlength="140" placeholder="Foundations path — three courses" aria-label="Bundle title"></div>
              <div class="pt-field"><label for="bd-desc">Description</label><textarea class="pt-textarea" id="bd-desc" maxlength="1000" placeholder="What does this bundle include?" aria-label="Bundle description"></textarea></div>
              <div class="pt-field"><label id="bd-courses-label">Courses — pick at least two</label><div id="bd-courses" role="group" aria-labelledby="bd-courses-label">${e.map(a=>`<label class="pt-check"><input type="checkbox" value="${s(a.id)}"><span style="min-width:0"><strong style="font-size:13.5px">${s(a.title||"")}</strong> <span class="pt-mut">${a.pricing&&a.pricing.kind==="paid"?C(a.pricing.amount):"Free"}${a.status!=="published"?" · draft":""}</span></span></label>`).join("")}</div></div>
              <div class="pt-formgrid">
                <div class="pt-field"><label for="bd-price">Bundle price</label><input class="pt-input" id="bd-price" type="number" min="0" step="1" required placeholder="49" aria-label="Bundle price"></div>
                <div class="pt-field"><label for="bd-cur">Currency</label><select class="pt-select" id="bd-cur" aria-label="Bundle currency"><option value="USD">USD</option><option value="ETB">ETB</option><option value="EUR">EUR</option></select></div>
              </div>
              <button class="pt-btn pt-btn--primary" type="submit">Create bundle</button>
            </form>`:'<div class="pt-empty">A bundle packages two or more courses at one price — create more courses first.</div>'}
          </div>
          <div class="pt-sec pt-card">
            <h3>Bundles — ${(t.rows||[]).length}</h3>
            ${(t.rows||[]).length?t.rows.map(a=>`
              <div class="pt-row" style="align-items:flex-start">
                <div style="min-width:0; flex:1">
                  <strong style="font-size:14px">${s(a.title||"")}</strong>
                  ${a.description?`<p class="pt-mut" style="margin:4px 0 0">${s(a.description)}</p>`:""}
                  <div class="pt-chips" style="margin-top:8px">${(a.courses||[]).map(r=>`<span class="pt-badge pt-badge--muted">${s(r.title||"")}</span>`).join("")||'<span class="pt-mut">No courses</span>'}</div>
                </div>
                <div style="text-align:right">
                  <strong style="font-size:14px">${j(Number(a.price)||0,a.currency||"USD")}</strong>
                  <span class="pt-mut" style="display:block">list ${j(Number(a.listTotal)||0,a.currency||"USD")}${Number(a.listTotal)>Number(a.price)?" · save "+j(Number(a.listTotal)-Number(a.price),a.currency||"USD"):""}</span>
                </div>
              </div>`).join(""):'<div class="pt-empty">No bundles yet — package your courses into one discounted price.</div>'}
          </div>`}}else if(y==="seats"){const t=o.seats;if(!t)u='<div class="pt-card"><div class="pt-empty">Loading team seats…</div></div>';else if(t.__error)u=I(t.__error);else{const e=c?.courses||[],a=t.rows||[];u=`
          <div class="pt-sec pt-card">
            <h3>Create a seat license</h3>
            ${e.length?`
            <form id="pt-license-form">
              <div class="pt-formgrid">
                <div class="pt-field"><label for="lt-title">License title</label><input class="pt-input" id="lt-title" required maxlength="120" placeholder="Kalkidan Academy — Grade 4 cohort" aria-label="License title"></div>
                <div class="pt-field"><label for="lt-seats">Seats</label><input class="pt-input" id="lt-seats" type="number" min="1" max="500" value="5" required aria-label="Number of seats"></div>
              </div>
              <div class="pt-field"><label id="lt-courses-label">Courses included</label><div id="lt-courses" role="group" aria-labelledby="lt-courses-label">${e.map(r=>`<label class="pt-check"><input type="checkbox" value="${s(r.id)}"><span style="min-width:0"><strong style="font-size:13.5px">${s(r.title||"")}</strong>${r.status!=="published"?' <span class="pt-mut">· draft</span>':""}</span></label>`).join("")}</div></div>
              <p class="pt-hint">Every assigned seat grants the assignee access to all included courses; invites are emailed.</p>
              <div style="margin-top:10px"><button class="pt-btn pt-btn--primary" type="submit">Create license</button></div>
            </form>`:'<div class="pt-empty">Seat licenses hand a cohort of learners access to your courses — create a course first.</div>'}
          </div>
          <div class="pt-sec pt-card">
            <h3>Assign a seat</h3>
            ${a.length?`
            <form id="pt-assign-form">
              <div class="pt-formgrid">
                <div class="pt-field"><label for="as-license">License</label><select class="pt-select" id="as-license" aria-label="License to assign from">${a.map(r=>`<option value="${s(r.id)}">${s(r.title||"License")} — ${Number(r.seatsUsed)||0}/${Number(r.seatsTotal)||0} seats</option>`).join("")}</select></div>
                <div class="pt-field"><label for="as-email">Assignee email</label><input class="pt-input" id="as-email" type="email" required placeholder="learner@example.com" aria-label="Assignee email"></div>
              </div>
              <button class="pt-btn pt-btn--primary" type="submit">Assign seat</button>
            </form>`:'<div class="pt-empty">Create a license first, then assign its seats by email.</div>'}
          </div>
          <div class="pt-sec pt-card">
            <h3>Licenses — ${a.length}</h3>
            ${a.length?a.map(r=>{const f=Number(r.seatsUsed)||0,h=Number(r.seatsTotal)||0,i=r.assignments||[],k=(Array.isArray(r.courseIds)?r.courseIds:[]).length;return`
              <div class="pt-row" style="align-items:flex-start">
                <div style="min-width:0; flex:1">
                  <strong style="font-size:14px">${s(r.title||"License")}</strong>
                  <span class="pt-mut" style="display:block">${k} course${k===1?"":"s"} included</span>
                  ${i.length?`<div class="pt-chips" style="margin-top:8px">${i.map($=>`<span class="pt-badge ${$.status==="accepted"?"":$.status==="invited"?"pt-badge--warn":"pt-badge--muted"}">${s($.email||"")} · ${s($.status||"invited")}</span>`).join("")}</div>`:'<span class="pt-mut" style="display:block; margin-top:6px">No seats assigned yet.</span>'}
                </div>
                <div style="display:flex; gap:10px; align-items:center; min-width:150px" title="Seats used of total">
                  <span class="pt-bar"><span style="width:${h?Math.min(100,Math.round(f/h*100)):0}%"></span></span>
                  <span class="pt-mut">${f}/${h}</span>
                </div>
              </div>`}).join(""):'<div class="pt-empty">No licenses yet — onboard a whole cohort with one license.</div>'}
          </div>`}}else if(y==="scholarships"){const t=o.scholarships;if(!t)u='<div class="pt-card"><div class="pt-empty">Loading scholarships…</div></div>';else if(t.__error)u=I(t.__error);else{const e=c?.classes||[],a=c?.courses||[],r=t.scholarships||[],f=t.applications||[],h=i=>{const k=i.classId?e.find($=>String($.id)===String(i.classId)):i.courseId?a.find($=>String($.id)===String(i.courseId)):null;return k?String(k.title||"Item"):i.classId?"Class":i.courseId?"Course":"Any class or course"};u=`
          <div class="pt-sec pt-card">
            <h3>Create a scholarship</h3>
            ${e.length||a.length?`
            <form id="pt-sch-form">
              <div class="pt-formgrid">
                <div class="pt-field"><label for="sc-title">Title</label><input class="pt-input" id="sc-title" maxlength="120" placeholder="Financial aid seat" aria-label="Scholarship title"></div>
                <div class="pt-field"><label for="sc-target">Applies to</label><select class="pt-select" id="sc-target" aria-label="What the scholarship grants access to"><option value="">Any class or course</option>${a.length?`<optgroup label="Courses">${a.map(i=>`<option value="course:${s(i.id)}">${s(i.title||"")}</option>`).join("")}</optgroup>`:""}${e.length?`<optgroup label="Classes">${e.map(i=>`<option value="class:${s(i.id)}">${s(i.title||"")}</option>`).join("")}</optgroup>`:""}</select></div>
                <div class="pt-field"><label for="sc-seats">Seats</label><input class="pt-input" id="sc-seats" type="number" min="1" max="500" value="1" required aria-label="Number of scholarship seats"></div>
                <div class="pt-field"><label for="sc-deadline">Application deadline</label><input class="pt-input" id="sc-deadline" type="date" aria-label="Application deadline, optional"></div>
              </div>
              <div class="pt-field"><label for="sc-criteria">Criteria</label><textarea class="pt-textarea" id="sc-criteria" maxlength="1000" placeholder="Who qualifies? e.g. committed learners with financial need" aria-label="Scholarship criteria"></textarea></div>
              <button class="pt-btn pt-btn--primary" type="submit">Create scholarship</button>
            </form>`:'<div class="pt-empty">Scholarships grant free seats in a class or course — create one first.</div>'}
          </div>
          <div class="pt-sec pt-card">
            <h3>Scholarships — ${r.length}</h3>
            ${r.length?r.map(i=>{const k=Number(i.seatsGranted)||0,$=Number(i.seats)||0;return`
              <div class="pt-row">
                <div style="min-width:0; flex:1">
                  <strong style="font-size:14px">${s(i.title||"Financial aid seat")}</strong>
                  <span class="pt-mut" style="display:block">${s(h(i))}${i.criteria?" · "+s(String(i.criteria).slice(0,120)):""}${i.deadline?" · apply by "+N(i.deadline):""}</span>
                </div>
                <div style="display:flex; gap:10px; align-items:center; min-width:170px">
                  <span class="pt-bar"><span style="width:${$?Math.min(100,Math.round(k/$*100)):0}%"></span></span>
                  <span class="pt-mut">${k}/${$} granted</span>
                  <span class="pt-badge ${i.status==="active"?"":"pt-badge--muted"}">${s(i.status||"active")}</span>
                </div>
              </div>`}).join(""):'<div class="pt-empty">No scholarships yet — offer aid seats to widen access.</div>'}
          </div>
          <div class="pt-sec pt-card">
            <h3>Applications — ${f.filter(i=>i.status==="pending").length} pending</h3>
            ${f.length?f.map(i=>`
              <div class="pt-row" style="align-items:flex-start">
                <div style="min-width:0; flex:1">
                  <strong style="font-size:14px">${s(i.name||"Applicant")}</strong>
                  <span class="pt-mut" style="display:block">${s(i.email||"")} · for ${s(i.scholarshipTitle||"financial aid")} · ${N(i.createdAt)}</span>
                  ${i.statement?`<p class="pt-mut" style="margin:6px 0 0; white-space:pre-wrap">${s(String(i.statement).slice(0,240))}${String(i.statement).length>240?"…":""}</p>`:""}
                </div>
                <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap">
                  ${i.status==="pending"?`<button class="pt-btn pt-btn--primary" data-aid="${s(i.id)}" data-aid-decision="approve" aria-label="Approve application from ${s(i.name||"applicant")}">Approve</button>
                  <button class="pt-btn" data-aid="${s(i.id)}" data-aid-decision="reject" aria-label="Reject application from ${s(i.name||"applicant")}">Reject</button>`:`<span class="pt-badge ${i.status==="approved"?"":"pt-badge--muted"}">${s(i.status||"reviewed")}</span>`}
                </div>
              </div>`).join(""):'<div class="pt-empty">No applications yet — learners apply from your public portal.</div>'}
          </div>`}}else if(y==="domains"){const t=o.domains;t?t.__error?u=I(t.__error):u=`
          <div class="pt-sec pt-card">
            <h3>Request a custom domain</h3>
            <form id="pt-domain-form">
              <div class="pt-field"><label for="dm-domain">Domain</label><input class="pt-input" id="dm-domain" required maxlength="120" placeholder="academy.example.com" aria-label="Custom domain" autocomplete="url"></div>
              <p class="pt-hint">Use a domain you own, e.g. <strong>academy.example.com</strong> — no https:// and no path. We verify DNS and provision TLS once the request is approved.</p>
              <div style="margin-top:10px"><button class="pt-btn pt-btn--primary" type="submit">Request domain</button></div>
            </form>
          </div>
          <div class="pt-sec pt-card">
            <h3>Domain requests — ${(t.rows||[]).length}</h3>
            ${(t.rows||[]).length?t.rows.map(e=>`
              <div class="pt-row">
                <div style="min-width:0">
                  <strong style="font-size:14px">${s(e.domain||"")}</strong>
                  ${e.note?`<span class="pt-mut" style="display:block">${s(e.note)}</span>`:""}
                </div>
                <div style="display:flex; gap:8px; align-items:center">
                  <span class="pt-mut">${N(e.requestedAt)}</span>
                  <span class="pt-badge ${e.status==="approved"?"":e.status==="pending"?"pt-badge--warn":"pt-badge--muted"}">${s(e.status||"pending")}</span>
                </div>
              </div>`).join(""):'<div class="pt-empty">No domain requests yet — run your portal on a domain you own.</div>'}
          </div>`:u='<div class="pt-card"><div class="pt-empty">Loading domain requests…</div></div>'}else if(y==="sessions"){const t=o.sessions,e=o.progression;if(!t||!e)u='<div class="pt-card"><div class="pt-empty">Loading academic sessions…</div></div>';else if(t.__error)u=I(t.__error);else if(e.__error)u=I(e.__error);else{const a=t.rows||[],r=e.sessions||[],f=e.students||[],h=c?.classes||[];u=`
          ${v.kind==="school"?'<div class="pt-note">School mode — Sessions sits right after Overview in the tab bar so the school year and cohort progression stay one tap away.</div>':""}
          <div class="pt-sec pt-card">
            <h3>Create an academic session</h3>
            <form id="pt-session-form">
              <div class="pt-formgrid">
                <div class="pt-field"><label for="sn-name">Name</label><input class="pt-input" id="sn-name" required maxlength="60" placeholder="2026/2027" aria-label="Session name, for example 2026/2027"></div>
                <div class="pt-field"><label for="sn-start">Starts on</label><input class="pt-input" id="sn-start" type="date" required aria-label="Session start date"></div>
                <div class="pt-field"><label for="sn-end">Ends on (optional)</label><input class="pt-input" id="sn-end" type="date" aria-label="Session end date, optional"></div>
              </div>
              <label class="pt-check" style="max-width:340px"><input type="checkbox" id="sn-current" checked><span>Set as the current session</span></label>
              <div style="margin-top:10px"><button class="pt-btn pt-btn--primary" type="submit">Create session</button></div>
            </form>
          </div>
          <div class="pt-sec pt-card">
            <h3>Academic sessions — ${a.length}</h3>
            ${a.length?`<div class="pt-tablewrap"><table class="pt-table">
              <thead><tr><th scope="col">Session</th><th scope="col">Starts</th><th scope="col">Ends</th><th scope="col">State</th></tr></thead>
              <tbody>${a.map(i=>`<tr><td><strong>${s(i.name||"")}</strong></td><td>${P(i.startsOn)}</td><td>${i.endsOn?P(i.endsOn):"—"}</td><td>${i.isCurrent?'<span class="pt-badge">Current</span>':'<span class="pt-badge pt-badge--muted">Archived</span>'}</td></tr>`).join("")}</tbody>
            </table></div>`:'<div class="pt-empty">No academic sessions yet — create your first school year above.</div>'}
          </div>
          <div class="pt-sec pt-card">
            <h3>Progression board — per-session roll-up</h3>
            ${r.length?`<div class="pt-tablewrap"><table class="pt-table">
              <thead><tr><th scope="col">Session</th><th scope="col">Classes</th><th scope="col">Students</th></tr></thead>
              <tbody>${r.map(i=>`<tr><td><strong>${s(i.name||"")}</strong>${i.isCurrent?' <span class="pt-badge">Current</span>':""}</td><td>${Number(i.classes)||0}</td><td>${Number(i.students)||0}</td></tr>`).join("")}</tbody>
            </table></div><p class="pt-hint">Classes are matched to sessions by their session name — tag each class with the session it belongs to.</p>`:`<div class="pt-empty">${a.length?"No classes are tagged to sessions yet — set the session name on each class to see the roll-up.":"Create a session first, then tag classes to it to see the roll-up."}</div>`}
          </div>
          <div class="pt-sec pt-card">
            <h3>Per-student progression — ${f.length}</h3>
            ${f.length?`<div class="pt-tablewrap"><table class="pt-table">
              <thead><tr><th scope="col">Student</th><th scope="col">First session</th><th scope="col">Current session</th><th scope="col">Year</th></tr></thead>
              <tbody>${f.map(i=>`<tr><td><strong>${s(i.name||"Student")}</strong>${i.email?`<span class="pt-mut" style="display:block">${s(i.email)}</span>`:""}</td><td>${s(i.firstSession||"—")}</td><td>${s(i.currentSession||"—")}</td><td aria-label="From year ${Number(i.firstYear)||0} to year ${Number(i.currentYear)||0}">${Number(i.firstYear)>0?"Year "+s(i.firstYear):"—"} → ${Number(i.currentYear)>0?"Year "+s(i.currentYear):"—"}</td></tr>`).join("")}</tbody>
            </table></div>`:'<div class="pt-empty">No enrolled learners yet — progression appears once learners enroll in classes.</div>'}
          </div>
          <div class="pt-sec pt-card">
            <h3>Promote a cohort</h3>
            ${h.length>=2?`
            <form id="pt-promote-form">
              <div class="pt-formgrid">
                <div class="pt-field"><label for="pr-from">From class</label><select class="pt-select" id="pr-from" aria-label="Move learners from class">${h.map(i=>`<option value="${s(i.id)}">${s(i.title||"")}</option>`).join("")}</select></div>
                <div class="pt-field"><label for="pr-to">To class</label><select class="pt-select" id="pr-to" aria-label="Move learners to class">${h.map(i=>`<option value="${s(i.id)}">${s(i.title||"")}</option>`).join("")}</select></div>
              </div>
              <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap">
                <button class="pt-btn pt-btn--primary" type="submit">Promote cohort</button>
                <span id="pt-promote-result" role="status" aria-live="polite">${L?`<span class="pt-badge">${L.promoted} promoted</span> <span class="pt-badge pt-badge--muted">${L.skipped} skipped</span>`:""}</span>
              </div>
              <p class="pt-hint">Every active learner in the from-class is enrolled into the to-class; learners already there are skipped.</p>
            </form>`:'<div class="pt-empty">Promotion moves a whole cohort to the next class — create at least two classes first.</div>'}
          </div>`}}A.innerHTML=E+`<div style="padding:0 2px">${u}</div>`,O()}function O(){A.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>w(b.dataset.tab)));const c=document.getElementById("pt-new-class");c&&c.addEventListener("click",()=>{y="classes",q()});const E=document.getElementById("pt-new-course");E&&E.addEventListener("click",()=>{y="courses",q()});const u=document.getElementById("pt-create-form");u&&u.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=!!b.submitter?.getAttribute("data-publish"),m=u.dataset.kind,l=document.getElementById("cf-title").value.trim();if(!l)return;const d=Number(document.getElementById("cf-price").value||0),x={entityId:v.id,name:l,description:document.getElementById("cf-desc").value.trim(),level:document.getElementById("cf-level").value,status:p?"published":"draft",pricing:d>0?{kind:"paid",amount:d,currency:"USD"}:{kind:"free",amount:0,currency:"USD"}};m==="class"?x.modality=document.getElementById("cf-modality")?.value||"online":x.language=document.getElementById("cf-language")?.value||"English";const _=u.querySelectorAll("button");_.forEach(S=>S.disabled=!0);try{const S=await g(m==="class"?"entity-manage-class":"entity-manage-course",x,"user");if(S?.ok){n((m==="class"?"Class":"Course")+(p?" published":" created as draft"),"ok"),o.overview=null,w("overview");return}n(String(S?.error||"Could not create"),"err")}catch(S){n(S?.message||"Could not create","err")}_.forEach(S=>S.disabled=!1)})()),A.querySelectorAll("[data-pub]").forEach(b=>b.addEventListener("click",()=>void(async()=>{const p=b.dataset.pub;try{const l=await g(y==="classes"?"entity-manage-class":"entity-manage-course",{entityId:v.id,id:p,status:"published"},"user");l?.ok?(n("Published — learners can now enroll","ok"),o.overview=null,w(y)):n(String(l?.error||"Could not publish"),"err")}catch(m){n(m?.message||"Could not publish","err")}})()));const t=document.getElementById("pt-invite-form");t&&t.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("iv-email").value.trim(),m=document.getElementById("iv-role").value;try{const l=await g("entity-invite-member",{entityId:v.id,email:p,role:m},"user");l?.ok?(n(l.already?"Already a member or invited":"Invitation sent","ok"),o.members=null,w("team")):n(String(l?.error||"Could not invite"),"err")}catch(l){n(l?.message||"Could not invite","err")}})()),A.querySelectorAll("[data-rm]").forEach(b=>b.addEventListener("click",()=>void(async()=>{try{const p=await g("entity-member-remove",{entityId:v.id,membershipId:b.dataset.rm},"user");p?.ok?(n("Member removed","ok"),o.members=null,w("team")):n(String(p?.error||"Could not remove"),"err")}catch(p){n(p?.message||"Could not remove","err")}})()));const e=document.getElementById("pt-ann-form");e&&e.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("an-class").value,m=document.getElementById("an-title").value.trim(),l=document.getElementById("an-body").value.trim();if(!p){n("Create a class first","err");return}try{const d=await g("entity-post-announcement",{entityId:v.id,classId:p,title:m,body:l},"user");d?.ok?(n("Announcement published to "+(d.notified??0)+" learners","ok"),e.reset()):n(String(d?.error||"Could not publish"),"err")}catch(d){n(d?.message||"Could not publish","err")}})()),A.querySelectorAll("[data-grade]").forEach(b=>b.addEventListener("click",()=>void(async()=>{const p=b.dataset.grade,m=A.querySelector(`[data-score="${p}"]`),l=Number(m?.value);if(!(l>=0&&l<=100)){n("Enter a score 0-100","err");return}try{const d=await g("assignment-grade",{submissionId:p,scorePct:l},"user");d?.ok?(n("Graded — the learner was notified","ok"),o.assignments=null,w("assignments")):n(String(d?.error||"Could not grade"),"err")}catch(d){n(d?.message||"Could not grade","err")}})()));const a=document.getElementById("pt-coupon-form");a&&a.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("cp-code").value.trim().toUpperCase(),m=document.getElementById("cp-kind").value==="amount"?"amount":"percent",l=Number(document.getElementById("cp-value").value||0);if(!p){n("Enter a coupon code","err");return}if(!(l>0)||m==="percent"&&l>100){n(m==="percent"?"Percent must be between 1 and 100":"Enter a discount amount","err");return}const d=_=>_.split(",").map(S=>S.trim()).filter(Boolean),x=a.querySelector('button[type="submit"]');x&&(x.disabled=!0);try{const _=await g("coupon-create",{entityId:v.id,code:p,kind:m,value:l,maxRedemptions:Math.max(0,Math.round(Number(document.getElementById("cp-max").value||0))),expiresAt:document.getElementById("cp-exp").value||"",classIds:d(document.getElementById("cp-classes").value),courseIds:d(document.getElementById("cp-courses").value)},"user");if(_?.ok){n("Coupon "+p+" is live","ok"),o.coupons=null,w("coupons");return}n(String(_?.error||"Could not create the coupon"),"err")}catch(_){n(_?.message||"Could not create the coupon","err")}x&&(x.disabled=!1)})());const r=document.getElementById("pt-bundle-form");r&&r.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("bd-title").value.trim(),m=Array.from(A.querySelectorAll('#bd-courses input[type="checkbox"]:checked')).map(d=>d.value);if(!p){n("Enter a bundle title","err");return}if(m.length<2){n("Pick at least two courses","err");return}const l=r.querySelector('button[type="submit"]');l&&(l.disabled=!0);try{const d=await g("bundle-create",{entityId:v.id,title:p,description:document.getElementById("bd-desc").value.trim(),courseIds:m,price:Number(document.getElementById("bd-price").value||0),currency:document.getElementById("bd-cur").value||"USD"},"user");if(d?.ok){n("Bundle created — it is live on your portal","ok"),o.bundles=null,w("bundles");return}n(String(d?.error||"Could not create the bundle"),"err")}catch(d){n(d?.message||"Could not create the bundle","err")}l&&(l.disabled=!1)})());const f=document.getElementById("pt-license-form");f&&f.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("lt-title").value.trim(),m=Math.max(1,Math.min(500,Math.round(Number(document.getElementById("lt-seats").value||5)))),l=Array.from(A.querySelectorAll('#lt-courses input[type="checkbox"]:checked')).map(x=>x.value);if(!p){n("Enter a license title","err");return}if(!l.length){n("Pick at least one course","err");return}const d=f.querySelector('button[type="submit"]');d&&(d.disabled=!0);try{const x=await g("seat-license-create",{entityId:v.id,title:p,seats:m,courseIds:l},"user");if(x?.ok){n("License created — assign its seats below","ok"),o.seats=null,w("seats");return}n(String(x?.error||"Could not create the license"),"err")}catch(x){n(x?.message||"Could not create the license","err")}d&&(d.disabled=!1)})());const h=document.getElementById("pt-assign-form");h&&h.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("as-license").value,m=document.getElementById("as-email").value.trim();if(!p){n("Create a license first","err");return}if(!m){n("Enter the assignee email","err");return}const l=h.querySelector('button[type="submit"]');l&&(l.disabled=!0);try{const d=await g("seat-assign",{licenseId:p,email:m},"user");if(d?.ok){n("Seat assigned — an invite email is on its way","ok"),o.seats=null,w("seats");return}n(String(d?.error||"Could not assign the seat"),"err")}catch(d){n(d?.message||"Could not assign the seat","err")}l&&(l.disabled=!1)})());const i=document.getElementById("pt-sch-form");i&&i.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("sc-target").value||"",m={entityId:v.id,title:document.getElementById("sc-title").value.trim(),seats:Math.max(1,Math.min(500,Math.round(Number(document.getElementById("sc-seats").value||1)))),criteria:document.getElementById("sc-criteria").value.trim(),deadline:document.getElementById("sc-deadline").value||""};p.startsWith("course:")?m.courseId=p.slice(7):p.startsWith("class:")&&(m.classId=p.slice(6));const l=i.querySelector('button[type="submit"]');l&&(l.disabled=!0);try{const d=await g("scholarship-create",m,"user");if(d?.ok){n("Scholarship created — applications open on your portal","ok"),o.scholarships=null,w("scholarships");return}n(String(d?.error||"Could not create the scholarship"),"err")}catch(d){n(d?.message||"Could not create the scholarship","err")}l&&(l.disabled=!1)})()),A.querySelectorAll("[data-aid]").forEach(b=>b.addEventListener("click",()=>void(async()=>{const p=b,m=p.dataset.aid,l=p.dataset.aidDecision==="reject"?"reject":"approve";p.disabled=!0;try{const d=await g("entity-aid-review",{applicationId:m,decision:l},"user");if(d?.ok){n(l==="approve"?"Approved — aid seat granted and the learner enrolled":"Application rejected","ok"),o.scholarships=null,w("scholarships");return}n(String(d?.error||"Could not record the decision"),"err")}catch(d){n(d?.message||"Could not record the decision","err")}p.disabled=!1})()));const k=document.getElementById("pt-domain-form");k&&k.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("dm-domain").value.trim().toLowerCase().replace(/^https?:\/\//,"").replace(/\/.*$/,"");if(!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(p)){n("Enter a valid domain like academy.example.com","err");return}const m=k.querySelector('button[type="submit"]');m&&(m.disabled=!0);try{const l=await g("domain-request-create",{entityId:v.id,domain:p},"user");if(l?.ok&&l.already)n("That domain is already requested and under review","info");else if(l?.ok){n("Domain request submitted — we will review it shortly","ok"),o.domains=null,w("domains");return}else n(String(l?.error||"Could not submit the request"),"err")}catch(l){n(l?.message||"Could not submit the request","err")}m&&(m.disabled=!1)})());const $=document.getElementById("pt-session-form");$&&$.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("sn-name").value.trim(),m=document.getElementById("sn-start").value;if(!p||!m){n("Session name and start date are required","err");return}const l=$.querySelector('button[type="submit"]');l&&(l.disabled=!0);try{const d=await g("academic-session-create",{entityId:v.id,name:p,startsOn:m,endsOn:document.getElementById("sn-end").value||"",isCurrent:document.getElementById("sn-current").checked},"user");if(d?.ok){n("Session "+p+" created","ok"),o.sessions=null,o.progression=null,w("sessions");return}n(String(d?.error||"Could not create the session"),"err")}catch(d){n(d?.message||"Could not create the session","err")}l&&(l.disabled=!1)})());const D=document.getElementById("pt-promote-form");D&&D.addEventListener("submit",b=>void(async()=>{b.preventDefault();const p=document.getElementById("pr-from").value,m=document.getElementById("pr-to").value;if(!p||!m){n("Pick both classes","err");return}if(p===m){n("Pick two different classes","err");return}const l=D.querySelector('button[type="submit"]');l&&(l.disabled=!0);try{const d=await g("promote-cohort",{fromClassId:p,toClassId:m},"user");if(d?.ok){L={promoted:Number(d.promoted)||0,skipped:Number(d.skipped)||0},n("Cohort promoted — "+L.promoted+" moved, "+L.skipped+" skipped","ok"),o.progression=null,o.overview=null,w("sessions");return}n(String(d?.error||"Could not promote the cohort"),"err")}catch(d){n(d?.message||"Could not promote the cohort","err")}l&&(l.disabled=!1)})())}(async()=>{if(R){if(v=await F(),!v){A.innerHTML=`<div class="pt-shell"><div class="pt-card"><div class="pt-empty">
        <strong>No entity portal yet</strong>
        <p style="margin:6px 0 14px">Create your teaching portal — a public page under your own slug with classes, courses, wallet and team.</p>
        <a class="pt-btn pt-btn--primary" href="/onboarding/entity">Create your portal</a>
      </div></div></div>`;return}q(),w("overview")}})();
