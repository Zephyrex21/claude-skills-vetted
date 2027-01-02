'use strict';
const byId = id => document.getElementById(id);
const labels = {green:'Chat-ready',yellow:'Chat-partial',blue:'Claude Code'};
const repo = 'https://github.com/Zephyrex21/claude-skills-vetted';
const glyphs = {'AI/ML':'AI','AI/ML agent frameworks':'◇','Career / job search':'CV','Database / backend':'DB','Design / frontend':'UI','DevOps / deployment':'↑','Engineering discipline':'</>','Interview / system design':'SD','Planning & workflow':'≡','Security':'⊙','Testing':'✓'};
let skills = [];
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
    el('span',s.license,'tag'),el('span','Format checked','tag'));
}
function sourceUrl(s) { return repo+'/tree/main/skills/'+encodeURIComponent(s.name); }
function downloadUrl(s) { return repo+'/raw/main/downloads/'+encodeURIComponent(s.name)+'.zip'; }
function openDetails(s) {
  const dialog=byId('skill-dialog');
  byId('dialog-title').textContent=s.name;
  byId('dialog-category').textContent=s.category;
  byId('dialog-description').textContent=s.description;
  appendTags(byId('dialog-tags'),s);
  byId('dialog-links').replaceChildren(urlLink('View source ↗',sourceUrl(s),'secondary'),urlLink('Download ZIP ↓',downloadUrl(s),'primary'));
  dialog.showModal();
}
function render() {
  const query = byId('query').value.toLowerCase().trim();
  const category = byId('category').value, compat = byId('compat').value, license = byId('license').value;
  const filtered = skills.filter(s => (!category || s.category === category) && (!compat || s.compatibility === compat) && (!license || s.license === license) && query.split(/\s+/).every(word => [s.name,s.description,s.category,s.source_repo].join(' ').toLowerCase().includes(word)));
  const sort = byId('sort').value;
  filtered.sort((a,b) => sort==='reverse'?b.name.localeCompare(a.name):sort==='category'?a.category.localeCompare(b.category)||a.name.localeCompare(b.name):a.name.localeCompare(b.name));
  const results = byId('results'); results.replaceChildren();
  byId('status').textContent = filtered.length + ' of ' + skills.length + ' skills';
  if (!filtered.length) results.append(el('p','No matching skills. Try another search or clear your filters.','empty'));
  for (const [i,s] of filtered.entries()) {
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
function updateTheme(theme) {
  document.documentElement.dataset.theme=theme;
  const target=theme==='dark'?'light':'dark';
  byId('theme-toggle').setAttribute('aria-label','Switch to '+target+' theme');
  byId('theme-label').textContent=target==='light'?'Light':'Dark';
  byId('theme-label').dataset.mode=target;
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#0a0d13':'#f6f8fa';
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
  updateTheme(document.documentElement.dataset.theme==='light'?'light':'dark');
  byId('theme-toggle').addEventListener('click',()=>updateTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
  byId('dialog-close').addEventListener('click',()=>byId('skill-dialog').close());
  byId('skill-dialog').addEventListener('click',event=>{if(event.target===byId('skill-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
  document.addEventListener('keydown',event=>{if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.defaultPrevented&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable&&!byId('skill-dialog').open){event.preventDefault();byId('query').focus();}});
  initMotion();
  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw new Error('Catalog request failed');
    const catalog = await response.json();
    skills = catalog.skills;
    byId('total').textContent = skills.length;
    byId('categories').textContent = new Set(skills.map(s => s.category)).size;
    byId('chat-ready').textContent = skills.filter(s=>s.compatibility==='green').length;
    byId('version').textContent = 'v'+catalog.version;
    options('category',skills.map(s => s.category));options('license',skills.map(s => s.license));
    for (const id of ['query','category','compat','license','sort']) byId(id).addEventListener(id==='query'?'input':'change',render);
    byId('reset').addEventListener('click',() => {for(const id of ['query','category','compat','license'])byId(id).value='';byId('sort').value='name';render();byId('query').focus()});
    render();
  } catch (error) {
    byId('status').textContent='Unable to load the catalog. Try refreshing or use GitHub.';
    const retry=el('button','Reload catalog','secondary');retry.addEventListener('click',()=>location.reload());byId('results').append(retry);
  }
}
init();
