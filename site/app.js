'use strict';
const byId = id => document.getElementById(id);
const labels = {green:'Chat-ready',yellow:'Chat-partial',blue:'Claude Code'};
const repo = 'https://github.com/Zephyrex21/claude-skills-vetted';
let skills = [];
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function urlLink(text, href) {
  const a = el('a',text); a.href = href; return a;
}
function options(id, values) {
  for (const value of [...new Set(values)].sort()) {
    const option = el('option',value); option.value = value; byId(id).append(option);
  }
}
function render() {
  const query = byId('query').value.toLowerCase().trim();
  const category = byId('category').value, compat = byId('compat').value, license = byId('license').value;
  const filtered = skills.filter(s => (!category || s.category === category) && (!compat || s.compatibility === compat) && (!license || s.license === license) && query.split(/\s+/).every(word => [s.name,s.description,s.category,s.source_repo].join(' ').toLowerCase().includes(word)));
  const results = byId('results'); results.replaceChildren();
  byId('status').textContent = filtered.length + ' of ' + skills.length + ' skills';
  if (!filtered.length) results.append(el('p','No matching skills. Try another search.','empty'));
  for (const s of filtered) {
    const article = el('article',undefined,'skill');
    article.append(el('div',s.category,'category'),el('h3',s.name),el('p',s.description));
    const tags = el('div',undefined,'tags');
    tags.append(el('span',labels[s.compatibility] || 'Unclassified','tag '+s.compatibility),el('span',s.license,'tag'),el('span','Codex & Antigravity: format checked','tag'));
    const links = el('div',undefined,'links');
    links.append(urlLink('View skill',repo+'/tree/main/skills/'+encodeURIComponent(s.name)),urlLink('Download ZIP',repo+'/raw/main/downloads/'+encodeURIComponent(s.name)+'.zip'));
    article.append(tags,links);results.append(article);
  }
}
async function init() {
  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw new Error('Catalog request failed');
    const catalog = await response.json();
    skills = catalog.skills;
    byId('total').textContent = skills.length;
    byId('categories').textContent = new Set(skills.map(s => s.category)).size;
    byId('version').textContent = 'v'+catalog.version;
    options('category',skills.map(s => s.category));options('license',skills.map(s => s.license));
    for (const id of ['query','category','compat','license']) byId(id).addEventListener(id==='query'?'input':'change',render);
    byId('reset').addEventListener('click',() => {for(const id of ['query','category','compat','license'])byId(id).value='';render();byId('query').focus()});
    render();
  } catch (error) {
    byId('status').textContent='Unable to load the catalog. Try refreshing or use GitHub.';
  }
}
init();
