// スプリットテキスト
document.querySelectorAll('.split').forEach(function(el){
  var d=0,base=parseFloat(el.dataset.delay||0);
  (function walk(n){[].slice.call(n.childNodes).forEach(function(c){
    if(c.nodeType===3){var f=document.createDocumentFragment();
      c.textContent.split('').forEach(function(t){var s=document.createElement('span');s.className='ch';s.textContent=t;s.style.animationDelay=(base+d*0.06)+'s';d++;f.appendChild(s)});
      n.replaceChild(f,c)}else if(c.nodeType===1&&c.tagName!=='BR'){walk(c)}})})(el);
});
// スクロールで表示+カウントアップ
function countUp(el){var to=+el.dataset.to,t0=null,dur=1600;
  function step(t){t0=t0||t;var p=Math.min((t-t0)/dur,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString();if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
  e.target.classList.add('on');e.target.querySelectorAll('[data-to]').forEach(countUp);io.unobserve(e.target)})},{threshold:.2});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
