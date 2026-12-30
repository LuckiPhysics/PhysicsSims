/* Listing pages. 1) Remembers that this student is using the new look, so lessons match (lesson.js).
   2) Finds the next lesson due and highlights it. Dates come from data-due="YYYY-MM-DD" on each row. */
(function(){
  var root=document.documentElement;
  // Entering the new look: remember the old light/dark setting and start in light mode. Leaving puts the old setting back.
  try{
    localStorage.setItem('ps-look','new');
  }catch(e){}
  var sw=document.getElementById('themeBtn');
  if(sw)LookTheme.setup(sw,function(){
    var m=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',m);
    try{localStorage.setItem('lp-theme',m)}catch(e){}
  });
  document.querySelectorAll('[data-old-look]').forEach(function(a){
    a.addEventListener('click',function(){try{localStorage.removeItem('ps-look')}catch(e){}});
  });
  // ?today=2027-01-11 lets you test another day
  var q=new URLSearchParams(location.search).get('today'),d=new Date();
  var today=q||d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
  var next=null;
  document.querySelectorAll('[data-due]').forEach(function(r){
    if(r.querySelector('a[data-start]')&&r.dataset.due>=today&&(!next||r.dataset.due<next.dataset.due))next=r;
  });
  if(!next)return;
  next.classList.add('next');next.hidden=false;
  var b=document.getElementById('startNext');
  if(b){
    var day=new Date(next.dataset.due+'T12:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
    b.href=next.querySelector('a[data-start]').getAttribute('href');
    b.textContent='Start lesson '+next.dataset.n+', due '+day;b.hidden=false;
  }
})();
