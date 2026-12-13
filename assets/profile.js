
(function(){
  var KEY='tapplay-profile-v1';
  function today(){return new Date().toISOString().slice(0,10)}
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}}
  function save(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
  function fresh(){return {name:'',points:10,plays:{},playedCount:0,shares:0,favs:0,streak:1,lastDay:today(),cats:{},minutes:0,created:today()}}
  var p=load();
  if(!p){p=fresh();save(p);}
  else{
    var t=today();
    if(p.lastDay!==t){
      var y=new Date(Date.now()-864e5).toISOString().slice(0,10);
      p.streak=(p.lastDay===y)?(p.streak||1)+1:1;
      p.lastDay=t; p.points+=Math.min(20*p.streak,100);
      save(p); toast('Welcome back! Day '+p.streak+' streak bonus added.');
    }
  }
  var LEVELS=[[0,'Newcomer'],[100,'Bronze Player'],[300,'Silver Player'],[700,'Gold Player'],[1500,'Platinum Player'],[3000,'Diamond Player'],[6000,'TapPlay Legend']];
  function level(pts){var cur=LEVELS[0],next=null;for(var i=0;i<LEVELS.length;i++){if(pts>=LEVELS[i][0])cur=LEVELS[i];else{next=LEVELS[i];break}}return{title:cur[1],floor:cur[0],next:next}}
  function toast(msg){
    var d=document.createElement('div');d.textContent=msg;
    d.style.cssText='position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#ffb020;color:#1a1200;font-weight:700;padding:12px 22px;border-radius:999px;z-index:999;box-shadow:0 8px 30px rgba(0,0,0,.4);font-family:system-ui';
    document.body.appendChild(d);setTimeout(function(){d.remove()},3600);
  }
  window.TapPlayProfile={get:function(){return p},level:level,
    addPoints:function(n,why){p.points+=n;save(p);toast('+'+n+' points — '+why+'  ·  Total '+p.points);renderBadge();},
    saveName:function(n){p.name=n;save(p);renderBadge();}
  };
  function renderBadge(){
    var el=document.getElementById('rankbadge');if(!el)return;
    var lv=level(p.points);
    el.innerHTML='🏆 <strong>'+p.points+' pts</strong> · '+lv.title+(p.streak>1?' · 🔥 '+p.streak+'-day streak':'');
  }
  document.addEventListener('DOMContentLoaded',function(){
    renderBadge();
    // challenge banner
    var q=new URLSearchParams(location.search);
    if(q.get('challenge')){
      var b=document.createElement('div');
      b.style.cssText='background:#1a2342;border:1px solid #ffb020;border-radius:16px;padding:16px 20px;margin:18px 0;text-align:center';
      b.innerHTML='⚔️ <strong>'+(q.get('from')||'A friend')+'</strong> challenged you with <strong>'+q.get('challenge')+' points</strong> on TapPlay. Play games, earn points, and beat it!';
      var main=document.querySelector('main');if(main)main.prepend(b);
    }
    // play tracking
    var poster=document.getElementById('poster');
    if(poster){
      poster.addEventListener('click',function(){
        var slug=document.body.dataset.slug||location.pathname;
        var t=today();
        if(p.plays[slug]!==t){
          p.plays[slug]=t;p.playedCount=(p.playedCount||0)+1;save(p);
          window.TapPlayProfile.addPoints(25,'played a new game today');
        }
        var mins=0;
        var iv=setInterval(function(){
          mins++;p.minutes=(p.minutes||0)+1;save(p);
          if(mins<=6)window.TapPlayProfile.addPoints(5,'playing time');
          if(mins>=30)clearInterval(iv);
        },60000);
      });
    }
    // share tracking
    document.querySelectorAll('a[href*="wa.me"],a[href*="facebook.com/sharer"]').forEach(function(a){
      a.addEventListener('click',function(){
        var t=today();
        if(p.lastShare!==t){p.lastShare=t;p.shares=(p.shares||0)+1;save(p);window.TapPlayProfile.addPoints(15,'shared with friends');}
      });
    });
  });
})();
