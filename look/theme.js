/* Light/dark switch for the new look. Light is the default. The choice is saved as 'lp-theme', the same name the lessons use,
   so one switch covers every page. LookTheme.setup(button, flip): flip() changes <html data-theme>. */
window.LookTheme={setup:function(btn,flip){
  var root=document.documentElement,tip;
  function show(){btn.innerHTML='Dark mode <i></i>';btn.setAttribute('role','switch');btn.setAttribute('aria-label','Dark mode');btn.setAttribute('aria-checked',root.getAttribute('data-theme')==='dark')}
  btn.className='look-switch';show();
  btn.addEventListener('click',function(){flip();show();if(tip){tip.remove();tip=null}});
  // Help box: shown once per device
  try{if(localStorage.getItem('ps-look-tip'))return;localStorage.setItem('ps-look-tip','1')}catch(e){return}
  tip=document.createElement('div');tip.className='look-tip';tip.setAttribute('role','status');
  tip.innerHTML='Prefer a dark screen? Use this switch to change between light and dark mode on any page.<button type="button">Got it</button>';
  document.body.appendChild(tip);
  function place(){if(!tip)return;var r=btn.getBoundingClientRect();tip.style.top=r.bottom+scrollY+8+'px';tip.style.left=Math.max(8,r.right-270)+'px'}
  place();addEventListener('resize',place);if(document.fonts)document.fonts.ready.then(place);
  // Any tap closes it, so it never blocks the page. (The button is there for keyboards and for people who look for one.)
  function close(){if(tip){tip.remove();tip=null}}
  tip.querySelector('button').addEventListener('click',close);
  document.addEventListener('click',close,{once:true});
}};
