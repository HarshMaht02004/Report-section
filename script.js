/* ============ DATA ============ */
const reportsData = [
  {id:1, title:"India EV Revolution Report 2026", industry:"Automotive", sector:"Auto", marketCap:"Large Cap", type:"Sector Outlook", year:"2026", pages:72, readTime:18, date:"Jul 2026", difficulty:"advanced", premium:true, rating:4.9, bookmarked:false},
  {id:2, title:"Renewable Energy: The Next Decade", industry:"Energy", sector:"Power", marketCap:"Large Cap", type:"Thematic", year:"2026", pages:58, readTime:14, date:"Jun 2026", difficulty:"intermediate", premium:true, rating:4.8, bookmarked:false},
  {id:3, title:"Prime Bazaar Retail: IPO Deep Dive", industry:"Retail", sector:"Consumer", marketCap:"Mid Cap", type:"IPO Note", year:"2025", pages:34, readTime:9, date:"Dec 2025", difficulty:"beginner", premium:false, rating:4.7, bookmarked:false},
  {id:4, title:"Small Caps to Watch: Q1 FY27", industry:"Diversified", sector:"Multi-sector", marketCap:"Small Cap", type:"Thematic", year:"2026", pages:46, readTime:11, date:"Jul 2026", difficulty:"advanced", premium:true, rating:4.6, bookmarked:false},
  {id:5, title:"Banking Sector Health Check", industry:"BFSI", sector:"Financials", marketCap:"Large Cap", type:"Sector Outlook", year:"2026", pages:64, readTime:16, date:"May 2026", difficulty:"intermediate", premium:true, rating:4.8, bookmarked:false},
  {id:6, title:"Vertex Circuits: Company Deep Dive", industry:"Electronics", sector:"Manufacturing", marketCap:"Small Cap", type:"Company Deep Dive", year:"2025", pages:40, readTime:10, date:"Nov 2025", difficulty:"intermediate", premium:false, rating:4.5, bookmarked:false},
  {id:7, title:"Textiles Under Pressure", industry:"Textiles", sector:"Consumer", marketCap:"Mid Cap", type:"Sector Outlook", year:"2025", pages:38, readTime:9, date:"Oct 2025", difficulty:"beginner", premium:false, rating:4.3, bookmarked:false},
  {id:8, title:"Metro Rail Services: Hidden Value Play", industry:"Travel & Tourism", sector:"Services", marketCap:"Mid Cap", type:"Company Deep Dive", year:"2026", pages:29, readTime:7, date:"Apr 2026", difficulty:"beginner", premium:false, rating:4.7, bookmarked:false},
  {id:9, title:"Q1 FY27 Earnings Preview", industry:"Diversified", sector:"Multi-sector", marketCap:"Large Cap", type:"Thematic", year:"2026", pages:52, readTime:13, date:"Jul 2026", difficulty:"advanced", premium:true, rating:4.6, bookmarked:false},
  {id:10, title:"Voltrex Power: Conviction Buy", industry:"Energy", sector:"Power", marketCap:"Large Cap", type:"Company Deep Dive", year:"2026", pages:36, readTime:9, date:"Jun 2026", difficulty:"intermediate", premium:true, rating:4.9, bookmarked:false},
  {id:11, title:"Bharat Minerals Corp: The Dividend Case", industry:"Mining", sector:"Materials", marketCap:"Large Cap", type:"Company Deep Dive", year:"2025", pages:31, readTime:8, date:"Sep 2025", difficulty:"beginner", premium:false, rating:4.4, bookmarked:false},
  {id:12, title:"Semiconductor Ambitions in India", industry:"Electronics", sector:"Manufacturing", marketCap:"Mid Cap", type:"Thematic", year:"2026", pages:66, readTime:17, date:"Mar 2026", difficulty:"advanced", premium:true, rating:4.8, bookmarked:false},
];

