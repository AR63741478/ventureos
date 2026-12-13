/* VentureOS expansion layer — interactive product preview, sample data only. */
(() => {
  const modules = [
    ['crm','Growth','VentureCRM','Leads, accounts, contacts and deal stages.'],
    ['capital','Finance','CapitalDesk','Investor pipeline, fundraising rounds and valuation scenarios.'],
    ['contracts','Governance','ContractOS','Contract register, obligations, renewals and clause review.'],
    ['people','Operations','PeopleDesk','Team directory, hiring pipeline, roles and capacity.'],
    ['supply','Operations','SupplyChain','Vendor register, procurement and inventory visibility.'],
    ['market','Intelligence','MarketLens','Competitor profiles, market research and positioning.'],
    ['growth','Growth','GrowthEngine','Campaigns, acquisition channels and marketing returns.'],
    ['risk','Governance','RiskRadar','Risk register, severity, ownership and mitigation.'],
    ['board','Governance','Boardroom','Board packs, executive summaries and meeting preparation.'],
    ['okr','Operations','ObjectiveOS','Company objectives, key results and quarterly progress.'],
    ['meetings','Operations','Meeting Intelligence','Notes, decisions and follow-up actions.'],
    ['customers','Growth','Customer Intelligence','Retention, churn, cohorts and customer feedback.'],
    ['product','Growth','Product Studio','Roadmaps, feature priorities and release tracking.'],
    ['workflow','Operations','Workflow Engine','Rule-based automations and approval flows.'],
    ['integrations','Command','Integration Hub','Connected services, data imports and sync status.'],
    ['audit','Governance','Audit Trail','A timeline of workspace changes and approvals.'],
    ['reports','Command','Report Studio','Build and export executive and operating reports.'],
    ['benchmark','Intelligence','VentureOS Benchmarking','Compare selected metrics with sourced industry benchmarks.'],
    ['twin','Intelligence','Business Digital Twin','Explore a connected model of company assumptions.'],
    ['strategy','Intelligence','Strategic Planning','Turn company objectives into quarterly plans.'],
    ['copilot','Intelligence','Founder Copilot','A company-aware assistant grounded in approved workspace records.'],
    ['researchdesk','Intelligence','Autonomous Research Desk','Commission structured research with source links and confidence notes.'],
    ['healthscore','Intelligence','Business Health Score','Review financial, customer, operational, growth and risk indicators.']
  ];
  const agents = [
    ['financeAgent','Financial Agent','Reviews cash, burn, runway, unit economics and financial scenarios.','Your sample workspace shows $480,000 in cash and approximately $30,000 monthly net burn: a 16-month baseline runway. Validate the latest inputs before making a hiring or funding decision.'],
    ['growthAgent','Growth Agent','Examines acquisition, conversion, retention and growth experiments.','The sample workspace has acquisition and customer metrics available for review. A useful next analysis is to compare channel-level CAC with customer value and retention before increasing spend.'],
    ['legalAgent','Contract Agent','Finds contract terms, renewal dates and obligations in indexed records.','The indexed Atlas Hosting excerpt states that non-renewal notice is due 30 calendar days before the June 30, 2027 renewal. The listed notice date is May 31, 2027. Verify against the complete signed agreement.'],
    ['opsAgent','Operations Agent','Checks projects, task ownership, deadlines and delivery blockers.','The sample operating calendar includes a vendor renewal, investor update and cash forecast review. Confirm owners and dates, then update task status in Execution Center.'],
    ['researchAgent','Research Agent','Structures market, competitor and industry research.','No live market sources are connected in this field edition. Add sourced competitor and market records to MarketLens before treating any market conclusion as current.'],
    ['strategyAgent','Strategy Agent','Combines business objectives, constraints and scenario assumptions.','A strategic review should compare the desired outcome, available runway, team capacity and downside case. The current sample data supports a preliminary discussion, not an investment recommendation.'],
    ['customerAgent','Customer Agent','Looks for churn, retention, feedback and cohort patterns.','Customer-level cohort records are not populated in this preview. Connect or import verified customer data before calculating retention or churn drivers.'],
    ['riskAgent','Risk Agent','Surfaces operational, financial, vendor and compliance risks.','Potential review areas include cash runway, contract renewal timing, and concentration in critical vendors. Assign an owner, impact, likelihood and mitigation before marking a risk as managed.']
  ];
  const byId = Object.fromEntries(modules.map(m=>[m[0],m]));
  const agentById = Object.fromEntries(agents.map(a=>[a[0],a]));
  const escV = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paneV = (t,b) => `<section class="pane"><h4>${t}</h4>${b}</section>`;
  const tableV = (heads,rows) => `<div class="scrolltable"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const tileV = (n,v,s) => `<div class="tile"><small>${n}</small><strong>${v}</strong><span>${s}</span></div>`;
  const sampleRows = {
    crm:[['Northstar Labs','A. Chen','Qualified','$42,000'],['Juniper Works','M. Patel','Proposal','$18,500'],['Fieldnote Co.','R. James','Discovery','$9,000']],
    capital:[['North Ridge Ventures','Seed fund','Intro requested','Not committed'],['Foundry Capital','Early stage','Deck shared','Not committed'],['Angel network','Individual','Research','Not committed']],
    contracts:[['Atlas Hosting','Vendor','May 31, 2027','Review notice'],['Studio Services','Professional services','Aug 15, 2027','Review terms'],['Workspace lease','Facilities','Dec 01, 2027','Upcoming']],
    people:[['Maya','Operations','Full-time','Active'],['Leo','Finance','Full-time','Active'],['Open role','Customer success','Hiring','Planning']],
    supply:[['Atlas Hosting','Cloud services','Active','Medium'],['Paper & Pine','Packaging','Review','Low'],['Northstar Logistics','Shipping','Active','Medium']],
    market:[['Competitor A','Workflow software','Mid-market','Research needed'],['Competitor B','Business analytics','SMB','Research needed'],['Competitor C','Founder tools','Early-stage','Research needed']],
    growth:[['Launch campaign','Content',' $2,400','Planning'],['Founder newsletter','Email','$650','Active'],['Partner referral','Partnerships','$1,100','Testing']],
    risk:[['Cash runway','Financial','High','Review monthly'],['Vendor dependency','Operational','Medium','Identify backup'],['Contract renewal','Commercial','Medium','Confirm notice']],
    board:[['Monthly performance','Finance','Draft'],['Hiring decision','Strategy','Pending'],['Vendor renewal','Operations','Open']],
    okr:[['Extend runway','Financial','16 / 18 months','On track'],['Improve retention','Customer','Baseline needed','Not started'],['Ship onboarding','Product','2 / 5 milestones','In progress']],
    meetings:[['Weekly operating review','Dec 08, 2026','Maya','Agenda ready'],['Investor update prep','Dec 10, 2026','Leo','In progress'],['Product planning','Dec 12, 2026','Team','Scheduled']],
    customers:[['Retention rate','Not populated','Import cohort data'],['Monthly churn','2.5% sample input','Verify source'],['Customer feedback','No records','Connect feedback']],
    product:[['Onboarding refresh','In progress','High'],['Reporting workspace','Planned','Medium'],['Mobile companion','Backlog','Low']],
    workflow:[['Contract renewal reminder','30 days before renewal','Approval required'],['New lead follow-up','When lead is created','Draft only'],['Weekly KPI brief','Every Monday','Draft only']],
    integrations:[['Banking data','Not connected','Manual sample data'],['Accounting','Not connected','No sync'],['CRM','Preview only','No external sync']],
    audit:[['Workspace opened','System','Today'],['Sample financial inputs loaded','Finance','Preview data'],['Atlas agreement indexed','Knowledge','Sample record']],
    reports:[['Monthly operating brief','Executive','Preview'],['Cash runway report','Finance','Preview'],['Risk register','Governance','Preview']],
    benchmark:[['CAC','Not benchmarked','Industry + stage required'],['LTV:CAC','Not benchmarked','Verified cohort data required'],['Gross margin','Not benchmarked','Comparable accounting basis required']],
    twin:[['Cash balance','$480,000','Sample assumption'],['Monthly net burn','$30,000','Sample assumption'],['Revenue decline','20%','Scenario control']],
    strategy:[['Protect runway','Q1 objective','Finance + hiring'],['Improve customer insight','Q1 objective','Customer data'],['Expand distribution','Q2 objective','Market research']],
    copilot:[['Company context','Workspace records','Preview only'],['Decision history','Indexed decisions','Available'],['Action permissions','Founder approval','Required']],
    researchdesk:[['Market sizing','Market opportunity','Needs sourced inputs'],['Competitor scan','Positioning','Needs current sources'],['Industry brief','Trends and risks','Needs source review']],
    healthscore:[['Financial health','Runway and burn','Sample inputs'],['Customer health','Retention and churn','Data needed'],['Operational health','Delivery and ownership','Sample tasks']] 
  };
  function moduleBody(id){
    const m=byId[id]; if(!m)return '';
    const rows=sampleRows[id]||[];
    let actions = '';
    if(id==='crm') actions='<form class="gridform" id="ventureAddForm">'+`<label>Company<input name="company" required maxlength="80" placeholder="New prospect"></label><label>Contact<input name="contact" required maxlength="80" placeholder="Contact name"></label><label>Stage<select name="stage"><option>Discovery</option><option>Qualified</option><option>Proposal</option><option>Negotiation</option></select></label><label>Deal value ($)<input name="value" type="number" min="0" value="5000"></label><button class="dbtn">Add sample lead</button></form>`;
    else if(id==='risk') actions='<form class="gridform" id="ventureAddForm"><label>Risk<input name="company" required placeholder="Describe a risk"></label><label>Owner<input name="contact" required placeholder="Responsible person"></label><label>Severity<select name="stage"><option>Low</option><option>Medium</option><option>High</option></select></label><label>Mitigation<input name="value" required placeholder="Next step"></label><button class="dbtn">Add risk to preview</button></form>';
    else if(id==='okr') actions='<form class="gridform" id="ventureAddForm"><label>Objective<input name="company" required placeholder="Objective"></label><label>Owner<input name="contact" required placeholder="Owner"></label><label>Status<select name="stage"><option>Not started</option><option>In progress</option><option>On track</option><option>At risk</option></select></label><label>Key result<input name="value" required placeholder="Measurable result"></label><button class="dbtn">Add objective</button></form>';
    else if(id==='meetings') actions='<form class="gridform" id="ventureAddForm"><label>Meeting<input name="company" required placeholder="Meeting title"></label><label>Owner<input name="contact" required placeholder="Meeting owner"></label><label>Status<select name="stage"><option>Scheduled</option><option>Agenda ready</option><option>Completed</option></select></label><label>Date<input name="value" type="date" required></label><button class="dbtn">Add meeting</button></form>';
    else if(id==='workflow') actions='<form class="gridform" id="ventureAddForm"><label>Workflow name<input name="company" required placeholder="e.g. Renewal reminder"></label><label>Trigger<input name="contact" required placeholder="When does it start?"></label><label>Approval<select name="stage"><option>Required</option><option>Not required</option></select></label><label>Action<input name="value" required placeholder="What should happen?"></label><button class="dbtn">Create draft workflow</button></form>';
    else actions=`<p class="hint">This is a populated product preview using fictional Northline Studio records. Connect verified company data and implement the corresponding service before relying on it operationally.</p>`;
    const heads = id==='crm'?['Company','Contact','Stage','Pipeline value']:id==='risk'?['Risk','Category','Severity','Response']:id==='okr'?['Objective','Owner','Progress','Status']:id==='meetings'?['Meeting','Date','Owner','Status']:id==='workflow'?['Workflow','Trigger','Approval','Action']:['Record','Area','Status / timing','Next step'];
    return `<div class="tiles">${tileV('Records',rows.length,'Illustrative sample records')}${tileV('Workspace status','Preview','No live external sync')}${tileV('Division',m[1],'VentureOS architecture')}</div><div class="deskgrid">${paneV(m[2]+' register',tableV(heads,rows.map(r=>r.map(escV))))}${paneV('What this module does',`<p>${escV(m[3])}</p><p>Keep source records, ownership, status and next actions together. Shared company data can eventually feed the executive dashboard and specialist agents.</p>`)}</div>${paneV(id==='crm'?'Add a lead':id==='risk'?'Register a risk':id==='okr'?'Add an objective':id==='meetings'?'Log a meeting':id==='workflow'?'Create a workflow draft':'Module notes',actions)}<div id="ventureModuleFeedback" class="hint" role="status"></div>`;
  }
  function commandBody(){
    return `<div class="tiles">${tileV('Core modules','25','Across six divisions')}${tileV('Specialist agents','8','Illustrative agent network')}${tileV('Health indicators','5','Financial · customer · operations · growth · risk')}</div><div class="deskgrid">${paneV('Your operating system',`<p>VentureOS brings finance, intelligence, operations, growth and governance into one founder workspace.</p><p>Use the navigation tabs to open each module. The preview is populated with fictional Northline Studio data.</p>`)}${paneV('Priority signals',`<ul><li>Review the current cash and runway assumptions.</li><li>Confirm the Atlas Hosting renewal notice against the full agreement.</li><li>Populate customer and market records before drawing conclusions.</li><li>Assign owners to open risks and objectives.</li></ul>`)}</div><div class="moremodules">${modules.map(m=>`<button data-venture-go="${m[0]}"><small>${escV(m[1])}</small><b>${escV(m[2])}</b><span>${escV(m[3])} ↗</span></button>`).join('')}</div>`;
  }
  function agentsBody(){
    return `<p class="hint">Specialist agents are presented as a product concept in this preview. Their sample responses are illustrative, not live autonomous analysis. Each real agent will need scoped data access, source citations, evaluation and approval controls.</p><div class="agentgrid">${agents.map(a=>`<article class="agentcard"><div class="agentmark">✳</div><div class="eyeline">SPECIALIST AGENT</div><h4>${escV(a[1])}</h4><p>${escV(a[2])}</p><button class="dbtn" data-run-agent="${a[0]}">Run sample analysis →</button><div class="agentresult" id="result-${a[0]}" aria-live="polite"></div></article>`).join('')}</div>${paneV('Central intelligence coordinator',`<p>Routes a founder question to relevant specialist agents, combines their findings, identifies conflicting assumptions and returns a consolidated brief.</p><label class="searchlabel">Ask the agent network<input id="agentQuestion" maxlength="400" placeholder="Should we hire, expand, or preserve runway?"></label><button class="dbtn" id="coordinateAgents">Prepare coordinated sample brief</button><div id="coordinatorResult" class="agentresult" aria-live="polite"></div>`)}`;
  }
  function divisionBody(){
    const groups=['Command','Intelligence','Finance','Operations','Growth','Governance'];
    return `<div class="divisiongrid">${groups.map(g=>`<section class="pane"><h4>${g}</h4><div class="divisionlinks">${modules.filter(m=>m[1]===g).map(m=>`<button data-venture-go="${m[0]}">${escV(m[2])}<span>↗</span></button>`).join('')}${g==='Command'?'<button data-venture-go="command">Command Center <span>↗</span></button>':''}${g==='Intelligence'?'<button data-venture-go="agents">AI Agent Network <span>↗</span></button>':''}</div></section>`).join('')}</div>`;
  }
  const oldRender = window.render;
  window.render = function(t){
    if(t==='command'||t==='agents'||t==='divisions'||byId[t]){
      window.active=t;
      document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.tab===t)));
      const titles={command:['00','Command Center','Unified company overview'],agents:['AI','Agent Network','Eight specialist agents and one coordinator'],divisions:['OS','Platform Directory','Six connected divisions']};
      const d=byId[t],meta=titles[t]||[String(modules.findIndex(m=>m[0]===t)+6).padStart(2,'0'),d[2],d[3]];
      ws.innerHTML=`<div class="deskheading"><div><div class="eyeline">VENTUREOS / ${meta[0]}</div><h3>${meta[1]}</h3></div><small>${meta[2]}</small></div>`+(t==='command'?commandBody():t==='agents'?agentsBody():t==='divisions'?divisionBody():moduleBody(t));
      bindVenture(t);
    } else oldRender(t);
  };
  function bindVenture(t){
    document.querySelectorAll('[data-venture-go]').forEach(b=>b.onclick=()=>render(b.dataset.ventureGo));
    document.querySelectorAll('[data-run-agent]').forEach(b=>b.onclick=()=>{
      const a=agentById[b.dataset.runAgent],el=document.getElementById('result-'+a[0]);
      el.innerHTML='<b>Sample analysis</b><p>'+escV(a[3])+'</p><small>Illustrative output · Not a live agent execution</small>';
    });
    const coord=document.getElementById('coordinateAgents');
    if(coord)coord.onclick=()=>{
      const q=document.getElementById('agentQuestion').value.trim();
      const out=document.getElementById('coordinatorResult');
      if(!q){out.textContent='Enter a question to prepare the sample brief.';return;}
      out.innerHTML='<b>Coordinated sample brief</b><p><strong>Question:</strong> '+escV(q)+'</p><p><strong>Finance:</strong> Validate runway and cash-flow assumptions.</p><p><strong>Operations:</strong> Check team capacity, owners and delivery dates.</p><p><strong>Research:</strong> Gather current, cited market evidence.</p><p><strong>Risk:</strong> Document downside scenarios and mitigations.</p><p><strong>Next step:</strong> Review the evidence and approve any proposed action. No external actions have been taken.</p><small>Illustrative coordination · No live agents or connected services</small>';
    };
    const f=document.getElementById('ventureAddForm');
    if(f)f.onsubmit=e=>{
      e.preventDefault();const d=Object.fromEntries(new FormData(f));
      const body=document.getElementById('ventureModuleFeedback');
      const row=[d.company,d.contact,d.stage,d.value];
      const table=ws.querySelector('tbody');
      if(table){const tr=document.createElement('tr');row.forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td)});table.append(tr);}
      body.textContent='Added to this page preview only. It is not persisted to a company database.';
      f.reset();
    };
  }
  function install(){
    const tabs=document.querySelector('.tabs');
    if(tabs){
      const all=[['command','00 Command'],['divisions','Platform'],['agents','AI Agents'],['finance','Finance'],['knowledge','Memory'],['operations','Execution'],['scenario','Scenarios'],['intel','Signals'],...modules.map(m=>[m[0],m[2]])];
      tabs.innerHTML=all.map(([id,label])=>`<button data-tab="${id}" aria-pressed="false">${label}</button>`).join('');
      tabs.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>render(b.dataset.tab));
      tabs.classList.add('expanded-tabs');
    }
    const nav=document.querySelector('header nav');
    if(nav&&!nav.querySelector('[href="#ecosystem"]'))nav.insertAdjacentHTML('beforeend','<a href="#ecosystem">Ecosystem</a><a href="#agents">AI agents</a>');
    const guide=document.querySelector('#guide');
    if(guide&&!document.querySelector('#ecosystem')){
      const section=document.createElement('section');section.className='shell section';section.id='ecosystem';
      section.innerHTML='<div class="kicker">04 / THE ECOSYSTEM</div><div class="sectionhead"><h2>One company. Six divisions<span>.</span></h2><p>Explore the expanded VentureOS architecture and its specialist workspaces.</p></div><div class="ecosystem-grid">'+['Command','Intelligence','Finance','Operations','Growth','Governance'].map((g,i)=>`<article><small>DIVISION 0${i+1}</small><h3>${g}</h3><p>${modules.filter(m=>m[1]===g).map(m=>m[2]).join(' · ')||'Unified founder overview'}</p><button class="textbtn" data-open-desk="${g}">Explore division ↗</button></article>`).join('')+'</div>';
      guide.after(section);
      const a=document.createElement('section');a.className='method';a.id='agents';
      a.innerHTML='<div class="shell methodgrid"><div><div class="kicker">05 / INTELLIGENCE NETWORK</div><h2>Specialists. One view<span>.</span></h2><p>Eight focused agents coordinate around the same company context, with evidence, transparent assumptions and founder approval.</p><button class="light" data-open-agents>Explore the agent network ↗</button></div><ol>'+agents.map((x,i)=>`<li><span>0${i+1}</span><div><h3>${x[1]}</h3><p>${x[2]}</p></div></li>`).join('')+'</ol></div>';
      a.style.padding='64px 0';section.after(a);
    }
    document.querySelectorAll('[data-open-desk]').forEach(b=>b.onclick=()=>{const map={Command:'command',Intelligence:'agents',Finance:'capital',Operations:'people',Growth:'crm',Governance:'contracts'};document.querySelector('#work').showModal();render(map[b.dataset.openDesk]||'command')});
    document.querySelectorAll('[data-open-agents]').forEach(b=>b.onclick=()=>{document.querySelector('#work').showModal();render('agents')});
    const hero=document.querySelector('.herocopy .actions');
    if(hero&&!hero.querySelector('[data-open-agents]'))hero.insertAdjacentHTML('beforeend','<button class="textbtn" data-open-agents>Explore AI agents</button>');
    document.querySelectorAll('[data-open-agents]').forEach(b=>b.onclick=()=>{document.querySelector('#work').showModal();render('agents')});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();
