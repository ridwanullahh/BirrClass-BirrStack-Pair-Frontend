import{query as o,fmtDate as r}from"./lb.C88_FysY.js";import{s as c,e as t,c as d,a as l}from"./directory.BGz5Cmbj.js";(async()=>{const s=document.getElementById("posts");s.innerHTML=c(6);try{const i=(await o("cms_posts",{filter:{field:"status",op:"eq",value:"published"},sort:"_created_at:desc",limit:30})).data||[];s.innerHTML=i.length?i.map(e=>`
        <a class="bx-item" href="/blog/${t(e.slug)}">
          <div class="bx-item-cover">${d(e.title||"Post",e.coverUrl)}</div>
          <div class="bx-item-body">
            <span class="bx-sub">${r(e.publishedAt||e._created_at)}</span>
            <h3 class="bx-item-title">${t(e.title||"Untitled")}</h3>
            ${e.excerpt?`<p class="bx-item-blurb">${t(e.excerpt)}</p>`:""}
            <div class="bx-item-foot"><span class="bx-item-go">Read</span></div>
          </div>
        </a>`).join(""):l("No posts published yet.")}catch(a){s.innerHTML=l(a?.message)}})();