const coverGradients = {
  "Automotive":"linear-gradient(135deg,#0e2419,#1B4332)",
  "Energy":"linear-gradient(135deg,#1a2e0e,#3d6b1f)",
  "Retail":"linear-gradient(135deg,#2b1a0e,#8a4a1f)",
  "Diversified":"linear-gradient(135deg,#1a1a2e,#2f2f5c)",
  "BFSI":"linear-gradient(135deg,#0e1c2b,#1f4a6b)",
  "Electronics":"linear-gradient(135deg,#22102b,#5c2f7a)",
  "Textiles":"linear-gradient(135deg,#2b1010,#6b1f2f)",
  "Travel & Tourism":"linear-gradient(135deg,#0e2b26,#1f6b5a)",
  "Mining":"linear-gradient(135deg,#2b230e,#6b551f)",
};

function difficultyLabel(d){
  return {beginner:"Beginner", intermediate:"Intermediate", advanced:"Advanced"}[d];
}

/* ============ HERO SUBTITLE: LINE-BY-LINE ALTERNATING POP IN ============ */
function popInHeroSub(){
  const el = document.querySelector('.hero p.sub');
  if(!el || el.dataset.popped) return;
  el.dataset.popped = "1";

  // Manually defined line breaks (matches the intended 3-line hero layout)
  const lines = ["Understand the market", "before you invest your", "money."];

  el.innerHTML = lines.map((line,i)=>{
    const dir = i % 2 === 0 ? "hero-line-rtl" : "hero-line-ltr";
    const delay = (i * 0.32).toFixed(2);
    return `<span class="hero-line-mask"><span class="hero-line ${dir}" style="animation-delay:${delay}s">${line}</span></span>`;
  }).join('');
}
popInHeroSub();

/* ============ ANIMATED COUNTERS (hero stat row) ============ */
function animateCounters(){
  document.querySelectorAll('[data-target]').forEach(el=>{
    if(el.dataset.done) return;
    el.dataset.done = "1";
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";
    const dur = 1400;
    const start = performance.now();
    function tick(now){
      const p = Math.min(1, (now-start)/dur);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if(p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
  document.querySelectorAll('[data-static]').forEach(el=>{
    el.textContent = el.dataset.static;
  });
}
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) animateCounters(); });
},{threshold:0.3});
document.querySelectorAll('.stat-row').forEach(el=>io.observe(el));

/* ============ INDUSTRY UNIVERSE EXPLORER ============ */
const industryUniverse = [
  {name:"Technology",       key:"Electronics",        sentiment:"bullish", change:9.9,  x:150, y:120, companies:["Vertex Circuits","Chip Forge Semicon","NanoLogic Systems"]},
  {name:"Healthcare",       key:"Healthcare",          sentiment:"neutral", change:1.8,  x:350, y:80,  companies:["Cura Life Sciences","Wellness Pharma Co"]},
  {name:"Energy",           key:"Energy",              sentiment:"bullish", change:11.4, x:565, y:160, companies:["Voltrex Power","Solaris Renewables","Grid Nova Energy"]},
  {name:"Mining",           key:"Mining",              sentiment:"bearish", change:-3.8, x:685, y:100, companies:["Bharat Minerals Corp","Terra Ore Ltd"]},
  {name:"Banks",            key:"BFSI",                sentiment:"bullish", change:6.7,  x:230, y:290, companies:["Sundar Finance","Apex Bank Corp","Trust Capital"]},
  {name:"Travel & Tourism", key:"Travel & Tourism",    sentiment:"neutral", change:1.4,  x:410, y:220, companies:["Metro Rail Services","Wander Holidays"]},
  {name:"Retail",           key:"Retail",              sentiment:"neutral", change:2.1,  x:440, y:330, companies:["Prime Bazaar Retail","Urban Mart Group"]},
  {name:"Automotive",       key:"Automotive",          sentiment:"bullish", change:8.2,  x:635, y:310, companies:["Nova Motors","Apex Autoworks","Drive Electric Co"]},
  {name:"Textiles",         key:"Textiles",            sentiment:"bearish", change:-5.3, x:95,  y:340, companies:["Weave Textiles Ltd","Fabrique India"]},
];

