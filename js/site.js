(function(){
var BP=768;
var btn=document.querySelector('.menu-toggle');
var nav=document.getElementById('navlinks');
var de=document.documentElement;
function isMobile(){return window.matchMedia('(max-width:'+BP+'px)').matches;}
function closeAll(){
  if(nav){nav.classList.remove('open');}
  if(btn){btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');}
  de.style.overflow='';
  var os=document.querySelectorAll('.navlinks>li.open');
  for(var i=0;i<os.length;i++){os[i].classList.remove('open');var b=os[i].querySelector('button');if(b){b.setAttribute('aria-expanded','false');}}
}
if(btn&&nav){
  btn.addEventListener('click',function(){
    var open=!nav.classList.contains('open');
    if(open){nav.classList.add('open');btn.setAttribute('aria-expanded','true');btn.setAttribute('aria-label','Close menu');de.style.overflow='hidden';}
    else{closeAll();}
  });
}
var dds=document.querySelectorAll('.navlinks>li>button');
for(var i=0;i<dds.length;i++){
  dds[i].addEventListener('click',function(e){
    var li=this.parentNode;var was=li.classList.contains('open');
    var os=document.querySelectorAll('.navlinks>li.open');
    for(var j=0;j<os.length;j++){os[j].classList.remove('open');var bb=os[j].querySelector('button');if(bb){bb.setAttribute('aria-expanded','false');}}
    if(!was){li.classList.add('open');this.setAttribute('aria-expanded','true');}
    e.stopPropagation();
  });
}
document.addEventListener('click',function(e){
  if(!isMobile()&&!e.target.closest('.navlinks')){
    var os=document.querySelectorAll('.navlinks>li.open');
    for(var j=0;j<os.length;j++){os[j].classList.remove('open');var bb=os[j].querySelector('button');if(bb){bb.setAttribute('aria-expanded','false');}}
  }
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();}});
window.addEventListener('resize',function(){if(!isMobile()){closeAll();}});
})();
