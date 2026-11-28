import { mountSharedUI } from './components/shared.js';
import { initHome } from './pages/home/index.js';
import { initProjects } from './pages/projects/projects.js';
import { initArtists } from './pages/artists/artists.js';
const base = new URL('./', import.meta.url);
const routes = [ ['index.html', initHome], ['pages/projects/projects.html', initProjects], ['pages/artists/artists.html', initArtists] ].map(([path, init]) => ({url:new URL(path,base),init}));
const match = url => url.origin === base.origin && routes.find(r => r.url.pathname === url.pathname || (r === routes[0] && url.pathname === base.pathname));
let current = match(location), generation = 0;
const main = () => document.querySelector('main');
function updateNav(url) {
 document.querySelectorAll('.nav-tabs a').forEach(a => { const u = new URL(a.href); a.classList.toggle('active', match(u) === match(url) && (!u.hash || u.hash === url.hash)); });
}
function scrollToTarget(url) { const el = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1))); if(el) el.scrollIntoView(); else window.scrollTo(0,0); }
function normalize(root, url) { root.querySelectorAll('[href],[src]').forEach(el => { for(const attr of ['href','src']) { const value=el.getAttribute(attr); if(value && !value.startsWith('#')) el.setAttribute(attr,new URL(value,url).href); } }); }
async function navigate(url, push) {
 const route = match(url); if(!route) return;
 const token = ++generation;
 if(route !== current) {
  try {
   const response = await fetch(route.url); if(!response.ok) throw Error(response.status);
   const doc = new DOMParser().parseFromString(await response.text(),'text/html');
   const next = doc.querySelector('main'); if(!next) throw Error('Vista sin main');
   normalize(next,route.url);
   const styles = [...doc.querySelectorAll('link[rel="stylesheet"]')].map(l=>new URL(l.getAttribute('href'),route.url).href);
   if(token !== generation) return;
   const old = [...document.querySelectorAll('link[rel="stylesheet"]')];
   const added = styles.filter(h=>!old.some(l=>l.href===h)).map(h=>{const l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.append(l);return l;});
   await Promise.all(added.map(l=>l.sheet?Promise.resolve():new Promise(resolve=>{l.onload=resolve;l.onerror=resolve;})));
   if(token !== generation) return;
   old.filter(l=>!styles.includes(l.href)).forEach(l=>l.remove());
   main().replaceWith(next);
   document.body.dataset.page=doc.body.dataset.page || '';
   document.querySelector('.ambient-bg')?.remove();
   const ambient=doc.querySelector('.ambient-bg'); if(ambient) document.body.prepend(ambient);
   document.title=doc.title;
   document.querySelector('#project-modal-root').innerHTML='';
   current=route;
   if(push) history.pushState(null,'',url);
   updateNav(url); scrollToTarget(url); window.dispatchEvent(new Event('portfolio:navigate'));
   await route.init(next);
  } catch(error) { console.error(error); if(token===generation) alert('No se pudo cargar la sección. Intenta nuevamente.'); }
 } else { if(push && url.href!==location.href) history.pushState(null,'',url); updateNav(url); scrollToTarget(url); }
}
await mountSharedUI();
document.querySelectorAll("#site-header a[href^='/'], #site-footer a[href^='/']").forEach(a=>a.href=new URL(a.getAttribute("href").slice(1),base).href);
normalize(main(),current.url);
updateNav(new URL(location.href));
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download')||a.hasAttribute('data-contact-open')||a.getAttribute('href')==='#')return;const url=new URL(a.href);if(!match(url))return;e.preventDefault();navigate(url,true);});
window.addEventListener('popstate',()=>navigate(new URL(location.href),false));
await current.init(main());
