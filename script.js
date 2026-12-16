(function(){
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav=document.getElementById('nav');
  function sc(){nav.classList.toggle('scrolled',window.scrollY>12)}sc();window.addEventListener('scroll',sc,{passive:true});
  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!still){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});items.forEach(function(x){io.observe(x)})}
  else{items.forEach(function(x){x.classList.add('in')})}
  /* active nav link */
  var links=[].slice.call(document.querySelectorAll('#links a'));
  var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
  function spy(){var y=window.scrollY+140,cur=0;secs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i});
    if(window.innerHeight+window.scrollY>=document.body.scrollHeight-4)cur=secs.length-1;
    links.forEach(function(a,i){a.classList.toggle('on',i===cur)})}
  spy();window.addEventListener('scroll',spy,{passive:true});
  document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
  /* contact form opens the visitor's mail app */
  document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();var f=e.target;
    var body='From: '+f.name.value+' ('+f.email.value+')\n\n'+f.msg.value;
    location.href='mailto:kratikavarshney976@gmail.com?subject='+encodeURIComponent(f.subject.value||('Portfolio message from '+f.name.value))+'&body='+encodeURIComponent(body)});
})();
