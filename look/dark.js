/* One light/dark setting for the whole site, saved as 'lp-theme'. Light is the default.
   Every page loads this in <head>, so the page never flashes the wrong color. Pages with their own theme button
   (lessons, sims, station timers) get it turned into the same two-way switch; other pages get a switch added. */
(function(){
  var root=document.documentElement;
  function saved(){try{return localStorage.getItem('lp-theme')==='dark'?'dark':'light'}catch(e){return root.getAttribute('data-theme')==='dark'?'dark':'light'}}
  function save(m){try{localStorage.setItem('lp-theme',m)}catch(e){}}
  function now(){return root.getAttribute('data-theme')}
  function apply(m){root.setAttribute('data-theme',m)}
  save(saved());apply(saved());

  var css=document.createElement('style');
  css.textContent='.dark-switch{display:inline-flex;align-items:center;gap:9px;white-space:nowrap;cursor:pointer}'
    +'.dark-switch.plain{min-height:44px;padding:0 4px;border:0;background:none;color:inherit;font:inherit;font-size:15px;margin-left:auto}'
    +'.dark-switch.float{float:right;margin-left:12px}'
    +'.dark-switch i{flex:none;box-sizing:border-box;width:38px;height:22px;border-radius:11px;border:2px solid currentColor;position:relative}'
    +'.dark-switch i::after{content:"";position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:currentColor;transition:left .15s}'
    +'.dark-switch[aria-checked=true] i::after{left:18px}'
    +'.dark-switch:focus-visible{outline:3px solid currentColor;outline-offset:2px}'
    +'.dark-switch b{font-weight:inherit}@media(max-width:480px){.dark-switch b{display:none}.dark-switch{gap:6px;padding-left:8px!important;padding-right:8px!important}}@media print{.dark-switch{display:none!important}}';
  document.head.appendChild(css);

  var flip=null;   // switches the page to the other mode
  function press(b){b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))}   // unlike click(), works from inside another click
  function changed(){dispatchEvent(new Event('themechange'))}   // canvas drawings listen for this
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('themeBtn'),box=document.getElementById('thm');
    if(box){flip=function(){box.click()};return}                                   // quiz timers: switch in the footer
    if(b&&(b.classList.contains('look-switch')||document.querySelector('link[href*="look/lesson.css"]'))){flip=function(){press(b)};return}   // new look: has its own
    function show(){b.innerHTML='<span>Dark<b> mode</b></span><i aria-hidden="true"></i>';b.setAttribute('aria-checked',now()==='dark')}
    if(b){   // the page's own button goes Auto, Light, Dark. Skip Auto.
      b.addEventListener('click',function(){if(!now()){press(b);return}show();changed()});
      if(!now())press(b);
    }else{
      b=document.createElement('button');b.type='button';b.className='plain';
      b.addEventListener('click',function(){var m=now()==='dark'?'light':'dark';apply(m);save(m);show();changed()});
      var bar=document.querySelector('.crumbs,.top-in');
      if(bar)bar.appendChild(b);else{b.classList.add('float');var w=document.querySelector('.wrap')||document.body;w.insertBefore(b,w.firstChild)}
    }
    b.classList.add('dark-switch');b.setAttribute('role','switch');b.setAttribute('aria-label','Dark mode');show();
    flip=function(){press(b)};
  });
  // The Back button can bring back a page exactly as it was. Match it to the current setting.
  addEventListener('pageshow',function(e){if(!e.persisted||!flip)return;var want=saved();if(now()!==want){flip();save(want)}});
})();
