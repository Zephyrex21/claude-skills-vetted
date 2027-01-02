'use strict';
const byId = id => document.getElementById(id);
const labels = {green:'Chat-ready',yellow:'Chat-partial',blue:'Claude Code'};
const repo = 'https://github.com/Zephyrex21/claude-skills-vetted';
const glyphs = {'AI/ML':'AI','AI/ML agent frameworks':'◇','Career / job search':'CV','Database / backend':'DB','Design / frontend':'UI','DevOps / deployment':'↑','Engineering discipline':'</>','Interview / system design':'SD','Planning & workflow':'≡','Security':'⊙','Testing':'✓','Data engineering':'DE'};
let skills = [], limit=24, selectedSkill=null;
const isPreview = s => s.review_status === 'source-screened-preview';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function urlLink(text, href, className) {
  const a = el('a',text,className); a.href = href; return a;
}
function options(id, values) {
  for (const value of [...new Set(values)].sort()) {
    const option = el('option',value); option.value = value; byId(id).append(option);
  }
}
function appendTags(tags,s) {
  tags.replaceChildren(el('span',labels[s.compatibility] || 'Unclassified','tag '+s.compatibility),
    el('span',s.license,'tag'),el('span',isPreview(s)?'Preview':'Format checked',isPreview(s)?'tag preview':'tag'));
}
function sourceUrl(s) { return repo+'/tree/main/skills/'+encodeURIComponent(s.name); }
function downloadUrl(s) { return repo+'/raw/main/downloads/'+encodeURIComponent(s.name)+'.zip'; }
function openDetails(s) {
  const dialog=byId('skill-dialog');selectedSkill=s;
  byId('dialog-title').textContent=s.name;
  byId('dialog-category').textContent=s.category;
  byId('dialog-description').textContent=s.description;
  appendTags(byId('dialog-tags'),s);
  byId('dialog-note').textContent=isPreview(s)?'Source-screened preview: full manual review and runtime verification pending. '+s.review_note:'Codex metadata discovery has been checked; Claude and Antigravity runtime tests are pending.';
  const provenance=byId('dialog-provenance');
  provenance.replaceChildren(el('span','Upstream: '+s.source_repo,'provenance-label'));
  if(s.source_revision)provenance.append(el('code',s.source_revision.slice(0,12)));
  if(s.source_url && /^https:\/\/github\.com\//.test(s.source_url))provenance.append(urlLink('Upstream ↗',s.source_url,'text-link'));
  byId('dialog-links').replaceChildren(urlLink('View source ↗',sourceUrl(s),'secondary'),urlLink('Download ZIP ↓',downloadUrl(s),'primary'));
  updateInstall();
  const related=byId('related-skills');related.replaceChildren();
  for(const other of skills.filter(x=>x.name!==s.name&&x.category===s.category).slice(0,3)){
    const b=el('button',other.name,'topic');b.type='button';b.addEventListener('click',()=>{openDetails(other);dialog.scrollTop=0;byId('dialog-close').focus();});related.append(b);
  }
  if(!dialog.open)dialog.showModal();
}
function updateInstall(){
  if(!selectedSkill)return;
  const platform=byId('install-platform').value, s=selectedSkill;
  byId('platform-evidence').textContent=platform==='codex'&&s.platforms.codex==='discovery-verified'?'Codex CLI discovery verified (metadata only). Agent task execution untested.':'Package layout checked; agent runtime untested.';
  byId('install-command').textContent='python scripts/install_skill.py '+s.name+' --platform '+platform+' --scope user'+(isPreview(s)?' --allow-preview':'');
  byId('copy-status').textContent=isPreview(s)?'Preview: only use this command after reading the source and license.':'';
}
const topics=[['AI & ML','AI/ML'],['Build an app','Design / frontend'],['Debug & ship','Engineering discipline'],['Deploy','DevOps / deployment'],['Data pipelines','Data engineering'],['Find a job','Career / job search'],['Secure a project','Security']];
function initTopics(){
  for(const [label,category] of topics){
    const b=el('button',label,'topic');b.type='button';b.dataset.category=category;b.setAttribute('aria-pressed','false');
    b.addEventListener('click',()=>{const active=byId('category').value===category;for(const id of ['query','compat','license','review'])byId(id).value='';byId('category').value=active?'':category;byId('sort').value='relevance';limit=24;render();});byId('quick-topics').append(b);
  }
}
function render() {
  const query = byId('query').value.toLowerCase().trim();
  const category = byId('category').value, compat = byId('compat').value, license = byId('license').value, review=byId('review').value;
  const filtered = skills.filter(s => (!category || s.category === category) && (!compat || s.compatibility === compat) && (!license || s.license === license) && (!review || (review==='preview')===isPreview(s)) && query.split(/\s+/).every(word => [s.name,s.description,s.category,s.source_repo].join(' ').toLowerCase().includes(word)));
  const sort = byId('sort').value;
  for(const b of byId('quick-topics').children)b.setAttribute('aria-pressed',String(b.dataset.category===category));
  const score=s=>query.split(/\s+/).reduce((sum,word)=>sum+(s.name.toLowerCase().includes(word)?8:0)+(s.category.toLowerCase().includes(word)?3:0)+(s.description.toLowerCase().includes(word)?1:0),0);
  filtered.sort((a,b) => sort==='relevance'?(score(b)-score(a)||Number(isPreview(a))-Number(isPreview(b))||a.name.localeCompare(b.name)):sort==='newest'?((b.added_in||'').localeCompare(a.added_in||'')||a.name.localeCompare(b.name)):sort==='reverse'?b.name.localeCompare(a.name):sort==='category'?a.category.localeCompare(b.category)||a.name.localeCompare(b.name):a.name.localeCompare(b.name));
  const results = byId('results'); results.replaceChildren();
  byId('status').textContent = filtered.length + ' of ' + skills.length + ' skills' + (filtered.length>limit?' · Showing '+limit:'');
  byId('load-more').hidden=filtered.length<=limit;
  if (!filtered.length) results.append(el('p','No matching skills. Try another search or clear your filters.','empty'));
  for (const [i,s] of filtered.slice(0,limit).entries()) {
    const article = el('article',undefined,'skill'+(!reduced.matches && i<9?' card-in':''));
    article.style.setProperty('--delay',Math.min(i,8)*28+'ms');
    const top=el('div',undefined,'card-top'),icon=el('span',glyphs[s.category]||'◇','skill-icon');
    icon.setAttribute('aria-hidden','true'); top.append(icon,el('span',s.category,'category'));
    const heading=el('h3'),details=el('button',s.name); details.type='button';
    details.addEventListener('click',()=>openDetails(s));heading.append(details);
    article.append(top,heading,el('p',s.description));
    const tags = el('div',undefined,'tags');appendTags(tags,s);
    const links = el('div',undefined,'links'),info=el('button','Details');
    info.type='button';info.setAttribute('aria-label','Details for '+s.name);info.addEventListener('click',()=>openDetails(s));
    links.append(info,urlLink('View skill ↗',sourceUrl(s)),urlLink('Download ↓',downloadUrl(s)));
    article.append(tags,links);results.append(article);
  }
}
function initNav(){
  const menu=byId('menu-toggle'),nav=byId('main-nav'),header=document.querySelector('.top');
  function setMenu(open){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('is-open',open);}
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus();}});
  document.addEventListener('click',e=>{if(!header.contains(e.target))setMenu(false);});
  const search=()=>{setMenu(false);byId('catalog').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});byId('query').focus({preventScroll:true});};
  byId('nav-search').addEventListener('click',search);
  let ticking=false;
  function update(){const y=scrollY;header.classList.toggle('scrolled',y>16);let current='home';for(const name of ['catalog','workflow'])if(byId(name).getBoundingClientRect().top<160)current=name;for(const a of nav.querySelectorAll('[data-section]')){if(a.dataset.section===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}ticking=false;}
  window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});update();
}
function updateTheme(theme) {
  document.documentElement.dataset.theme=theme;
  const target=theme==='dark'?'light':'dark';
  byId('theme-toggle').setAttribute('aria-label','Switch to '+target+' theme');
  byId('theme-label').textContent=target==='light'?'Light':'Dark';
  byId('theme-label').dataset.mode=target;
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#100d18':'#faf8fc';
  try {localStorage.setItem('skillvault-theme',theme);} catch (_) {}
  window.dispatchEvent(new Event('skillvault-theme'));
}
function initMotion(){
  const words=['agent skills.','AI workflows.','smart tools.'],word=byId('hero-word');
  let index=0,timer=0,swap=0;
  function stop(){clearInterval(timer);clearTimeout(swap);timer=0;word.classList.remove('changing');}
  function start(){
    stop();if(reduced.matches||document.hidden)return;
    timer=setInterval(()=>{word.classList.add('changing');swap=setTimeout(()=>{index=(index+1)%words.length;word.textContent=words[index];word.classList.remove('changing');},270);},3400);
  }
  reduced.addEventListener('change',start);document.addEventListener('visibilitychange',start);start();
}
async function init() {
  byId('install-platform').addEventListener('change',updateInstall);
  byId('copy-command').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(byId('install-command').textContent);byId('copy-status').textContent='Copied command.';}catch(_){byId('copy-status').textContent='Select and copy the command manually.';}});
  updateTheme(document.documentElement.dataset.theme==='light'?'light':'dark');
  byId('theme-toggle').addEventListener('click',()=>updateTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
  byId('dialog-close').addEventListener('click',()=>byId('skill-dialog').close());
  byId('skill-dialog').addEventListener('click',event=>{if(event.target===byId('skill-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
  document.addEventListener('keydown',event=>{if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.defaultPrevented&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable&&!byId('skill-dialog').open){event.preventDefault();byId('query').focus();}});
  initMotion();initNav();
  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw new Error('Catalog request failed');
    const catalog = await response.json();
    skills = catalog.skills;
    byId('total').textContent = skills.length;
    byId('discovery-note').textContent=skills.filter(s=>s.platforms.codex==='discovery-verified').length+' of '+skills.length+' packages have Codex CLI discovery evidence.';
    byId('categories').textContent = new Set(skills.map(s => s.category)).size;
    byId('preview-count').textContent = skills.filter(isPreview).length;
    byId('version').textContent = 'v'+catalog.version;
    options('category',skills.map(s => s.category));options('license',skills.map(s => s.license));initTopics();
    for (const id of ['query','category','compat','license','review','sort']) byId(id).addEventListener(id==='query'?'input':'change',()=>{limit=24;render();});
    byId('load-more').addEventListener('click',()=>{limit+=24;render();});
    byId('reset').addEventListener('click',() => {for(const id of ['query','category','compat','license','review'])byId(id).value='';byId('sort').value='relevance';limit=24;render();byId('query').focus()});
    render();
  } catch (error) {
    byId('status').textContent='Unable to load the catalog. Try refreshing or use GitHub.';
    const retry=el('button','Reload catalog','secondary');retry.addEventListener('click',()=>location.reload());byId('results').append(retry);
  }
}
init();
