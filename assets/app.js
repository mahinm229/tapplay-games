
document.addEventListener('DOMContentLoaded',function(){
  var q=document.getElementById('search'), pills=document.querySelectorAll('.pill'), cards=document.querySelectorAll('.card');
  var cat='all';
  function apply(){
    var term=q?q.value.trim().toLowerCase():'';
    cards.forEach(function(c){
      var okCat=(cat==='all'||c.dataset.cat===cat);
      var okTerm=(!term||c.dataset.title.indexOf(term)>-1);
      c.classList.toggle('hidden',!(okCat&&okTerm));
    });
    var none=document.getElementById('noresults');
    if(none){var any=[].some.call(cards,function(c){return !c.classList.contains('hidden')});none.classList.toggle('hidden',any);}
  }
  if(q)q.addEventListener('input',function(){document.querySelectorAll('.more-card').forEach(function(c){c.classList.remove('more-card')});var b=document.getElementById('showmore');if(b)b.classList.add('hidden');apply();});
  var sm=document.getElementById('showmore');
  if(sm)sm.addEventListener('click',function(){document.querySelectorAll('.more-card').forEach(function(c){c.classList.remove('more-card','hidden')});sm.classList.add('hidden');});
  pills.forEach(function(p){p.addEventListener('click',function(){
    pills.forEach(function(x){x.classList.remove('active')});p.classList.add('active');cat=p.dataset.cat;document.querySelectorAll('.more-card').forEach(function(c){c.classList.remove('more-card')});var b=document.getElementById('showmore');if(b)b.classList.add('hidden');apply();
  })});
  // recently played + favourites (local only)
  try{
    var slug=document.body.dataset.slug;
    if(slug){
      var recent=JSON.parse(localStorage.getItem('tapplay-recent')||'[]').filter(function(s){return s!==slug});
      recent.unshift(slug);localStorage.setItem('tapplay-recent',JSON.stringify(recent.slice(0,8)));
    }
  }catch(e){}
  var poster=document.getElementById('poster');
  if(poster){poster.addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.src=poster.dataset.embed;f.allow='autoplay; fullscreen; gamepad';f.setAttribute('allowfullscreen','');
    f.title=document.title;poster.replaceWith(f);
  });}
  var fs=document.getElementById('fullscreen');
  if(fs){fs.addEventListener('click',function(){
    var shell=document.getElementById('shell');
    if(shell&&shell.requestFullscreen)shell.requestFullscreen();
  });}
  var fav=document.getElementById('fav');
  if(fav){fav.addEventListener('click',function(){
    try{var s=document.body.dataset.slug;var favs=JSON.parse(localStorage.getItem('tapplay-favs')||'[]');
    if(favs.indexOf(s)>-1){favs=favs.filter(function(x){return x!==s});fav.textContent='☆ Save to favourites';}
    else{favs.push(s);fav.textContent='★ Saved';}
    localStorage.setItem('tapplay-favs',JSON.stringify(favs));}catch(e){}
  });}
});
