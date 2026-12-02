const button=document.querySelector<HTMLButtonElement>('[data-menu]');
const nav=document.querySelector<HTMLElement>('#main-navigation');
if(button&&nav){
 button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?button.dataset.closeLabel||'Close':button.dataset.openLabel||'Menu');nav.classList.toggle('is-open',open)});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');button.setAttribute('aria-expanded','false')}));
}
