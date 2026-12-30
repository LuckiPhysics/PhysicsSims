/* Add ONE line just before </body> in each lesson: <script src="../../look/lesson.js" defer></script>
   Without the saved "new look" choice this does nothing, so the current look is unchanged. */
(function(){
  var p=new URLSearchParams(location.search).get('look'),on=false;   // ?look=new or ?look=old, for testing
  try{if(p==='new')localStorage.setItem('ps-look','new');if(p==='old')localStorage.removeItem('ps-look');on=localStorage.getItem('ps-look')==='new'}catch(e){on=p==='new'}
  if(!on)return;
  var root=document.documentElement,me=document.querySelector('script[src*="look/lesson.js"]').src,base=me.replace(/lesson\.js.*$/,''),site=base.replace(/look\/$/,'');
  var l=document.createElement('link');l.rel='stylesheet';l.href=base+'lesson.css';document.head.appendChild(l);
  // Back link: go to the preview unit page. When the preview ends, set PREVIEW to ''.
  var PREVIEW='preview/',b=document.querySelector('.back-link');
  if(b&&PREVIEW&&b.href.indexOf(site)===0&&b.href.indexOf(site+PREVIEW)!==0)b.href=site+PREVIEW+b.href.slice(site.length);

  // Light/dark: the lesson's own button goes Auto, Light, Dark. Skip Auto, so it works as a two-way switch (light by default).
  var t=document.getElementById('themeBtn');
  if(t){
    var skipAuto=function(){if(!root.hasAttribute('data-theme'))t.click()};
    skipAuto();
    var s1=document.createElement('script');s1.src=base+'theme.js';s1.onload=function(){LookTheme.setup(t,skipAuto)};document.head.appendChild(s1);
  }

  var s=[].slice.call(document.querySelectorAll('section.step[data-title]'));
  if(s.length<2||document.body.classList.contains('teacher'))return;
  document.body.classList.add('has-steps');
  // One slim line at the top: back link, lesson name, part, switch
  var top=document.querySelector('header.top'),sc=document.getElementById('stepCount');
  if(top&&b){top.insertBefore(b,top.firstChild);if(sc)top.insertBefore(sc,t)}
  // Side list of parts on very wide screens. It shows progress only; it doesn't let students skip ahead.
  var ol=document.createElement('ol');ol.className='look-steps';
  s.forEach(function(x){var li=document.createElement('li');li.textContent=x.dataset.title;ol.appendChild(li)});
  document.body.appendChild(ol);

  // Two columns on wide screens (sideways iPad, laptop), so most parts fit without scrolling. Each part is split once, when it
  // opens, at the point that makes the two sides closest in height. Room is left for feedback that shows up later, so nothing
  // jumps between columns. Add data-look-one to a section to keep that part in one column.
  var WIDE=1000,GAP=44;
  function el(c,k){var d=document.createElement('div');d.className=k;c.appendChild(d);return d}
  function starts(e,prev){   // can a new column start with this element?
    if(!prev)return true;
    if(prev.tagName==='LABEL'||/^H\d$/.test(prev.tagName))return false;
    if(e.matches('.feedback,.hint,.reveal,.readout,.readout-row,button,input,textarea,.num-row'))return false;
    if(e.matches('.slider-row'))return !prev.matches('.slider-row')&&prev.tagName!=='P';
    if(e.matches('p,svg,.sim,.notes-box,table,ol,ul,.eq,label,.card,.shot-tip,.mini-q,.wx'))return !(prev.tagName==='P'&&!e.matches('p,.notes-box,.eq,.card'));
    return prev.tagName!=='P'&&!prev.matches('.toggle-row,.seg,.slider-row');
  }
  function split(sec){
    var multi=sec.children.length>1,card=multi?sec:sec.querySelector('.card');
    if(!card||sec.hasAttribute('data-look-one'))return;
    var kids=[].slice.call(card.children).filter(function(e){return !e.matches('.look-steps')}),body=multi?kids:kids.filter(function(e){return !e.matches('.notes-tag,h1,h2:first-of-type')});
    // A part that already has its own side-by-side layout just gets the full width
    if([].some.call(card.querySelectorAll('div'),function(d){return d.querySelector('svg')&&d.querySelector('ol')&&getComputedStyle(d).display==='grid'})){sec.classList.add('look-full');return}
    if(body.length<2)return;
    sec.classList.add('look-wide','look-measure');
    var w=el(card,'look-cols'),A=el(w,'look-a'),B=el(w,'look-b');
    body.forEach(function(e){A.appendChild(e)});
    var best=null,h=function(x){return x.getBoundingClientRect().height};
    for(var i=1;i<body.length;i++)if(starts(body[i],body[i-1])){
      body.forEach(function(e,j){(j<i?A:B).appendChild(e)});
      if(h(B)<40)continue;   // nothing to see on the right yet
      var m=Math.max(h(A),h(B));if(!best||m<best.m)best={i:i,m:m};
    }
    if(best)body.forEach(function(e,j){(j<best.i?A:B).appendChild(e)});
    sec.classList.remove('look-measure');
    if(!best)join(sec);
  }
  function join(sec){
    var w=sec.querySelector('.look-cols');sec.classList.remove('look-wide','look-full');if(!w)return;
    [].slice.call(w.children).forEach(function(c){while(c.firstChild)w.parentNode.insertBefore(c.firstChild,w)});w.remove();
  }
  function layout(){
    s.forEach(function(x,i){
      var a=x.classList.contains('active');
      a?ol.children[i].setAttribute('aria-current','step'):ol.children[i].removeAttribute('aria-current');
      if(a&&innerWidth>=WIDE&&!x.lookDone){x.lookDone=true;split(x)}
    });
  }
  l.onload=function(){(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){
    layout();var o=new MutationObserver(layout);s.forEach(function(x){o.observe(x,{attributes:true,attributeFilter:['class']})});
    var was=innerWidth;addEventListener('resize',function(){if(innerWidth===was)return;was=innerWidth;s.forEach(function(x){join(x);x.lookDone=false});layout()});
  })};
})();
