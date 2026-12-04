(function(){
var d=document.documentElement;
var tg=document.getElementById('tgl');tg.onclick=function(){var l=d.getAttribute('data-mode')==='light';d.setAttribute('data-mode',l?'dark':'light');tg.textContent=l?'☀️':'🌑';tg.setAttribute('aria-label',l?'Switch to light theme':'Switch to dark theme')};

var fb=document.querySelectorAll('.filters button'),ps=document.querySelectorAll('.proj');

fb.forEach(function(b){b.onclick=function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var f=b.dataset.f;ps.forEach(function(p){p.hidden=!(f==='all'||p.dataset.cat.split(' ').indexOf(f)>-1)})}});
var cb=document.getElementById('copy'),em='govind16kr@gmail.com';

cb.onclick=function(){
 function ok(){cb.textContent='Copied';setTimeout(function(){cb.textContent='Copy email'},1800)}
 function fallback(){try{var a=document.createElement('textarea');a.value=em;document.body.appendChild(a);a.select();document.execCommand('copy');document.body.removeChild(a);ok()}catch(e){cb.textContent='Select the email above'}}
 try{navigator.clipboard.writeText(em).then(ok,fallback)}catch(e){fallback()}
};
})();

document.querySelectorAll('.more-btn').forEach(function(b){b.onclick=function(){var p=document.getElementById(b.getAttribute('aria-controls')),o=b.getAttribute('aria-expanded')==='true';p.hidden=o;b.setAttribute('aria-expanded',String(!o));b.textContent=o?'Show details':'Hide details'}});

// Click anywhere on a project card (image or text) to show or hide its details.
// Links and the button keep their own behavior.
document.querySelectorAll('.proj').forEach(function(card){
  card.addEventListener('click',function(e){
    if(e.target.closest('a')||e.target.closest('.more-btn'))return;
    if(window.getSelection&&String(window.getSelection()).length)return;
    card.querySelector('.more-btn').click();
  });
});