/* ============ RESEARCH HEAT MAP ============ */
function renderHeatmap(){
  const sorted = [...industryUniverse].sort((a,b) => b.change - a.change);
  const maxAbs = Math.max(...sorted.map(i => Math.abs(i.change)));
  document.getElementById('heatmapList').innerHTML = sorted.map(ind => {
    const widthPct = Math.max(10, Math.round((Math.abs(ind.change) / maxAbs) * 100));
    return `
      <div class="heat-row" onclick="openPreview(reportsData.find(r=>r.industry==='${ind.key}') || reportsData[0])">
        <div class="heat-row-top">
          <div class="heat-name"><span class="sentiment-dot ${ind.sentiment}"></span>${ind.name}</div>
          <div class="heat-change ${ind.sentiment}">${ind.change > 0 ? '+' : ''}${ind.change}%</div>
        </div>
        <div class="heat-bar-track"><div class="heat-bar-fill ${ind.sentiment}" style="width:0%" data-width="${widthPct}"></div></div>
      </div>
    `;
  }).join('');
  requestAnimationFrame(()=>{
    document.querySelectorAll('.heat-bar-fill').forEach(el=>{ el.style.width = el.dataset.width + '%'; });
  });
}
renderHeatmap();

/* ============ PREVIEW MODAL LOGIC ============ */
const overlay = document.getElementById('modalOverlay');
const pageRail = document.getElementById('pageRail');
const pageStage = document.getElementById('pageStage');

function buildPages(r){
  return [
    {label:"Cover", locked:false, render:()=>`
      <div class="page-kicker">${r.sector} · ${r.date}</div>
      <h2>${r.title}</h2>
      <p style="opacity:.7;margin-top:10px;">${r.pages} pages · ${r.readTime} min read · ${difficultyLabel(r.difficulty)}</p>
      <div class="chart-page-area" style="background:${coverGradients[r.industry] || '#eee'};"></div>
    `},
    {label:"Contents", locked:false, render:()=>`
      <div class="page-kicker">Table of Contents</div>
      <h2>What's inside</h2>
      <ul class="toc-list">
        <li>Executive Summary <span class="pg mono">03</span></li>
        <li>Industry Landscape <span class="pg mono">08</span></li>
        <li>Competitive Positioning <span class="pg mono">17</span></li>
        <li>Financial Model & DCF Valuation <span class="pg mono">29</span></li>
        <li>Risk Analysis <span class="pg mono">44</span></li>
        <li>Investment Thesis & Rating <span class="pg mono">${r.pages - 6}</span></li>
      </ul>
    `},
    {label:"Exec Summary", locked:false, render:()=>`
      <div class="page-kicker">Executive Summary</div>
      <h2>The thesis, in brief</h2>
      <div class="exec-summary">
        <p>${r.title} covers the ${r.industry.toLowerCase()} landscape with a focus on ${r.sector.toLowerCase()} fundamentals, near-term catalysts and a fully-built valuation model.</p>
        <p>We size the opportunity, map the competitive set, and stress-test our numbers against three macro scenarios before arriving at a rating.</p>
      </div>
    `},
    {label:"Charts & Data", locked:true, render:()=>`
      <div class="page-kicker">Charts & Valuation</div>
      <h2>DCF sensitivity & peer comps</h2>
      <div class="chart-page-area"></div>
    `},
    {label:"Risk Analysis", locked:true, render:()=>`
      <div class="page-kicker">Risk Analysis</div>
      <h2>What could break the thesis</h2>
      <p>Regulatory shifts, input cost volatility and execution risk on capacity expansion are the three swing factors we track most closely for this call.</p>
    `},
    {label:"Full Model", locked:true, render:()=>`
      <div class="page-kicker">Investment Thesis</div>
      <h2>Rating & target</h2>
      <p>Our full model, rating rationale and 12-month target are unlocked with purchase.</p>
    `},
  ];
}

let currentPages = [];
let currentIndex = 0;

function openPreview(r){
  currentPages = buildPages(r);
  currentIndex = 0;
  document.getElementById('modalTitle').textContent = r.title;
  document.getElementById('modalReadTime').textContent = "~" + Math.min(4, r.readTime) + " min preview";
  renderRail();
  renderStage();
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closePreview(){
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}
overlay.addEventListener('click', (e)=>{ if(e.target === overlay) closePreview(); });
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closePreview(); });

function renderRail(){
  pageRail.innerHTML = currentPages.map((p,i)=>`
    <div class="page-thumb ${i===currentIndex ? 'active':''} ${p.locked ? 'locked':''}" onclick="goToPage(${i})">
      <span class="mono">${String(i+1).padStart(2,'0')}</span> ${p.label}
      ${p.locked ? '<span class="lock-ic">🔒</span>' : ''}
    </div>
  `).join('');
}
function goToPage(i){ currentIndex = i; renderRail(); renderStage(); }

