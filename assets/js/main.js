(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var W=40,H=35,D=12,ITEMS=[['A5 notebook',21,15,1.5,0.3],['A4 folder',31,23,2,0.6],['13 inch laptop',31,22,2,0.7],['15 inch laptop',36,25,2.5,1],['Water bottle',8,25,8,0.6],['Packed lunch',20,8,15,2],['Light jumper',25,20,8,3],['Small umbrella',8,25,8,0.5]];
function cp(){$('cp-wv').textContent=W+' cm';$('cp-hv').textContent=H+' cm';$('cp-dv').textContent=D+' cm';var dd=Math.max(D,3),v=Math.round(W*H*dd*0.85/1000);$('cp-l').textContent=v;
 var s=150/Math.max(W,H),bw=W*s,bh=H*s,x=(220-bw)/2,y=200-bh,tp=bw*0.08;$('cp-bd').setAttribute('d','M'+(x).toFixed(0)+' '+y.toFixed(0)+'h'+bw.toFixed(0)+'l-'+tp.toFixed(0)+' '+bh.toFixed(0)+'h-'+(bw-2*tp).toFixed(0)+'z');
 $('cp-hd').setAttribute('d','M'+(x+bw*0.28).toFixed(0)+' '+y.toFixed(0)+'c0-'+(40).toFixed(0)+' '+(bw*0.44).toFixed(0)+'-40 '+(bw*0.44).toFixed(0)+' 0');
 var used=0,html=ITEMS.map(function(it){var fits=it[1]<=W-2&&it[2]<=H+6&&it[3]<=Math.max(dd,2)+1;if(fits)used+=it[4];return '<li class="'+(fits?'ok':'no')+'">'+it[0]+'</li>';}).join('');$('cp-f').innerHTML=html;
 var fr=Math.min(1,used/Math.max(v,1));$('cp-fl').setAttribute('d','M'+(x+tp*(1-fr)).toFixed(0)+' '+(200-bh*fr).toFixed(0)+'h'+(bw-2*tp*(1-fr)).toFixed(0)+'L'+(x+bw-tp).toFixed(0)+' 200H'+(x+tp).toFixed(0)+'z');}
if($('cp-l')){['w','h','d'].forEach(function(k){$('cp-'+k).addEventListener('input',function(){if(k==='w')W=+this.value;if(k==='h')H=+this.value;if(k==='d')D=+this.value;cp();});});cp();}
function chips(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var U='work',C='dry',M={canvas:['Heavy cotton canvas','linear-gradient(135deg,#E7DFCF,#D3C7AF)','Tough, washable and relaxed. It softens with every use.','Spot clean or cold wash; air dry and reshape.'],leather:['Full-grain leather','linear-gradient(135deg,#8B5A35,#6B4226)','Smart, structured and ages into a rich patina.','Wipe, condition every few months, keep dry.'],nylon:['Recycled nylon','linear-gradient(135deg,#3E4A3A,#5F7A4E)','Very light, folds small and shrugs off rain.','Wipe clean; hand wash with mild soap.'],straw:['Woven straw','linear-gradient(135deg,#E8D3A2,#C9A869)','Airy and light, the classic summer carry.','Keep dry; brush gently and steam to reshape.'],waxed:['Waxed canvas','linear-gradient(135deg,#5A5A48,#3A3A2E)','Canvas with a water-resistant wax finish.','Wipe with cold water; re-wax yearly.'],satin:['Satin or velvet','linear-gradient(135deg,#2A2A2A,#4A3F52)','A soft sheen for evenings and occasions.','Spot clean only; store in a dust bag.']};
var PICK={work:{dry:'leather',wet:'waxed',hot:'canvas'},market:{dry:'canvas',wet:'nylon',hot:'straw'},beach:{dry:'straw',wet:'nylon',hot:'straw'},travel:{dry:'nylon',wet:'nylon',hot:'canvas'},evening:{dry:'satin',wet:'leather',hot:'satin'}};
function mt(){var k=PICK[U][C],m=M[k];$('mt-sw').style.background=m[1];$('mt-t').textContent=m[0];$('mt-d').textContent=m[2];var alt=Object.keys(M).filter(function(x){return x!==k;})[(U.length+C.length)%5];
 $('mt-l').innerHTML='<dt>Care</dt><dd>'+m[3]+'</dd><dt>Also good</dt><dd>'+M[alt][0]+'</dd><dt>Tip</dt><dd>'+(C==='wet'?'Choose a zip top to keep the inside dry.':C==='hot'?'Light colours stay cooler in strong sun.':'An inner pocket keeps small things tidy.')+'</dd>';}
if($('mt-t')){chips('mt-u',function(v){U=v;},mt);chips('mt-c',function(v){C=v;},mt);mt();}
})();
