import{n as e,t}from"./utm-links-config-CxPILKi9.js";var n=[],r=[],i=new Map,a=e=>document.getElementById(e);document.addEventListener(`DOMContentLoaded`,()=>{e.auth.onAuthStateChange((e,t)=>{t?.user?s(t.user):o()}),e.auth.getSession().then(({data:{session:e}})=>{e||o()}),a(`login-form`).addEventListener(`submit`,c),a(`modal-overlay`).addEventListener(`click`,e=>{e.target===a(`modal-overlay`)&&closeModal()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&closeModal()})});function o(){a(`login-screen`).style.display=`flex`,a(`dashboard`).style.display=`none`}function s(e){a(`login-screen`).style.display=`none`,a(`dashboard`).style.display=`flex`,a(`admin-username`).textContent=e.email,navigateTo(`contact-leads`)}async function c(t){t.preventDefault();let n=a(`login-btn`),r=a(`login-error`),i=a(`login-email`).value.trim(),o=a(`login-password`).value;n.disabled=!0,n.textContent=`Signing in…`,r.textContent=``;let{error:s}=await e.auth.signInWithPassword({email:i,password:o});if(s){r.textContent=`Invalid email or password.`,n.disabled=!1,n.textContent=`Sign In`;return}}window.adminLogout=async()=>{await e.auth.signOut()},window.navigateTo=async e=>{document.querySelectorAll(`.nav-item`).forEach(e=>e.classList.remove(`active`));let t=document.querySelector(`[data-section="${e}"]`);t&&t.classList.add(`active`),document.querySelectorAll(`.section`).forEach(e=>e.style.display=`none`);let n=a(`section-${e}`);switch(n&&(n.style.display=`block`),e){case`contact-leads`:await l();break;case`clinic-leads`:await f();break;case`utm`:await h();break}};async function l(){let t=a(`section-contact-leads`);t.innerHTML=`<div class="loading">Loading submissions…</div>`;let{data:r}=await e.from(`form_submissions`).select(`*`).eq(`source`,`contact_form`).order(`created_at`,{ascending:!1});n=r||[],n.forEach(e=>i.set(e.id,e)),u(n)}function u(e){let t=a(`section-contact-leads`);t.innerHTML=`
    <div class="section-header">
      <div class="section-title-row">
        <h2 class="section-title">Contact Leads</h2>
        <span class="badge">${n.length}</span>
      </div>
      <input class="search-input" placeholder="Search name, email, company…"
             oninput="filterContactLeads(this.value)" />
    </div>
    ${e.length===0?`<div class="empty-state">No contact form submissions yet.</div>`:`<div class="table-wrap">
          <table class="data-table">
            <thead><tr>
              <th>Date</th><th>Name</th><th>Company</th>
              <th>Email</th><th>Service</th><th>Budget</th><th></th>
            </tr></thead>
            <tbody id="contact-leads-tbody">
              ${e.map(d).join(``)}
            </tbody>
          </table>
        </div>`}
  `}function d(e){let t=e.data||{};return`
    <tr>
      <td class="td-muted">${x(e.created_at)}</td>
      <td class="td-bold">${b(t.first_name||``)} ${b(t.last_name||``)}</td>
      <td>${b(t.company_name||`—`)}</td>
      <td>${b(t.email||`—`)}</td>
      <td><span class="tag">${b(t.service||`—`)}</span></td>
      <td>${b(t.budget||`—`)}</td>
      <td><button class="btn-view" onclick="showLeadDetail('${e.id}')">View</button></td>
    </tr>`}window.filterContactLeads=e=>{e=e.toLowerCase();let t=n.filter(t=>{let n=t.data||{};return[n.first_name,n.last_name,n.email,n.company_name,n.service].some(t=>(t||``).toLowerCase().includes(e))}),r=a(`contact-leads-tbody`);r&&(r.innerHTML=t.map(d).join(``))};async function f(){let t=a(`section-clinic-leads`);t.innerHTML=`<div class="loading">Loading submissions…</div>`;let{data:n}=await e.from(`form_submissions`).select(`*`).eq(`source`,`clinic_fit_check`).order(`created_at`,{ascending:!1});r=n||[],r.forEach(e=>i.set(e.id,e)),p(r)}function p(e){let t=a(`section-clinic-leads`);t.innerHTML=`
    <div class="section-header">
      <div class="section-title-row">
        <h2 class="section-title">Clinic Leads</h2>
        <span class="badge">${r.length}</span>
      </div>
      <input class="search-input" placeholder="Search name, email, website…"
             oninput="filterClinicLeads(this.value)" />
    </div>
    ${e.length===0?`<div class="empty-state">No clinic form submissions yet.</div>`:`<div class="table-wrap">
          <table class="data-table">
            <thead><tr>
              <th>Date</th><th>Contact</th><th>Website</th>
              <th>Email</th><th>Target Service</th><th>Lead Volume</th><th></th>
            </tr></thead>
            <tbody id="clinic-leads-tbody">
              ${e.map(m).join(``)}
            </tbody>
          </table>
        </div>`}
  `}function m(e){let t=e.data||{};return`
    <tr>
      <td class="td-muted">${x(e.created_at)}</td>
      <td>
        <span class="td-bold">${b(t.contact_name||`—`)}</span>
        ${t.contact_role?`<br><small class="td-muted">${b(t.contact_role)}</small>`:``}
      </td>
      <td><a href="${b(t.website||`#`)}" target="_blank" class="table-link">${b(t.website||`—`)}</a></td>
      <td>${b(t.email||`—`)}</td>
      <td><span class="tag">${b(t.target_service||`—`)}</span></td>
      <td>${b(t.contact_volume||`—`)}</td>
      <td><button class="btn-view" onclick="showLeadDetail('${e.id}')">View</button></td>
    </tr>`}window.filterClinicLeads=e=>{e=e.toLowerCase();let t=r.filter(t=>{let n=t.data||{};return[n.contact_name,n.email,n.website,n.target_service].some(t=>(t||``).toLowerCase().includes(e))}),n=a(`clinic-leads-tbody`);n&&(n.innerHTML=t.map(m).join(``))},window.showLeadDetail=e=>{let t=i.get(e);if(!t)return;let n=t.data||{},r=t.source===`contact_form`,a=r?`${n.first_name||``} ${n.last_name||``}`.trim():n.contact_name||``,o=r?[[`First Name`,n.first_name],[`Last Name`,n.last_name],[`Email`,n.email],[`Phone`,n.phone],[`Company`,n.company_name],[`Website`,n.website],[`Company Size`,n.company_size],[`Revenue`,n.company_revenue],[`Title`,n.title],[`Service Interested`,n.service],[`Budget`,n.budget],[`Referral`,n.referral],[`Message`,n.message]]:[[`Contact Name`,n.contact_name],[`Role`,n.contact_role],[`Email`,n.email],[`Phone`,n.phone],[`Clinic Website`,n.website],[`Has Old Leads`,n.has_old_leads],[`Lead Volume`,n.contact_volume],[`Contact Storage`,n.contact_storage],[`Target Service`,n.target_service]];v(`
    <div class="modal-header">
      <div>
        <span class="modal-source-tag">${r?`Contact Lead`:`Clinic Lead`}</span>
        <h3 class="modal-name">${b(a||`—`)}</h3>
      </div>
      <span class="td-muted" style="font-size:0.78rem;white-space:nowrap">${new Date(t.created_at).toLocaleString(`en-IN`)}</span>
    </div>
    <div class="detail-grid">
      ${o.filter(([,e])=>e).map(([e,t])=>`
        <div class="detail-item ${e===`Message`?`detail-full`:``}">
          <div class="detail-label">${e}</div>
          <div class="detail-value">${b(String(t))}</div>
        </div>
      `).join(``)}
    </div>
  `)};async function h(){let t=a(`section-utm`);t.innerHTML=`<div class="loading">Loading UTM analytics…</div>`;let{data:n}=await e.from(`utm_clicks`).select(`slug`),r={};(n||[]).forEach(e=>{e.slug&&(r[e.slug]=(r[e.slug]||0)+1)}),g(r)}function g(e){let n=a(`section-utm`),r=Object.entries(t);n.innerHTML=`
    <div class="section-header">
      <div class="section-title-row">
        <h2 class="section-title">UTM Analytics</h2>
        <span class="badge">${r.length} links</span>
      </div>
    </div>

    <div class="utm-card">
      ${r.length===0?`<div class="empty-state">No links configured. Add entries to utm-links-config.js and redeploy.</div>`:`<div class="table-wrap">
            <table class="data-table">
              <thead><tr>
                <th>Label</th><th>Short URL</th><th>Destination</th>
                <th>Source</th><th>Medium</th><th>Campaign</th>
                <th>Clicks</th><th></th>
              </tr></thead>
              <tbody>${r.map(([t,n])=>_(t,n,e[t]||0)).join(``)}</tbody>
            </table>
          </div>`}
    </div>
  `}function _(e,t,n){let r=`https://a2baitech.com/a2b/${e}`,i=t.destination.length>38?t.destination.slice(0,38)+`…`:t.destination;return`
    <tr>
      <td class="td-bold">${b(t.label||e)}</td>
      <td>
        <div class="utm-short-row">
          <code class="utm-code">${b(r)}</code>
          <button class="btn-copy" onclick="copyUTM('${e}')" title="Copy URL">⎘</button>
        </div>
      </td>
      <td class="td-muted" title="${b(t.destination)}">${b(i)}</td>
      <td class="td-muted">${b(t.utm_source||`—`)}</td>
      <td class="td-muted">${b(t.utm_medium||`—`)}</td>
      <td class="td-muted">${b(t.utm_campaign||`—`)}</td>
      <td><strong>${n}</strong></td>
      <td>
        <div class="action-row">
          <button class="btn-view" onclick="showUTMAnalytics('${e}')">Analytics</button>
        </div>
      </td>
    </tr>`}window.copyUTM=async e=>{let t=`https://a2baitech.com/a2b/${e}`;try{await navigator.clipboard.writeText(t),y(`Copied to clipboard`)}catch{prompt(`Copy this URL:`,t)}},window.showUTMAnalytics=async n=>{v(`<div class="loading">Loading analytics…</div>`);let r=t[n],{data:i}=await e.from(`utm_clicks`).select(`*`).eq(`slug`,n).order(`created_at`,{ascending:!1}),a=i||[],o=`https://a2baitech.com/a2b/${n}`,s={};a.forEach(e=>{let t=e.created_at.slice(0,10);s[t]=(s[t]||0)+1}),v(`
    <div class="modal-header">
      <div>
        <span class="modal-source-tag">UTM Analytics</span>
        <h3 class="modal-name">${b(r?.label||n)}</h3>
        <code class="utm-code" style="margin-top:6px;display:inline-block">${b(o)}</code>
      </div>
    </div>

    <div class="analytics-stats">
      <div class="stat-box">
        <div class="stat-num">${a.length}</div>
        <div class="stat-lbl">Total Clicks</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${Object.keys(s).length}</div>
        <div class="stat-lbl">Active Days</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${b(r?.utm_source||`—`)}</div>
        <div class="stat-lbl">Source</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${b(r?.utm_medium||`—`)}</div>
        <div class="stat-lbl">Medium</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${b(r?.utm_campaign||`—`)}</div>
        <div class="stat-lbl">Campaign</div>
      </div>
    </div>

    <div class="analytics-dest">
      <span class="td-muted">Destination →</span>
      <a href="${b(r?.destination)}" target="_blank" class="table-link">${b(r?.destination)}</a>
    </div>

    ${a.length===0?`<div class="empty-state" style="margin-top:24px">No clicks recorded yet.</div>`:`
        <h4 class="analytics-sub-title">Clicks by Day</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Date</th><th>Clicks</th></tr></thead>
            <tbody>
              ${Object.entries(s).sort((e,t)=>t[0].localeCompare(e[0])).map(([e,t])=>`
                  <tr>
                    <td>${new Date(e).toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`})}</td>
                    <td><strong>${t}</strong></td>
                  </tr>`).join(``)}
            </tbody>
          </table>
        </div>

        <h4 class="analytics-sub-title" style="margin-top:20px">Recent Clicks (last 30)</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Time</th><th>Referrer</th></tr></thead>
            <tbody>
              ${a.slice(0,30).map(e=>`
                <tr>
                  <td class="td-muted">${new Date(e.created_at).toLocaleString(`en-IN`)}</td>
                  <td>${b(e.referrer||`Direct`)}</td>
                </tr>`).join(``)}
            </tbody>
          </table>
        </div>`}
  `)};function v(e){a(`modal-body`).innerHTML=e,a(`modal-overlay`).style.display=`flex`}window.closeModal=()=>{a(`modal-overlay`).style.display=`none`};function y(e){let t=document.createElement(`div`);t.className=`toast`,t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.classList.add(`toast-show`),10),setTimeout(()=>{t.classList.remove(`toast-show`),setTimeout(()=>t.remove(),300)},2200)}function b(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function x(e){return new Date(e).toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`})}