function renderStage(){
  const p = currentPages[currentIndex];
  if(p.locked){
    pageStage.innerHTML = `
      <div class="locked-page">${p.render()}</div>
      <div class="unlock-overlay">
        <div class="lock-icon">🔒</div>
        <h3>Unlock the full report</h3>
        <p>Pages 4 onward — full data, models and the rating — unlock after purchase.</p>
        <button class="btn btn-primary" onclick="alert('Checkout flow goes here.')">Unlock full report</button>
      </div>
    `;
  } else {
    pageStage.innerHTML = p.render();
  }
}

/* ============ REPORTS TABLE (filterable list) ============ */
const listReports = [
  {id:101, title:"CDSL - Equity Research Report", category:"equity", tags:["Equity Research Report","Financial Services"], stockName:"CDSL", stockFull:"CDSL - Central Depositories Service Limited", date:"N/A", rating:"BUY", industry:"BFSI", sector:"Financials", pages:38, readTime:10, difficulty:"intermediate"},
  {id:102, title:"Pre Market Report - 27 October 2025", category:"pre-market", tags:["Pre-Market Research Report"], stockName:"N/A", stockFull:null, date:"N/A", rating:"HOLD", industry:"Diversified", sector:"Multi-sector", pages:12, readTime:4, difficulty:"beginner"},
  {id:103, title:"Pre Market Report - 28 October 2025", category:"pre-market", tags:["Pre-Market Research Report"], stockName:"N/A", stockFull:null, date:"Oct 28, 2025", rating:"BUY", industry:"Diversified", sector:"Multi-sector", pages:12, readTime:4, difficulty:"beginner"},
  {id:104, title:"Pharmaceutical Sector - Thematic Report", category:"thematic", tags:["Thematic Research Report","Pharmaceutical Industry"], stockName:"N/A", stockFull:null, date:"Sep 29, 2025", rating:"BUY", industry:"Healthcare", sector:"Pharma", pages:48, readTime:12, difficulty:"intermediate"},
  {id:105, title:"SRF Shri Ram Fibers - Equity Research Report", category:"equity", tags:["Equity Research Report"], stockName:"SRF", stockFull:"SRF - Shri Ram Fibers", date:"Jun 11, 2025", rating:"BUY", industry:"Textiles", sector:"Materials", pages:34, readTime:9, difficulty:"intermediate"},
  {id:106, title:"Pre Market Report 18 March 2025", category:"pre-market", tags:["Pre-Market Research Report"], stockName:"N/A", stockFull:null, date:"Mar 18, 2025", rating:"BUY", industry:"Diversified", sector:"Multi-sector", pages:12, readTime:4, difficulty:"beginner"},
];

const authorIcon = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="currentColor"/></svg>`;
const calendarIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>`;

function renderReportsTable(filter){
  const body = document.getElementById('reportsTableBody');
  if(!body) return;
  const filtered = filter === 'all' ? listReports : listReports.filter(r => r.category === filter);
  body.innerHTML = filtered.map(r => `
    <div class="reports-row">
      <div class="col-info">
        <div class="row-title">${r.title}</div>
        <div class="row-tags">${r.tags.map(t => `<span class="row-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="col-stock">
        <span class="stock-main">${r.stockName}</span>
        ${r.stockFull ? `<span class="stock-sub">${r.stockFull}</span>` : ''}
      </div>
      <div class="col-author">
        <span class="author-avatar">${authorIcon}</span>
        <div><div class="author-name">Fiscal Forum</div><div class="author-sub">Fiscal Forum</div></div>
      </div>
      <div class="col-date">${calendarIcon}${r.date}</div>
      <div class="col-rating"><span class="rating-pill ${r.rating.toLowerCase()}">${r.rating}</span></div>
      <div class="col-action"><button class="view-report-btn" onclick="openPreview(listReports.find(x=>x.id===${r.id}))">View Report</button></div>
    </div>
  `).join('');
}

document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderReportsTable(btn.dataset.filter);
  });
});
renderReportsTable('all');
