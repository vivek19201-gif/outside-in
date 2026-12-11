
(function(){
  // progress bar
  var bar=document.getElementById('progress');
  function prog(){var h=document.documentElement;var p=h.scrollTop/(h.scrollHeight-h.clientHeight);bar.style.width=(Math.max(0,Math.min(1,p))*100)+'%';}
  window.addEventListener('scroll',prog,{passive:true});prog();

  // reveal
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12});
    els.forEach(function(el){io.observe(el)});
  } else { els.forEach(function(el){el.classList.add('in')}); }

  // toggle
  document.querySelectorAll('.toggle button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.toggle button').forEach(function(x){x.classList.remove('on')});
      document.querySelectorAll('.panel').forEach(function(x){x.classList.remove('on')});
      b.classList.add('on');document.getElementById(b.dataset.p).classList.add('on');
    });
  });

  // levers
  var L=[
    {g:'Grow higher-margin revenue',items:[
      ['Repeat buying in the H&B&Me app','+5 to 8% on £249m digital sales at about 59% gross margin, after incentives',4,7],
      ['Retail media for brand partners','0.5 to 1% of revenue at about 80% margin',4,8],
      ['Franchise partner playbook','Higher sell-through with partners in the Middle East and Asia',1,3]]},
    {g:'Cut the cost to serve',eff:true,items:[
      ['AI forecasting and replenishment','1 to 1.5% of about £401m cost of goods, from fewer markdowns and write-offs',4,6],
      ['GenAI service assistant','25 to 40% of order, refund and delivery contacts resolved without an agent',1,2],
      ['Staffing from footfall data','1 to 2% better store labour productivity',2,4]]}
  ];
  var max=8, box=document.getElementById('levers'), html=''; if(box){
  L.forEach(function(grp){
    html+='<div class="grouplab">'+grp.g+'</div>';
    grp.items.forEach(function(it){
      html+='<div class="lever'+(grp.eff?' eff':'')+'"><div class="name">'+it[0]+'<small>'+it[1]+'</small></div>'+
        '<div class="track"><div class="range" data-l="'+(it[2]/max*100)+'" data-w="'+((it[3]-it[2])/max*100)+'" style="left:'+(it[2]/max*100)+'%"></div></div>'+
        '<div class="val">£'+it[2]+'–'+it[3]+'m</div></div>';
    });
  });
  box.innerHTML=html;
  var lio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll('.range').forEach(function(r){r.style.width=Math.max(4,parseFloat(r.dataset.w))+'%';});lio.unobserve(e.target);}})},{threshold:.2});
  lio.observe(box);
  }

  // matrix
  var U=[
    ['A','GenAI service assistant for orders, refunds and deliveries',4.6,3.2,true],
    ['B','Personalised replenishment nudges in the app',4.0,4.2,true],
    ['C','Product-advice copilot for store staff in Cerebro',3.8,3.4,true],
    ['D','AI demand forecasting and replenishment',2.8,4.6,false],
    ['E','Promotion and price optimisation',2.0,4.3,false],
    ['F','Retail media audience targeting for brands',2.6,4.0,false],
    ['G','Store staffing from AI footfall data',3.0,3.0,false],
    ['H','Insight dashboard for franchise partners',4.2,2.2,false]
  ];
  var svg=document.getElementById('matrix'); if(svg){ var W=520,H=420, m={l:56,r:20,t:24,b:52};
  var pw=W-m.l-m.r, ph=H-m.t-m.b;
  function X(v){return m.l+(v-1)/4*pw} function Y(v){return m.t+ph-(v-1)/4*ph}
  var s='';
  s+='<rect x="'+X(3)+'" y="'+m.t+'" width="'+(pw/2)+'" height="'+(ph/2)+'" fill="#F2F2FD"/>';
  s+='<text x="'+(X(5)-8)+'" y="'+(m.t+18)+'" text-anchor="end" font-size="12" font-weight="800" fill="#0400D4" letter-spacing="1">DO FIRST</text>';
  s+='<line x1="'+m.l+'" y1="'+(m.t+ph)+'" x2="'+(m.l+pw)+'" y2="'+(m.t+ph)+'" stroke="#282D35" stroke-width="1.2"/>';
  s+='<line x1="'+m.l+'" y1="'+m.t+'" x2="'+m.l+'" y2="'+(m.t+ph)+'" stroke="#282D35" stroke-width="1.2"/>';
  s+='<line x1="'+X(3)+'" y1="'+m.t+'" x2="'+X(3)+'" y2="'+(m.t+ph)+'" stroke="#E3E2EE" stroke-dasharray="4 4"/>';
  s+='<line x1="'+m.l+'" y1="'+Y(3)+'" x2="'+(m.l+pw)+'" y2="'+Y(3)+'" stroke="#E3E2EE" stroke-dasharray="4 4"/>';
  s+='<text x="'+(m.l+pw/2)+'" y="'+(H-14)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#5E6472">EASE OF DELIVERY  →</text>';
  s+='<text transform="translate(18,'+(m.t+ph/2)+') rotate(-90)" text-anchor="middle" font-size="12" font-weight="700" fill="#5E6472">VALUE  →</text>';
  U.forEach(function(u){
    var cx=X(u[2]),cy=Y(u[3]);
    s+='<g class="pt"><title>'+u[1]+'</title><circle cx="'+cx+'" cy="'+cy+'" r="15" fill="'+(u[4]?'#0400D4':'#8C8FA8')+'"'+(u[4]?' stroke="#23FCF0" stroke-width="3"':'')+'/>'+
       '<text x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">'+u[0]+'</text></g>';
  });
  svg.innerHTML=s;
  document.getElementById('mxlist').innerHTML=U.map(function(u){return '<div><span class="dotk'+(u[4]?' top':'')+'">'+u[0]+'</span><span>'+u[1]+'</span></div>'}).join(''); }

  // modal
  var map=document.getElementById('map');
  function open(){map.classList.add('on')} function close(){map.classList.remove('on')}
  var o1=document.getElementById('openMap'); if(o1)o1.addEventListener('click',open);
  var o2=document.getElementById('openMap2'); if(o2)o2.addEventListener('click',open);
  document.getElementById('closeMap').addEventListener('click',close);
  map.addEventListener('click',function(e){if(e.target===map)close()});
  map.querySelectorAll('a.go').forEach(function(a){a.addEventListener('click',close)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();

(function(){var m=document.querySelector('.menu'),a=document.querySelector('.menu a.active');if(m&&a&&m.scrollWidth>m.clientWidth){m.scrollLeft=a.offsetLeft-24;}})();
