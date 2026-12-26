// 사이트 동작: 좁은 화면 메뉴, 강의 목차(과목·챕터)와 강의 창, 검색 창, 오른쪽 목차, 읽은 정도 막대, 맨 위로,
// 강의 글 강의 장 접기(펼친 상태로 시작, 모두 접기·펼치기), 표 가로 스크롤, 코드 색과 복사 버튼
// 왼쪽 목차 그리기: 모든 화면이 이 파일의 코드 하나로 목차를 그린다. 화면마다 코드를 넣어 두면 다시 올리지 않은 화면의 목차가 옛 모양으로 남는다.
// 새 화면은 목차 바로 뒤에서 이 파일을 불러 목차를 먼저 그리고, 나머지 동작은 문서를 다 읽은 뒤에 시작한다
// 과목 이름 앞에 「과목 A.」를 붙인다. 과목이 하나라 알파벳이 없는 과정도 A로 적는다
// 목차의 자리: 과정마다 [이름, 「단계별」의 단계 제목, 「분야별」의 묶음 제목, 「분야별」의 이름 아래 한 줄]을 배우는 순서대로 적는다.
// 아직 강의를 공개하지 않은 과정의 자리도 적는다. 아래 SHOW_PENDING에 적으면 「비공개」로 보이고, 적지 않으면 강의를 하나라도 공개한 뒤에 나온다. 번호는 보이는 과정만 센다.
// 아래 한 줄은 강의 하나의 이름이 아니라 과정 전체를 나타내는 넓은 말이다. 한 줄로 묶은 과정(Claude, Python, Swift)은 공개한 마지막 단계의 말을 쓴다
var PLACE=[
  ['AI Native','AI와 시작하기','클로드와 분석·설계','개발자의 성장, 컴퓨터의 원리'],
  ['Claude Basics','AI와 시작하기','클로드와 분석·설계'],
  ['Claude Developer','AI와 시작하기','클로드와 분석·설계'],
  ['Python Basics','프로그래밍','클로드와 구현'],
  ['Python Developer','프로그래밍','클로드와 구현'],
  ['Python Engineer','프로그래밍','클로드와 구현','데스크톱 앱, 네트워크, 웹 서버'],
  ['Swift Basics','프로그래밍','클로드와 구현','기초 문법, 알고리즘'],
  ['Swift Developer','프로그래밍','클로드와 구현','맥 앱, 아이폰 앱'],
  ['Swift Engineer','프로그래밍','클로드와 구현','맥 앱, 아이폰 앱, 앱 배포'],
  ['DB','프로그래밍','클로드와 구현','테이블 설계, 데이터 조회'],
  ['Deep Learning','AI 개발','클로드와 구현','컴퓨터 비전, 자연어 처리'],
  ['Claude Engineer','AI 개발','클로드와 분석·설계','업무 자동화, 디자인, 앱 개발'],
  ['Testing & Security','테스트와 운영','클로드와 검증','테스트 자동화, 보안 점검'],
  ['Cloud Engineer','테스트와 운영','클로드와 구현','AWS 서버, 자동 배포'],
  ['IoT Engineer','테스트와 운영','클로드와 구현','ESP32, 라즈베리 파이'],
  ['C#','다른 언어와 로봇','클로드와 구현','윈도우 앱, 네트워크 통신'],
  ['C','다른 언어와 로봇','클로드와 구현','메모리 구조, 자료구조'],
  ['ROS2','다른 언어와 로봇','클로드와 구현','로봇 제어, 자율주행']
];
// 공개한 강의가 없는 과정은 목차에 넣지 않는다. 여기 적은 과정만 「비공개」로 보인다
// 게시 프로그램이 이 목록을 읽어, 공통 부분을 올릴 때 그 과정의 이름과 챕터를 목차 데이터에 넣는다(요구 사항 54)
var SHOW_PENDING=['Swift Basics','Swift Developer','Swift Engineer','DB','Testing & Security','Cloud Engineer','IoT Engineer','ROS2'];
// 강의 목록에 아직 없어 이름만 보이는 과정과 그 아이콘. 누르는 주소와 챕터가 없다. 강의 목록에 같은 이름의 과정이 생겨 공개되면 그 과정이 대신 보인다
var NAME_ONLY={'DB':'database'};
// 「더 보기」의 줄을 그리는 함수와, 줄을 넣을 자리. 자리는 startSite가 「더 보기」를 만들 때 정한다
var menuHost=null,fillMenu=function(){};
function placeOf(name){for(var i=0;i<PLACE.length;i++)if(PLACE[i][0]===name)return i;return -1;}
// 목차 데이터의 과정을 위의 순서로 놓고 번호를 매긴다. 표에 없는 과정은 그 뒤에, 「개발 환경」은 맨 뒤에 둔다
function arrange(d){
  if(!d||!d.topics)return d;
  SHOW_PENDING.forEach(function(name){
    var like=d.topics.filter(function(t){return t.icon;})[0];
    if(!NAME_ONLY[name]||!like||d.topics.some(function(t){return t.name===name;}))return;
    d.topics.push({name:name,label:name,nameOnly:true,pending:true,count:0,groups:[],tree:[],color:'#4a6fa5',icon:like.icon.map(function(src,i){
      return src.replace(/\/assets\/img\/.*$/,'/assets/img/'+['topics','topics-ink','topics-claude'][i]+'/'+NAME_ONLY[name]+'.svg');})});
  });
  function rank(t){var i=placeOf(t.name);return t.apart?2000:i<0?1000:i;}
  var n=0,ts=d.topics.filter(function(t){return !t.pending||SHOW_PENDING.indexOf(t.name)>=0;}).map(function(t,i){return {t:t,i:i};})
    .sort(function(a,b){return rank(a.t)-rank(b.t)||a.i-b.i;}).map(function(x){return x.t;});
  ts.forEach(function(t){if(!t.apart&&!t.external&&(t.url||t.nameOnly))t.label=(++n)+'. '+t.name;});
  d.topics=ts;return d;
}
function subjectName(v,n){return /^[A-Z]\. /.test(v)?'과목 '+v:v&&n===1?'과목 A. '+v:v;}
(function(){
/* 목차 데이터(nav.json)로 과목 목록, 「더 보기」의 줄, 탭의 수를 그린다. 저장해 둔 데이터로 먼저 그리고, 받은 데이터가 다르면 다시 그린다 */
var old=document.getElementById('nav-tree'),brand=document.querySelector('.sidebar .brand');if(!old||!brand)return;
// 전에 올린 화면에는 옛 그리기 코드가 들어 있고, 그 코드는 데이터를 받은 뒤 목차를 한 번 더 그린다.
// 목록을 새 요소로 바꿔 두면 옛 코드는 화면에서 빠진 목록에 그리므로 목차는 이 코드가 그린 것만 남는다.
var ul=old.cloneNode(true);old.replaceWith(ul);
var head=ul.previousElementSibling,side=ul.closest('.side-nav');
if(side)side.setAttribute('aria-label','교육 과정');
// 위쪽 메뉴(홈, 전체 등)는 스크롤 상자 밖에 둔다. 전에 올린 화면에는 상자 안에 들어 있으므로 여기서 옮긴다(요구 사항 23)
var menu=side&&side.querySelector('.nav-grid');if(menu)side.before(menu);
// 「준비」 화면은 없앴다. 전에 올린 화면에 들어 있는 칸은 여기서 뺀다(요구 사항 42)
var oldPrep=document.querySelector('.nav-cell[data-nav-count="prep"]');if(oldPrep)oldPrep.remove();
// 수업 관리와 수업 일정은 「더 보기」로 옮겼다. 전에 올린 화면에 들어 있는 묶음은 여기서 뺀다(요구 사항 59)
var oldGroups=document.getElementById('nav-groups');if(oldGroups)oldGroups.remove();
// 목차 보기: 「단계별」은 배우는 순서대로 번호를 붙인 과정, 「분야별」은 Claude, Python처럼 같은 분야의 과정을 한 줄로 묶은 것이다.
// 고른 보기는 이 브라우저에 기억한다. 두 단추는 스크롤 상자 밖에 두어 목차를 굴려도 제자리에 있다(요구 사항 40).
// 화면마다 들어 있는 제목 「교육 과정」은 단계 제목과 겹치므로 뺀다(사용자가 2026-12-24에 정함)
var view='subject',shown=null;try{if(localStorage.getItem('site-nav-view')==='order')view='order';}catch(e){}
if(side&&head&&head.className==='nav-label'){
  var bar=document.createElement('div');bar.className='view-row';side.before(bar);head.remove();
  var pick=document.createElement('div');pick.className='view-pick';pick.setAttribute('role','group');pick.setAttribute('aria-label','교육 과정 보기');bar.appendChild(pick);
  [['order','단계별'],['subject','분야별']].forEach(function(v){
    var b=document.createElement('button');b.type='button';b.textContent=v[1];b.setAttribute('aria-pressed',String(view===v[0]));
    b.addEventListener('click',function(){
      view=v[0];try{localStorage.setItem('site-nav-view',view);}catch(e){}
      [].forEach.call(pick.children,function(x){x.setAttribute('aria-pressed',String(x===b));});
      if(shown)render(shown);
    });
    pick.appendChild(b);
  });
}
// 사이트를 새로 올린 뒤 10분까지는 브라우저가 저장해 둔 옛 스타일을 쓸 수 있다. site.css의 --nav-look이 이 값과 다르면 새로 받아 바꾼다
var LOOK='55';
if(getComputedStyle(document.documentElement).getPropertyValue('--nav-look').trim()!==LOOK)
  document.querySelectorAll('link[rel="stylesheet"][href*="/assets/css/site.css"],link[rel="stylesheet"][href*="/assets/css/course.css"]').forEach(function(l){
    var n=l.cloneNode();n.href=l.href.replace(/\?.*$/,'')+'?v=nav'+LOOK;n.onload=function(){l.remove();measureBar();};n.onerror=function(){n.remove();};l.after(n);
  });
// 접은 목차(넓은 화면에서 html.side-closed): 분야별 버튼만 남는다(요구 사항 41)
var wide=matchMedia('(min-width: 1101px)');
function folded(){return wide.matches&&document.documentElement.classList.contains('side-closed');}
// 스크롤 막대가 자리를 차지하는 컴퓨터와 그렇지 않은 컴퓨터에서 줄의 오른쪽 끝을 같게 한다(막대와 여백을 더해 15px)
function measureBar(){if(side&&!folded())side.style.setProperty('--bar',(side.offsetWidth-side.clientWidth)+'px');}
measureBar();
var KEY='site-nav-data',NAV_URL=brand.getAttribute('href').replace(/[?#].*$/,'').replace(/\/?$/,'/')+'nav.json';
var CHEV='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var EXT='<svg class="ext-icon" viewBox="0 0 24 24" width="14" height="14" aria-label="새 탭"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function esc(v){return String(v).replace(/[&<>"]/g,function(c){return c==='&'?'&amp;':c==='<'?'&lt;':c==='>'?'&gt;':'&quot;';});}
function icon(t){return t.icon?'<img class="tree-icon img-main" src="'+esc(t.icon[0])+'" alt=""><img class="tree-icon img-ink" src="'+esc(t.icon[1])+'" alt="" loading="lazy"><img class="tree-icon img-claude" src="'+esc(t.icon[2])+'" alt="" loading="lazy">':'<i class="dot"></i>';}
var LOCK='<svg class="lock-icon" viewBox="0 0 24 24" width="13" height="13" aria-label="비밀번호 필요" role="img"><rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
// 주소로 찾은 공개 강의. 「환경 설정」 자리의 강의가 아직 공개되지 않았으면 null이다(요구 사항 36)
var topics=[];
function lecAt(url){var found=null;topics.forEach(function(t){(t.tree||[]).forEach(function(u){u.lecs.forEach(function(l){if(l.u&&l.u===url)found=l;});});});return found;}
function item(t){
  var li=document.createElement('li');li.style.setProperty('--c',t.color);
  if(t.external){li.className='tree-item ext';li.innerHTML='<div class="tree-row"><a class="tree-link" href="'+esc(t.url)+'" target="_blank" rel="noopener" title="'+esc(t.label)+' 강의를 티스토리에서 엽니다">'+icon(t)+'<span class="tree-name">'+esc(t.label)+'</span>'+EXT+'</a></div>';}
  else{
    li.className='tree-item';
    if(t.pending)li.setAttribute('data-outline','true');
    var link=!t.url?'<span class="tree-link" aria-disabled="true"':'<a class="tree-link" href="'+esc(t.url)+'"';
    var toggle=t.units&&t.url?'<a class="tree-toggle" href="'+esc(t.url)+'" tabindex="-1" aria-hidden="true" title="'+esc(t.name)+' 챕터와 강의 보기">'+CHEV+'</a>':'';
    li.innerHTML='<div class="tree-row">'+link+' title="'+esc(t.label)+'">'+icon(t)+'<span class="tree-name">'+esc(t.label)+'</span><span class="count">'+(t.pending?'비공개':esc(t.count))+'</span>'+(!t.url?'</span>':'</a>')+toggle+'</div>';
  }
  return li;
}
function pathOf(u){try{return new URL(u,location.href).pathname;}catch(e){return '';}}
function isHere(l){return !!l.u&&pathOf(l.u)===location.pathname;}
// 줄 하나의 내용: 이름, 주소(urls), 강의 수, 과목(parts). 과목마다 이름과 챕터의 묶음(groups)이 있다
function partsOf(t,step){
  var tree=t.tree||[],gs=(t.groups||[]).length?t.groups:[{name:''}];
  return gs.map(function(g){return {name:subjectName(g.name,gs.length),step:step||'',url:t.url,groups:[{name:'',units:g.id?tree.filter(function(u){return u.group===g.id;}):tree}]};});
}
function rowOf(t){return {slugs:[t.slug],place:PLACE[placeOf(t.name)]||[],urls:t.url?[t.url]:[],url:t.url,label:t.label,name:t.name||t.label,color:t.color,icon:t.icon,count:t.count,apart:t.apart,parts:partsOf(t)};}
// 이름이 「Claude Basics」, 「Claude Developer」처럼 앞말이 같고 뒷말이 단계인 과정은 앞말 하나의 줄로 묶는다
var STEP=/^(.+) (Basics|Developer|Engineer)$/;
function family(t){var m=!t.apart&&STEP.exec(t.name||'');return m?{name:m[1],step:m[2]}:null;}
function subjectRows(ts){
  var size={},made={},out=[];
  ts.forEach(function(t){var f=family(t);if(f)size[f.name]=(size[f.name]||0)+1;});
  ts.forEach(function(t){
    var r=rowOf(t),f=family(t);r.label=r.name;
    if(!f||size[f.name]<2){out.push(r);return;}
    r.parts=partsOf(t,f.step);
    var m=made[f.name];
    if(!m){r.label=r.name=f.name;made[f.name]=r;out.push(r);return;}
    m.slugs=m.slugs.concat(r.slugs);m.make=r.place[3];m.urls=m.urls.concat(r.urls);m.count+=r.count;m.parts=m.parts.concat(r.parts);
  });
  // 같은 묶음의 과정을 한 제목 아래에 모은다. 묶음의 순서는 처음 나오는 순서다
  var order=[];
  out.forEach(function(r){var f=r.apart?'':r.place[2];if(f&&order.indexOf(f)<0)order.push(f);});
  function at(r){var i=order.indexOf(r.place[2]);return r.apart?99:i<0?98:i;}
  return out.map(function(r,i){return {r:r,i:i};}).sort(function(a,b){return at(a.r)-at(b.r)||a.i-b.i;}).map(function(x){return x.r;});
}
function each(p,f){p.groups.forEach(function(g){g.units.forEach(function(u){u.lecs.forEach(f);});});}
function partHere(p){var on=false;each(p,function(l){if(isHere(l))on=true;});return on;}
// 과목, 챕터, 강의의 목록. 넓은 화면의 오른쪽 창과 좁은 화면의 메뉴가 이 함수 하나로 같은 목록을 그린다
function unitItem(u,base){
  var li=document.createElement('li'),on=u.lecs.some(isHere);
  li.className='tree-item unit'+(on?' open nav-here':'');
  var name='<span class="unit-code">'+esc(u.code)+'</span><span class="unit-name">'+esc(u.name)+'</span>';
  if(!u.lecs.length){li.innerHTML='<a class="unit-heading" href="'+esc(base+'#unit-'+String(u.id||u.code).toLowerCase())+'">'+name+'<span class="count">비공개</span></a>';return li;}
  var html='';
  function add(l,code){
    var in_='<span class="lec-code">'+esc(code)+'</span><span class="lec-name">'+esc(l.t)+'</span>',tip=(l.n==null?'':l.n+'강. ')+l.t;
    html+='<li>'+(l.u?'<a class="lec-link'+(isHere(l)?' current" aria-current="page':'')+'" href="'+esc(l.u)+'" title="'+esc(tip+(l.l?' (비밀번호 필요)':''))+'">'+in_+(l.l?LOCK:'')+'</a>'
      :'<span class="lec-link" aria-disabled="true" title="'+esc(tip+' · 비공개')+'">'+in_+'</span>')+'</li>';
  }
  u.lecs.forEach(function(l){
    // 「환경 설정」 자리의 강의는 그 강의의 바로 앞에, 번호 칸에 「설정」을 적은 줄로 놓는다. 같은 챕터에 이미 있는 강의는 두 번 놓지 않는다(요구 사항 36)
    (l.s||[]).forEach(function(g){
      if(u.lecs.some(function(x){return x.u&&x.u===g.u;}))return;
      var to=lecAt(g.u);add({t:to?to.t:g.t,u:to&&to.u,l:to&&to.l},'설정');
    });
    add(l,l.n==null?'':l.n+'강');
  });
  li.innerHTML='<button class="unit-btn" type="button" title="'+esc(u.code+'. '+u.name)+'" aria-expanded="'+on+'">'+name+CHEV+'</button><ul class="tree-sub lec-list'+(u.lecs.some(function(l){return Number(l.n)>=100;})?' n3':'')+'">'+html+'</ul>';
  return li;
}
function fillList(list,r){
  var step='';list.textContent='';
  r.parts.forEach(function(p){
    if(p.step&&p.step!==step){step=p.step;list.insertAdjacentHTML('beforeend','<li class="casc-step"><a href="'+esc(p.url)+'"><b>'+esc(step)+'</b><span>과정 안내 ›</span></a></li>');}
    var box=list;
    if(p.name){
      var li=document.createElement('li'),on=partHere(p),made=0;each(p,function(l){if(l.u)made++;});
      li.className='tree-item casc-part'+(on?' open':'');
      li.innerHTML='<button class="unit-btn" type="button" title="'+esc(p.name)+'" aria-expanded="'+on+'"><span class="unit-name">'+esc(p.name)+'</span><span class="count">'+(made||'비공개')+'</span>'+CHEV+'</button><ul class="tree-sub lec-list casc-chapters"></ul>';
      list.appendChild(li);box=li.lastChild;
    }
    p.groups.forEach(function(g){
      if(g.name)box.insertAdjacentHTML('beforeend','<li class="casc-sub">'+esc(g.name)+'</li>');
      g.units.forEach(function(u){box.appendChild(unitItem(u,p.url));});
    });
  });
}
// 목차의 줄: 넓은 화면에서는 마우스를 올리면 오른쪽 창이 열리고 누르면 과정 화면으로 간다. 좁은 화면에서는 이름이 과정 화면으로 가고 꺽쇠가 아래로 펼친다
function rowItem(r){
  var li=document.createElement('li'),here=r.parts.some(partHere),page=r.urls.some(function(u){return pathOf(u)===location.pathname;});
  var open=here||r.slugs.indexOf(ul.getAttribute('data-open'))>=0,has=r.parts.some(function(p){return p.groups.some(function(g){return g.units.length;});});
  // 과정 여럿을 묶은 줄은 지금 보는 과정으로, 없으면 첫 과정으로 간다. 창에서 단계를 고르면 그 과정으로 바뀐다
  var mine=r.parts.filter(partHere)[0],home=r.urls.filter(function(u){return pathOf(u)===location.pathname;})[0]||(r.urls.length>1&&mine&&mine.url)||r.url;
  var make=!folded()&&view==='subject'&&(r.make||r.place[3]);
  li.className='tree-item subject'+(open?' open nav-here':'');
  if(r.color)li.style.setProperty('--c',r.color);
  li.innerHTML='<div class="tree-row subject-part">'+(home?'<a class="tree-link'+(here||page?' current':'')+'" href="'+esc(home)+'"':'<span class="tree-link" aria-disabled="true"')+' title="'+esc(r.label)+'"'+(page?' aria-current="page"':'')+'>'+icon(r)
    +(make?'<span class="tree-text"><span class="tree-name">'+esc(r.label)+'</span><span class="tree-make">'+esc(make)+'</span></span>':'<span class="tree-name">'+esc(r.label)+'</span>')+'<span class="count">'+(r.count||'비공개')+'</span>'+(home?'</a>':'</span>')
    +(has?'<button class="tree-toggle" type="button" aria-label="'+esc(r.name)+(open?' 접기':' 펼치기')+'" aria-expanded="'+open+'">'+CHEV+'</button>':'')+'</div>';
  if(!has)return li;
  var list=document.createElement('ul');list.className='tree-sub subject-mobile';li.appendChild(list);
  li.courseRow=r;li.home=home;li.fillList=function(to,step){fillList(to,step?{parts:r.parts.filter(function(p){return p.step===step;}).map(function(p){return {name:p.name,url:p.url,groups:p.groups};})}:r);};
  // 좁은 화면의 목록은 펼칠 때 그린다. 접고 펴기는 아래에서 문서 전체로 받는 button.tree-toggle 누름이 맡는다
  function ready(){if(!list.firstChild)fillList(list,r);}
  if(open&&!wide.matches)ready();
  var btn=li.querySelector('.tree-toggle');btn.addEventListener('click',ready);
  // 과정 여럿을 묶은 줄은 과정 화면이 하나가 아니므로 이름을 눌러도 펼친다. 과정 화면으로 가는 길은 단계 제목에 있다
  if(r.urls.length>1)li.querySelector('.tree-link').addEventListener('click',function(e){if(!wide.matches&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();btn.click();}});
  return li;
}
// 「더 보기」의 줄: 인사이트와 공지의 구분(목차 데이터의 menu), 수업 관리와 수업 일정(groups). 화면의 이름과 주소는 데이터에서 오고 아이콘만 여기에서 정한다(요구 사항 42, 57, 58, 59).
// 아이콘은 Tabler Icons 3.19.0(MIT License, Copyright (c) 2020-2024 Paweł Kuna, https://tabler.io/icons)의 모양이거나 그 선에 맞춰 그린 것이다
var MENU_ICON={
  insight:'<path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.5 15a6 6 0 1 1 7 0c-.6 .5 -1 1.2 -1 2h-5c0 -.8 -.4 -1.5 -1 -2"/>',
  a:'<path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v13"/>',
  b:'<rect x="4" y="4" width="6" height="16" rx="1.5"/><rect x="14" y="4" width="6" height="10" rx="1.5"/>',
  c:'<path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 13h6"/><path d="M9 17h6"/>',
  d:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2"/>',
  video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3l-5 3z"/>',
  'class':'<path d="M9 11l3 3l8 -8"/><path d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9"/>',
  schedule:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/>'
};
function menuCell(id,title,url,locked,on){
  return '<a class="nav-cell'+(on?' current':'')+'" href="'+esc(url)+'" title="'+esc(title)+(locked?' (비밀번호 필요)':'')+'"'+(on?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(MENU_ICON[id]||'<circle cx="12" cy="12" r="3"/>')+'</svg><span>'+esc(title)+'</span>'+(locked?'<i class="nav-lock">'+LOCK+'</i>':'')+'</a>';
}
// 공지 글(/notice/c-2/)을 보고 있으면 그 글의 구분(/notice/c/) 줄에 표시한다.
// 인사이트 강의의 주소는 /insight/로 시작하지 않으므로, 목차 데이터가 그 줄에 적어 둔 강의의 주소(pages)와도 견준다
function inMenu(url,pages){
  var p=pathOf(url);
  return location.pathname===p||location.pathname.indexOf(p.replace(/\/$/,'-'))===0||(pages||[]).some(function(u){return pathOf(u)===location.pathname;});
}
fillMenu=function(){
  if(!menuHost||!shown)return;
  var links=menuHost.links,open=!!links.querySelector('.foot-group.open');
  links.querySelectorAll('.foot-added').forEach(function(x){x.remove();});
  var frag=document.createDocumentFragment();
  function add(html,cls){var box=document.createElement('div');box.className='foot-added'+(cls?' '+cls:'');box.innerHTML=html;frag.appendChild(box);return box;}
  (shown.menu||[]).forEach(function(m){add(menuCell(m.id,m.title,m.url,m.locked,inMenu(m.url,m.pages)));});
  (shown.groups||[]).forEach(function(g){
    var here=g.items.some(function(p){return pathOf(p.url)===location.pathname;}),locked=g.items.every(function(p){return p.locked;}),cell=menuCell(g.id,g.title,g.url,locked,here);
    if(g.items.length===1){add(cell);return;}
    // 화면이 여럿인 묶음은 이름이 첫 화면으로 가고, 화살표가 화면 이름을 펼친다. 접은 채로 시작한다(사용자 결정, 2026-12-15). 단추는 문서 전체에서 받는 .tree-toggle의 누름으로 움직인다
    add('<div class="tree-row">'+cell+'<button class="tree-toggle" type="button" aria-label="'+esc(g.title)+(open?' 접기':' 펼치기')+'" aria-expanded="'+open+'">'+CHEV+'</button></div><ul class="tree-sub lec-list">'+g.items.map(function(p){
      var on=pathOf(p.url)===location.pathname;
      return '<li><a class="lec-link'+(on?' current':'')+'" href="'+esc(p.url)+'" title="'+esc(p.title)+(p.locked?' (비밀번호 필요)':'')+'"'+(on?' aria-current="page"':'')+'><span class="lec-name">'+esc(p.title)+'</span></a></li>';
    }).join('')+'</ul>','tree-item foot-group'+(open?' open':''));
  });
  links.insertBefore(frag,menuHost.before);
  if(menuHost.notice)menuHost.notice.hidden=!!shown.menu;
  menuHost.mark();
};
function render(d){
  if(!d||!d.topics)return;
  arrange(d);
  topics=d.topics;
  shown=d;
  var frag=document.createDocumentFragment(),own=d.topics.filter(function(t){return !t.external&&(t.url||t.nameOnly);}),rest=d.topics.filter(function(t){return t.external||!(t.url||t.nameOnly);});
  var rows=folded()||view==='subject'?subjectRows(own):own.map(rowOf);
  var stage='';
  function title(name){var h=document.createElement('li');h.className='nav-label';h.textContent=name;frag.appendChild(h);}
  rows.forEach(function(r){
    var s=!folded()&&r.place[view==='order'?1:2];
    if(s&&s!==stage){stage=s;title(s);}
    // 「개발 환경」은 과정들 뒤에 제목을 따로 두고 그린다. 같은 목록 안에 두어 펼치는 동작과 모양을 그대로 쓴다(요구 사항 31).
    if(r.apart)title('설치와 설정');
    frag.appendChild(rowItem(r));
  });
  rest.forEach(function(t){frag.appendChild(item(t));});
  while(ul.firstChild)ul.removeChild(ul.firstChild);
  ul.appendChild(frag);
  fillMenu();
  document.querySelectorAll('[data-nav-count]').forEach(function(el){
    var k=el.getAttribute('data-nav-count'),n=d[k];if(typeof n!=='number')return;
    el.title=el.getAttribute('data-nav-title')+' '+n+el.getAttribute('data-nav-unit');
  });
}
// 목차를 접거나 펴고, 넓은 화면과 좁은 화면을 오가면 줄이 달라지므로 다시 그린다
var was=folded(),wasWide=wide.matches;
function redraw(){if(folded()===was&&wide.matches===wasWide)return;was=folded();wasWide=wide.matches;measureBar();if(shown)render(shown);}
document.addEventListener('site-side-change',redraw);
if(wide.addEventListener)wide.addEventListener('change',redraw);
var kept=null;try{kept=localStorage.getItem(KEY);if(kept)render(JSON.parse(kept));}catch(e){kept=null;}
if(window.fetch)fetch(NAV_URL).then(function(r){return r.ok?r.text():null;}).then(function(text){
  if(!text||text===kept)return;var d;try{d=JSON.parse(text);}catch(e){return;}
  try{localStorage.setItem(KEY,text);}catch(e){}
  render(d);
}).catch(function(){});
})();

function startSite() {
  var body = document.body;

  // 좁은 화면 메뉴
  var menuBtn = document.querySelector('.menu-btn');
  var overlay = document.getElementById('overlay');
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
  if (overlay) overlay.addEventListener('click', function () { setMenu(false); });

  // 왼쪽 목차 접기(넓은 화면): 접으면 버튼만 남는다(요구 사항 41). 접은 상태를 이 브라우저에 기억해 다른 강의로 가도 남긴다(사용자 결정, 2026-10-19).
  // 그리기 전에 html.side-closed를 붙이는 일은 _layouts/default.html head의 짧은 스크립트가 한다. 저장이 막히면 이 페이지에서만 접힌다
  var root = document.documentElement;
  var sideClose = document.querySelector('.side-close'), sideOpen = document.querySelector('.side-open');
  function setSide(closed) {
    root.classList.toggle('side-closed', closed);
    if (sideClose) sideClose.setAttribute('aria-expanded', closed ? 'false' : 'true');
    if (sideOpen) sideOpen.setAttribute('aria-expanded', closed ? 'false' : 'true');
    try { if (closed) localStorage.setItem('site-side', 'closed'); else localStorage.removeItem('site-side'); } catch (e) {}
    document.dispatchEvent(new Event('site-side-change'));
    showCurrent();
  }
  // 지금 과목이나 강의가 목차의 보이는 자리 밖에 있을 때만 목차를 굴린다. 보이면 첫 줄부터 그대로 둔다
  function showCurrent() {
    var nav = document.querySelector('.side-nav');
    if (!nav) return;
    nav.scrollTop = 0;
    var cur = [].filter.call(nav.querySelectorAll('.lec-link.current, .tree-link.current'), function (e) { return e.getClientRects().length; });
    cur = cur.filter(function (e) { return e.classList.contains('lec-link'); })[0] || cur[0];
    if (!cur) return;
    var box = nav.getBoundingClientRect(), r = cur.getBoundingClientRect();
    if (r.bottom > box.bottom) nav.scrollTop = r.top - box.top - (cur.classList.contains('lec-link') ? nav.clientHeight / 3 : nav.clientHeight - r.height - 12);
  }
  if (sideClose) sideClose.addEventListener('click', function () { setSide(true); if (sideOpen) sideOpen.focus(); });
  if (sideOpen) sideOpen.addEventListener('click', function () { setSide(false); if (sideClose) sideClose.focus(); });
  if (root.classList.contains('side-closed')) setSide(true);

  // 「더 보기」: 위쪽 메뉴(전체, 모양, 이전)와 인사이트, 공지의 구분, 수업 관리, 수업 일정(fillMenu가 그린다), 스타일, 시작 화면, 로그아웃을 목차 맨 아래 버튼 하나에 모은다(요구 사항 42).
  // 홈은 로고가 맡는다. 이미 올린 화면에도 같게 보이도록, 화면에 들어 있는 칸을 여기서 옮긴다
  (function () {
    var side = document.getElementById('sidebar'), grid = side && side.querySelector('.nav-grid'), foot = side && side.querySelector('.side-foot');
    if (!grid || !foot) return;
    var NAMES = { '전체': '전체 강의', '모양': '모양 보기', '이전': '이전 강의 자료' };
    var menu = document.createElement('div'), links = document.createElement('div'), btn = document.createElement('button'), last = null;
    menu.className = 'foot-menu'; menu.id = 'foot-menu'; menu.hidden = true;
    links.className = 'foot-links';
    menu.appendChild(links);
    while (foot.firstChild) menu.appendChild(foot.firstChild);
    // 스타일 단추 세 개와 모양 보기 아이콘을 한 줄에 둔다(사용자가 2026-12-24에 정함)
    var picker = menu.querySelector('.theme-pick'), row = document.createElement('div');
    row.className = 'foot-style';
    if (picker) { picker.before(row); row.appendChild(picker); }
    Array.prototype.slice.call(grid.querySelectorAll('.nav-cell')).forEach(function (cell) {
      var name = cell.querySelector('span'), word = name ? name.textContent.trim() : '';
      if (word === '홈') return;
      if (name) name.textContent = NAMES[word] || word;
      if (word === '이전') last = cell;
      if (word === '모양' && picker) { cell.setAttribute('aria-label', cell.title || '모양 보기'); row.appendChild(cell); } else links.appendChild(cell);
    });
    grid.remove();
    btn.type = 'button'; btn.className = 'foot-more';
    btn.setAttribute('aria-controls', 'foot-menu'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg><span>더 보기</span>';
    menuHost = { links: links, before: last, notice: links.querySelector('.nav-cell[data-nav-count="notice"]'),
      mark: function () { btn.classList.toggle('current', !!menu.querySelector('.nav-cell.current')); } };
    menuHost.mark(); fillMenu();
    foot.appendChild(btn); foot.appendChild(menu); foot.classList.add('ready');
    // 펼친 줄이 창의 보이는 자리 밖에 있으면 보일 만큼 굴린다
    links.addEventListener('click', function (e) {
      var group = e.target.closest('.tree-toggle') && e.target.closest('.foot-group');
      if (group) setTimeout(function () { if (group.classList.contains('open')) group.scrollIntoView({ block: 'nearest' }); });
    });
    function set(open) { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); }
    btn.addEventListener('click', function () { set(menu.hidden); });
    document.addEventListener('click', function (e) { if (!menu.hidden && !foot.contains(e.target)) set(false); }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
  })();

  // 참고 영상: 공지의 탭을 처음 열 때나 참고 영상 화면(/notice/video/)을 열 때 잠긴 영상 쪽(/notice-videos/)을 iframe에 불러오고, 높이를 그 쪽의 내용 높이에 맞춘다.
  // 같은 사이트의 쪽이라 내용 높이를 읽을 수 있고, 비밀번호 창에서 영상 줄로 바뀌어도 맞추도록 탭이 열린 동안 잰다(공지 설계 education-notice-page (7))
  function openFrame(pn) {
    var f = pn.querySelector('iframe.nt-video-frame');
    if (!f) return;
    if (!f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
    if (f._fit) return;
    function fit() {
      if (pn.hidden) return;
      try {
        var d = f.contentDocument;
        if (d && d.body) dressLock(d);
        var h = d && d.body ? d.body.scrollHeight : 0;
        if (h && Math.abs(h - f.offsetHeight) > 4) f.style.height = h + 'px';
      } catch (e) { clearInterval(f._fit); }
    }
    // 창이 열리자마자 테마 색이 보이게 불러온 때에도 한 번 맞춘다
    f.addEventListener('load', fit);
    f._fit = setInterval(fit, 400);
  }
  // 이미 올린 비밀번호 창에는 테마 스타일이 없다. 이 화면이 쓰는 스타일과 lock.css를 창에 넣어 색과 너비를 맞춘다.
  // 새로 잠근 창은 site-encrypt.mjs가 같은 스타일을 넣어 두므로 테마 값만 맞춘다
  function dressLock(d) {
    if (!d.querySelector('.staticrypt-form')) return;
    d.documentElement.setAttribute('data-theme', root.getAttribute('data-theme') || 'claude');
    if (d.querySelector('link[href*="/css/lock.css"]')) return;
    document.querySelectorAll('link[rel="stylesheet"]').forEach(function (l) {
      if (!/\/css\/(site|themes\/\w+)\.css|pretendard/.test(l.href)) return;
      d.head.appendChild(d.importNode(l, true));
      if (!/\/css\/site\.css/.test(l.href)) return;
      var lock = d.importNode(l, true);
      lock.href = l.href.replace('/site.css', '/lock.css');
      d.head.appendChild(lock);
    });
  }
  var videoPage = document.querySelector('.units > .nt-video-frame');
  if (videoPage) openFrame(videoPage.parentNode);

  // 공지 목록의 구분 탭: 고른 탭의 구분만 보이고 주소 끝을 #unit-<구분>으로 바꾼다. 주소 끝이 그 꼴이면 그 탭을 연다(공지 설계 "공지 영역과 문서형 화면" (1))
  document.querySelectorAll('.nt-tablist').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('.nt-tab'));
    function pick(id) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('aria-controls') === id, pn = document.getElementById(t.getAttribute('aria-controls'));
        t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
        if (pn) pn.hidden = !on;
        if (on && pn) openFrame(pn);
      });
    }
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.nt-tab'); if (!b) return;
      pick(b.getAttribute('aria-controls'));
      if (history.replaceState) history.replaceState(null, '', '#' + b.getAttribute('aria-controls'));
    });
    var h = decodeURIComponent(location.hash.slice(1));
    if (h && list.querySelector('.nt-tab[aria-controls="' + h + '"]')) pick(h);
  });

  // 오른쪽 목차 접기(넓은 화면): 왼쪽 목차 접기와 같은 방식으로 접은 상태를 이 브라우저에 기억한다(사이트 설계 "오른쪽 목차 접기").
  // 그리기 전에 html.toc-closed를 붙이는 일은 _layouts/default.html head의 짧은 스크립트가 한다
  var tocClose = document.querySelector('.toc-close'), tocOpen = document.querySelector('.toc-open');
  function setToc(closed) {
    root.classList.toggle('toc-closed', closed);
    if (tocClose) tocClose.setAttribute('aria-expanded', closed ? 'false' : 'true');
    if (tocOpen) tocOpen.setAttribute('aria-expanded', closed ? 'false' : 'true');
    try { if (closed) localStorage.setItem('site-toc', 'closed'); else localStorage.removeItem('site-toc'); } catch (e) {}
  }
  if (tocClose) tocClose.addEventListener('click', function () { setToc(true); if (tocOpen) tocOpen.focus(); });
  if (tocOpen) tocOpen.addEventListener('click', function () { setToc(false); if (tocClose) tocClose.focus(); });
  if (root.classList.contains('toc-closed')) setToc(true);

  // 강의 목차 접기·펼치기: 지금 과목과 목차의 묶음은 화살표 버튼, 챕터는 줄 전체가 버튼이다. 다른 과목의 화살표는 링크라 건드리지 않는다.
  // 목차의 묶음은 목차 데이터를 받은 뒤 다시 그려지므로, 단추마다 걸지 않고 문서 전체에서 클릭을 받는다
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button.tree-toggle, .unit-btn');
    if (!btn) return;
    var item = btn.closest('.tree-item');
    var open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var label = btn.getAttribute('aria-label');
    if (label) btn.setAttribute('aria-label', label.replace(/ (접기|펼치기)$/, open ? ' 접기' : ' 펼치기'));
  });
  // 넓은 화면에서는 목차의 줄을 누르면 오른쪽의 작은 창에 그 줄의 과목을 보이고, 과목과 챕터를 누르면 그 아래로 펼친다.
  // 좁은 화면(너비 1100 이하)에서는 이 칸을 쓰지 않고 예전처럼 메뉴 안에서 챕터와 강의를 접고 편다(사용자가 2026-12-18에 테스트 사이트를 휴대폰으로 보고 정함)
  // 챕터와 강의는 목차 데이터(nav.json)의 tree에서 읽으므로, 문서에 구워진 목차가 옛 모양인 이미 올린 화면에서도 같게 움직인다
  (function () {
    // 목차 데이터의 주소는 사이드바의 홈 링크(사이트의 바탕 주소. "테스트 사이트"에서는 /site-test/)에서 얻는다. 모든 화면의 사이드바에 있다
    var tree = document.getElementById('nav-tree'), brand = document.querySelector('.sidebar .brand');
    var home = brand && brand.getAttribute('href');
    if (!tree || !home || !window.fetch) return;
    var NAV_URL = home.replace(/[?#].*$/, '').replace(/\/?$/, '/') + 'nav.json';
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function narrow() { return window.matchMedia('(max-width: 1100px)').matches; }
    function pathOf(url) { try { return new URL(url, location.href).pathname; } catch (e) { return ''; } }

    // 목차 데이터: 사이드바가 저장해 둔 것을 먼저 쓰고, 받은 것으로 바꾼다. 저장해 둔 것에 tree가 없으면(옛 데이터) 받을 때까지 기다린다
    var data = null;
    try { data = arrange(JSON.parse(localStorage.getItem('site-nav-data'))); } catch (e) {}
    var ready = fetch(NAV_URL).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.topics) data = arrange(d); return data; }).catch(function () { return data; });
    // 지금 보는 화면의 과목, 챕터, 강의를 주소로 찾는다
    function here() {
      var out = { topic: null, unit: null, lec: null }, path = location.pathname;
      if (!data || !data.topics) return out;
      data.topics.forEach(function (t) {
        var base = t.external || !t.url ? '' : pathOf(t.url);
        if (base && path.indexOf(base) === 0) out.topic = t;
        (t.tree || []).forEach(function (u) { u.lecs.forEach(function (l) { if (l.u && pathOf(l.u) === path) { out.topic = t; out.unit = u; out.lec = l; } }); });
      });
      return out;
    }
    // 강의 화면의 위치 줄과 맨 아래 목록 링크에는 올릴 때의 과정, 과목, 챕터 이름이 들어 있다. 이름을 바꿀 때 강의를 다시 올리지 않도록
    // 목차 데이터의 지금 이름으로 고친다. 데이터를 받지 못했거나 목차에 없는 강의면 들어 있던 이름을 그대로 둔다
    function rename() {
      var h = here();
      // 과정 화면의 위치 줄과 제목에 들어 있는 과정 번호도 목차와 같게 고친다
      if (h.topic && !h.lec && pathOf(h.topic.url) === location.pathname) document.querySelectorAll('.crumbs [aria-current], .page-title').forEach(function (box) {
        [].forEach.call(box.childNodes, function (x) { if (x.nodeType === 3 && x.data.trim().replace(/^\d+\. /, '') === h.topic.name) x.data = x.data.replace(x.data.trim(), h.topic.label); });
      });
      if (!h.lec) return;
      var base = pathOf(h.topic.url), names = {'': h.topic.label};
      (h.topic.groups || []).forEach(function (g) { if (g.id === h.unit.group) names['#' + g.id] = names['#' + (h.unit.topic || g.id)] = subjectName(g.name, h.topic.groups.length); });
      names['#unit-' + String(h.unit.id).toLowerCase()] = h.unit.code + ' ' + h.unit.name;
      function put(a, text) { if (text && a.textContent !== text) a.textContent = text; }
      document.querySelectorAll('.crumbs a').forEach(function (a) { if (a.pathname === base) put(a, names[a.hash]); });
      var back = document.querySelector('a.back-list');
      if (back && back.pathname === base && h.topic.name) put(back, '‹ ' + h.topic.name + (h.topic.apart ? '으로' : ''));
    }
    rename();
    ready.then(rename);

    // 오른쪽 창은 좁은 화면의 목차와 같은 모양이다(사용자가 2026-12-19에 정함): 챕터 줄을 누르면 그 아래로 강의가 펼쳐진다.
    // 창 안에서 화면이 바뀌지 않으므로 뒤로 가기 화살표를 두지 않는다. 창은 바깥을 누르거나, 같은 과목을 다시 누르거나, Esc로 닫는다.
    // 챕터 줄의 접고 펴기는 위에서 문서 전체로 받는 .unit-btn 누름이 맡는다.
    var panel = el('nav', 'nav-casc'), openLi = null;
    var head = el('div', 'casc-head'), list = el('ul', 'nav-casc-list tree-sub');
    panel.hidden = true;
    panel.setAttribute('aria-label', '과목, 챕터와 강의');
    panel.appendChild(head);
    panel.appendChild(list);
    body.appendChild(panel);
    // 고른 길을 잇는 선: 과정에서 챕터로, 챕터에서 그 강의들로 하나씩 이어진다
    var SVG = 'http://www.w3.org/2000/svg', wires = document.createElementNS(SVG, 'svg'), wirePath = document.createElementNS(SVG, 'path'), picked = null;
    wires.setAttribute('class', 'nav-wires'); wires.setAttribute('aria-hidden', 'true');
    wires.appendChild(wirePath); body.appendChild(wires);
    // 가로, 세로, 가로로 꺾이는 선. 꺾이는 자리는 둥글다
    function elbow(x1, y1, x, y2, x2) {
      var d = y2 - y1, q = Math.min(8, Math.abs(d) / 2, x - x1, x2 - x), s = d < 0 ? -1 : 1;
      if (Math.abs(d) < 1) return 'M' + x1 + ' ' + y1 + 'H' + x2;
      return 'M' + x1 + ' ' + y1 + 'H' + (x - q) + 'Q' + x + ' ' + y1 + ' ' + x + ' ' + (y1 + s * q) + 'V' + (y2 - s * q) + 'Q' + x + ' ' + y2 + ' ' + (x + q) + ' ' + y2 + 'H' + x2;
    }
    function middle(x) { var b = x.getBoundingClientRect(); return (b.top + b.bottom) / 2; }
    function wire() {
      var d = '';
      if (picked && openLi && !panel.hidden) {
        var from = opener(openLi).getBoundingClientRect(), row = picked.b.getBoundingClientRect(), y = middle(picked.b);
        var end = row.right - parseFloat(getComputedStyle(panel).getPropertyValue('--card-out')), view = picked.box.parentNode.getBoundingClientRect(), group = picked.group.getBoundingClientRect();
        d = elbow(from.right, (from.top + from.bottom) / 2, Math.round((panel.getBoundingClientRect().left + row.left) / 2), y, row.left);
        // 챕터에서는 보이는 강의 가운데 가장 가까운 강의로 간다. 강의가 어디서 어디까지인지는 뒤에 깐 바탕으로 보인다
        var near = null;
        picked.group.querySelectorAll('.lec-link').forEach(function (a) {
          var m = middle(a);
          if (m > view.top + 10 && m < view.bottom - 10 - (picked.box.parentNode.tail || 0) && (near === null || Math.abs(m - y) < Math.abs(near - y))) near = m;
        });
        if (near !== null) d += elbow(end, y, Math.round((view.left + group.left) / 2), near, group.left);
      }
      wirePath.setAttribute('d', d);
    }

    function closeAll() {
      if (panel.hidden && !openLi) return;
      byHover = false;
      panel.hidden = true;
      if (openLi && openLi.home) opener(openLi).href = openLi.home;
      picked = null; wire();
      root.classList.remove('nav-joined');
      openLi = null;
      document.querySelectorAll('.side-nav .nav-picked').forEach(function(li){ li.classList.remove('nav-picked'); });
      mark(null);
    }
    function opener(li) { return li.querySelector('.tree-link'); }
    function mark(li) { tree.querySelectorAll('.tree-row > .tree-toggle').forEach(function (b) { b.setAttribute('aria-expanded', String(!!li && li.contains(b))); }); }
    function closeToTree() {
      var link = openLi && opener(openLi);
      closeAll();
      if (link) link.focus({preventScroll: true});
    }
    // 층층이 쌓이는 창: 과정의 줄에서 챕터 층이 나오고, 챕터에 마우스를 올리거나 누르면 그 위에 강의 층이 하나 더 나온다
    var later = 0;
    function duo(li, step) {
      var r = li.courseRow, tmp = el('ul'), left = el('div', 'duo-left'), right = el('div', 'duo-right'), picks = [];
      if (!r.parts) return false;
      li.fillList(tmp, step);
      if (!step && !tmp.querySelector('.unit')) return false;
      function lessons(u) {
        var ul = u.querySelector('.lec-list') || el('ul', 'lec-list');
        if (!ul.children.length) ul.appendChild(el('li', 'duo-none', '아직 공개한 강의가 없습니다.'));
        ul.classList.remove('tree-sub');
        return ul;
      }
      function unitName(u) { return u.querySelector('.unit-name').textContent; }
      var whole = null; // 지금 채우는 과목의 강의 전체
      function pick(name, code, panes, here) {
        var b = el('button', 'duo-pick'), box = whole || (whole = right.appendChild(el('div', 'duo-pane'))), group = box.appendChild(el('div', 'duo-group'));
        b.type = 'button'; b.title = name;
        if (code) b.appendChild(el('span', 'unit-code', code));
        b.appendChild(el('span', 'duo-name', name));
        panes.forEach(function (x) { group.appendChild(x); });
        group.classList.toggle('none', !group.querySelector('.lec-link'));
        if (here) b.classList.add('here');
        var it = { b: b, box: box, group: group };
        picks.push(it);
        b.addEventListener('click', function () { show(it); });
        b.addEventListener('mouseenter', function (e) { clearTimeout(later); later = setTimeout(function () { show(it); }, !right.hidden && toward(e.clientX, e.clientY, right) ? 350 : 130); });
        b.addEventListener('mouseleave', function () { clearTimeout(later); });
        left.appendChild(b);
        return it;
      }
      var on = null;
      function show(it) {
        on = picked = it;
        picks.forEach(function (p) { p.b.classList.toggle('on', p === it); p.b.setAttribute('aria-pressed', String(p === it)); p.box.classList.toggle('on', !!it && p.box === it.box); p.group.classList.toggle('in', p === it); });
        right.hidden = !it;
        if (it) place();
        wire();
      }
      // 강의 층은 과목의 첫 챕터 옆에 자리를 잡고, 목록은 고른 챕터의 첫 강의가 챕터와 나란한 자리까지 굴린다
      var was = null;
      function place() {
        var row = on.b.getBoundingClientRect(), base = picks.filter(function (p) { return p.box === on.box; })[0].b.getBoundingClientRect().top - 16;
        // 강의 층은 챕터 층의 위아래로 12px씩 안에 들어온다. 앞 카드 위에 카드 한 장이 얹힌 모양이고, 넘치는 강의는 층 안에서 굴린다
        var card = panel.getBoundingClientRect(), step = row.height + 4, low = card.top + 12, most = card.bottom - 12;
        right.style.setProperty('--bar', right.offsetWidth - right.clientWidth - 2 + 'px'); // 막대 자리만큼 오른쪽 여백을 줄여 줄의 너비를 같게 둔다
        // 높이는 내용으로 셈한다. 층의 높이 제한을 풀고 재면 굴려 둔 자리가 맨 위로 돌아가 목록이 튄다. 29는 층의 위아래 여백과 선이다
        var all = Math.max(64, on.box.offsetHeight + 29), top = base;
        // 자리는 줄 단위로만 바꾼다. 그래야 챕터와 강의의 줄이 나란하다. 어느 챕터를 골라도 그 강의가 옆에 놓일 만큼 위로 올린다
        var need = Math.min(all, picks.reduce(function (n, p) { return p.box === on.box ? Math.max(n, p.b.getBoundingClientRect().top - base + p.group.querySelectorAll('li').length * step + 12) : n; }, 6 * step + 29));
        if (top < low) top += Math.ceil((low - top) / step) * step;
        while (top + need > most + 1 && top - step >= low) top -= step;
        while (top + all < row.bottom + 11 && top + step + all <= most) top += step;
        while (top > row.top - 16) top -= step;
        // 넘치는 목록은 앞 카드의 끝에 맞춰 끝내고, 한 줄이 안 되는 나머지(tail)는 흐린 자리로 덮어 글자가 잘리지 않게 한다
        var high = Math.min(all, most - top), tail = high < all ? Math.max(0, (high - 28) % step - 1) : 0;
        right.tail = tail;
        right.style.setProperty('--tail', tail + 'px');
        right.style.maxHeight = high + 'px';
        right.style.top = (top - card.top) + 'px';
        // 고른 챕터의 첫 강의를 챕터 옆에 둔다. 끝 강의가 가려지면 보일 때까지 올린다
        var a = on.group.querySelectorAll('li'), at = function (x) { return x.getBoundingClientRect().top - right.getBoundingClientRect().top + right.scrollTop; }, to = 0;
        if (a.length) {
          to = at(a[0]) - (row.top - top);
          while (at(a[a.length - 1]) + row.height > to + high - tail && to + step <= at(a[0]) - 14) to += step;
        }
        var soft = was === on.box && !matchMedia('(prefers-reduced-motion: reduce)').matches;
        right.scrollTo({ top: Math.max(0, to), behavior: soft ? 'smooth' : 'auto' });
        was = on.box;
        more(right);
      }
      left.addEventListener('scroll', function () {
        if (!on) return;
        var row = on.b.getBoundingClientRect(), box = left.getBoundingClientRect();
        if (row.top < box.top - 4 || row.bottom > box.bottom) show(null); else { place(); wire(); }
      });
      function isHere(u) { return !!u.querySelector('.lec-link.current'); }
      function byUnit(u) { var h = el('h4', 'sr-only', u.querySelector('.unit-code').textContent + ' ' + unitName(u)); var here = isHere(u); pick(unitName(u), u.querySelector('.unit-code').textContent, [h, lessons(u)], here); }
      [].slice.call(tmp.children).forEach(function (n) {
        if (!n.classList.contains('casc-part')) { byUnit(n); return; }
        whole = null;
        var name = n.querySelector('.unit-name').textContent, kids = [].slice.call(n.querySelector('.casc-chapters').children);
        left.appendChild(el('div', 'duo-part', name)); kids.forEach(function (u) { if (u.classList.contains('unit')) byUnit(u); });
      });
      if (!picks.length) left.appendChild(el('div', 'duo-none', '아직 공개한 강의가 없습니다.'));
      right.hidden = true; picked = null; wire();
      [left, right].forEach(function (x) { x.appendChild(el('div', 'duo-more')); x.addEventListener('scroll', function () { more(x); }); });
      right.addEventListener('scroll', wire);
      list.textContent = '';
      var wrap = el('li', 'duo'); wrap.appendChild(left); wrap.appendChild(right); list.appendChild(wrap);
      return true;
    }
    // 아래에 더 있는 목록에만 끝을 흐리는 표시를 켠다
    function more(x) { x.classList.toggle('more', x.scrollHeight - x.clientHeight - x.scrollTop > 4); }
    // 챕터 층이 길면 지금 보는 강의의 챕터가 보이는 자리까지 굴린다
    function showPick() {
      var on = list.querySelector('.duo-pick.here'), lf = list.querySelector('.duo-left');
      if (on && on.offsetTop + 40 > lf.clientHeight) lf.scrollTop = on.offsetTop - lf.clientHeight / 2;
    }
    // 과정이 여럿인 분야의 창 머리: 과정의 단계(Basics, Developer, Engineer)를 나란히 두고, 고르거나 마우스를 올리면 아래가 그 과정으로 바뀐다
    function stepHead(li, steps, name) {
      var bar = el('div', 'casc-tabs');
      bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', name + ' 과정');
      function choose(s) {
        if (bar.now === s) return;
        bar.now = s;
        steps.forEach(function (x) { x.b.classList.toggle('on', x === s); x.b.setAttribute('aria-pressed', String(x === s)); });
        opener(li).href = s.url;
        duo(li, s.name);
      }
      steps.forEach(function (s) {
        s.b = el('button', 'casc-tab', s.name); s.b.type = 'button'; bar.appendChild(s.b);
        s.b.addEventListener('click', function () { clearTimeout(later); choose(s); showPick(); fit(); });
        s.b.addEventListener('mouseenter', function () { clearTimeout(later); later = setTimeout(function () { choose(s); showPick(); fit(); }, 130); });
        s.b.addEventListener('mouseleave', function () { clearTimeout(later); });
      });
      head.appendChild(bar);
      return choose;
    }
    function openRow(li, focus) {
      clearTimeout(later);
      var r = li.courseRow, rect = li.querySelector('.tree-row').getBoundingClientRect();
      var side = document.getElementById('sidebar');
      openLi = li; byHover = false;
      document.querySelectorAll('.side-nav .tree-item').forEach(function(x){ x.classList.toggle('nav-picked', x === li); });
      mark(li);
      panel.style.setProperty('--c', r.color || '');
      // 과정의 이름은 이어진 줄에 있으므로 층 안에 다시 쓰지 않는다. 층이 아닌 창(챕터가 없는 과정)에만 이름을 적는다
      head.textContent = '';
      picked = null; wire();
      var steps = [], choose = null, two = true;
      (r.parts || []).forEach(function (p) { if (p.step && !steps.some(function (s) { return s.name === p.step; })) steps.push({ name: p.step, url: p.url }); });
      if (steps.length > 1) choose = stepHead(li, steps, r.name);
      else {
        two = duo(li);
        if (!two) { li.fillList(list); head.appendChild(el('span')).appendChild(el('strong', '', r.label || r.name)); }
      }
      panel.classList.toggle('is-duo', two);
      head.hidden = two && !choose;
      panel.hidden = false;
      // 챕터가 몇 개뿐이어도 옆에 뜨는 강의 층에 강의가 여섯 줄까지는 보이게 챕터 층의 높이를 둔다
      var rows = 0;
      if (two) list.querySelectorAll('.duo-pane').forEach(function (x) { rows = Math.max(rows, x.querySelectorAll('.lec-link').length); });
      panel.style.minHeight = two && rows ? Math.min(6, rows) * 42 + 29 + 54 + (choose ? 52 : 0) + 'px' : '';
      panel.style.height = ''; panel.style.maxHeight = '';
      if (choose) {
        // 지금 보는 강의나 과정 화면이 있는 과정을 먼저 고른다. 과정을 바꿔도 창의 크기가 흔들리지 않게 가장 긴 과정에 맞춘다
        var tall = 0, first = steps.filter(function (s) { return pathOf(s.url) === location.pathname; })[0];
        steps.forEach(function (s) { choose(s); tall = Math.max(tall, panel.offsetHeight); if (!first && list.querySelector('.lec-link.current')) first = s; });
        choose(first || steps[0]);
        panel.style.height = tall + 'px';
      }
      // 챕터 층은 강의 층과 같은 만큼(12px) 앞 칸에 겹친다. 접은 목차처럼 줄이 끝까지 차는 곳에서는 줄을 덮지 않는 데까지만 겹친다
      var edge = side ? side.getBoundingClientRect().right : 0;
      panel.style.left = (two ? Math.max(edge - 12, opener(li).getBoundingClientRect().right + 4) : edge + 8) + 'px';
      // 챕터를 펼쳐 창이 길어져도 화면 아래로 넘치지 않게 창의 높이를 화면 안으로 두고, 넘치는 목록은 창 안에서 굴린다.
      panel.style.maxHeight = '';
      var line = opener(li).getBoundingClientRect();
      var top = Math.max(12, Math.min(two ? line.top : rect.top - 10, window.innerHeight - (two ? Math.min(panel.offsetHeight, 480) + 30 : Math.max(panel.offsetHeight, 420) + 12)));
      // 챕터 층의 첫 줄(탭이나 과목 제목)을 과정의 줄과 같은 높이에 둔다. 층의 윗선은 그보다 16px 위다
      if (two) top = line.top < 26 ? Math.max(12, line.top) : Math.min(top, line.top - 16);
      panel.style.top = top + 'px';
      root.classList.toggle('nav-joined', two);
      panel.style.maxHeight = Math.min(two ? 540 : 9999, window.innerHeight - top - (two ? 30 : 12)) + 'px';
      var cur = list.querySelector('.lec-link.current');
      list.scrollTop = cur && !two ? Math.max(0, cur.offsetTop - list.clientHeight / 2) : 0;
      if (two) {
        showPick();
        // 줄이 화면 아래쪽이라 층이 위로 올라가면, 가장 가까운 줄이 과정의 줄과 나란해지게 조금 옮긴다
        var box = panel.getBoundingClientRect(), move = null;
        panel.querySelectorAll('.casc-tabs, .duo-part, .duo-pick').forEach(function (x) {
          var r = x.getBoundingClientRect(), d = line.bottom - r.bottom;
          if (!r.height || line.top - box.top - d < 16 || box.top + d < 12 || box.bottom + d > window.innerHeight - 30 || box.bottom + d < line.bottom + 14) return;
          if (move === null || Math.abs(d) < Math.abs(move)) move = d;
        });
        if (move && line.top !== top) panel.style.top = top + move + 'px';
        if (panel.offsetHeight > window.innerHeight - 24 || panel.getBoundingClientRect().bottom > window.innerHeight - 12) panel.style.minHeight = '';
        fit();
      }
      if (focus) { var to = panel.querySelector('.casc-tab.on') || list.querySelector('.duo-pick, .unit-btn'); if (to) to.focus(); }
    }
    // 챕터 층의 끝에서 줄이 잘리지 않게, 다 보이는 마지막 챕터 바로 아래에서 카드를 끝낸다.
    // 과정의 단계 탭이 있는 창은 탭을 바꿔도 크기가 그대로여야 하므로, 카드는 두고 남는 자리를 흐린 자리로 덮는다
    function fit() {
      var lf = list.querySelector('.duo-left');
      if (!lf) return;
      var box = panel.getBoundingClientRect(), end = 0;
      if (lf.scrollHeight > lf.clientHeight + 1) lf.querySelectorAll('.duo-pick').forEach(function (x) { var e = x.getBoundingClientRect().bottom; if (e <= box.bottom - 16) end = Math.floor(e + 29); });
      if (end && head.hidden) panel.style.maxHeight = end - box.top + 'px';
      lf.style.setProperty('--tail', (end && !head.hidden ? Math.max(0, box.bottom - end) : 0) + 'px');
      more(lf);
    }
    function rowAt(target) { return target.closest && target.closest('#nav-tree > li > .tree-row'); }
    // 이 줄이 옆 창을 여는 줄인지 본다
    function opens(row) {
      return !!row && !narrow() && !!row.parentNode.fillList;
    }
    // 마우스를 줄에 잠깐 올려 두면 누르지 않아도 창이 뜬다. 스쳐 지나갈 때는 뜨지 않는다.
    // 창 쪽으로 가는 동안에는 다른 줄 위를 지나도 바뀌거나 닫히지 않는다. 손가락과 펜은 누를 때만 연다
    var OPEN_WAIT = 200, AIM_WAIT = 450, SHUT_WAIT = 400;
    var byHover = false, muted = null, want = null, openTimer = 0, shutTimer = 0, trail = [];
    function stopHover() { clearTimeout(openTimer); clearTimeout(shutTimer); openTimer = shutTimer = 0; want = null; }
    // 조금 전 자리에서 창의 왼쪽 위와 왼쪽 아래를 이은 세모 안으로 움직이면 창 쪽으로 가는 것이다
    function toward(x, y, to) {
      if (!trail.length) return false;
      var from = trail[0], box = to.getBoundingClientRect(), wide = box.left - from.x, gone = x - from.x;
      if (gone < 2 || wide <= 0) return false;
      var part = gone / wide;
      return y >= from.y + (box.top - 20 - from.y) * part - 2 && y <= from.y + (box.bottom + 20 - from.y) * part + 2;
    }
    function aiming(x, y) { return !!openLi && !panel.hidden && toward(x, y, panel); }
    function shutSoon() {
      clearTimeout(shutTimer);
      shutTimer = setTimeout(function () { shutTimer = 0; if (byHover && !panel.querySelector(':focus-visible')) closeAll(); }, SHUT_WAIT);
    }
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || e.buttons || narrow() || document.querySelector('.foot-menu:not([hidden])')) return;
      var last = trail[trail.length - 1];
      if (last && last.x === e.clientX && last.y === e.clientY) return;
      var toPanel = aiming(e.clientX, e.clientY);
      trail.push({x: e.clientX, y: e.clientY}); if (trail.length > 4) trail.shift();
      if (panel.contains(e.target)) { stopHover(); muted = null; return; }
      var row = rowAt(e.target), li = opens(row) ? row.parentNode : null;
      if (li !== muted) muted = null;
      if (li && li === openLi) { stopHover(); return; }
      if (li && li !== muted) {
        clearTimeout(shutTimer); shutTimer = 0;
        if (want === li && !toPanel) return;
        want = li; clearTimeout(openTimer);
        openTimer = setTimeout(function () { stopHover(); if (li.isConnected && !narrow()) { openRow(li, false); byHover = true; } }, toPanel ? AIM_WAIT : OPEN_WAIT);
        return;
      }
      clearTimeout(openTimer); want = null;
      if (!openLi || !byHover) return;
      // 창을 열지 못하는 과정 줄(이름만 보이는 DB)로 옮겼으면 목차 안이어도 앞의 창을 닫는다
      if (!(row && !opens(row)) && e.target.closest && e.target.closest('.side-nav')) { clearTimeout(shutTimer); shutTimer = 0; }
      else if (toPanel || !shutTimer) shutSoon();
    });
    document.documentElement.addEventListener('pointerleave', function () { stopHover(); trail = []; if (openLi && byHover) shutSoon(); });
    var touch = false;
    document.addEventListener('pointerdown', function (e) { touch = e.pointerType !== 'mouse'; }, true);
    // 문서 전체에서 누름을 받는다. 과목 목록은 목차 데이터를 받은 뒤 다시 그려지므로 줄마다 걸지 않는다.
    // 새 탭으로 여는 누름(Ctrl, ⌘, Shift, 가운데 단추)과 티스토리로 가는 과목은 건드리지 않는다
    document.addEventListener('click', function (e) {
      var target = e.target, row = rowAt(target);
      // 이름을 누르면 과정 화면으로 간다. 창은 마우스를 올리거나 꺽쇠를 눌러 연다.
      // 마우스가 없는 화면에서는 첫 번째로 누를 때 창이 열리고, 열린 줄의 이름을 한 번 더 누르면 과정 화면으로 간다.
      // 접은 목차에는 꺽쇠가 없으므로 키보드로 누르면 창이 열린다
      if (opens(row) && row.parentNode.home && target.closest('.tree-link') && e.button === 0) {
        var turn = row.querySelector('.tree-toggle');
        if (e.detail === 0 ? turn && turn.offsetWidth : touch !== true || openLi === row.parentNode) { stopHover(); return; }
      }
      if (opens(row) && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
        e.preventDefault();
        e.stopPropagation();
        // 마우스를 올려 이미 뜬 창은 누르면 그대로 남는다. 한 번 더 누르면 닫힌다
        stopHover();
        if (openLi !== row.parentNode) openRow(row.parentNode, e.detail === 0);
        else if (byHover && e.detail !== 0) byHover = false;
        else if (byHover) { closeAll(); openRow(row.parentNode, true); }
        else { muted = row.parentNode; closeAll(); }
        return;
      }
      if (!(target.closest && target.closest('.nav-casc'))) closeAll();
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !openLi) return;
      stopHover(); muted = openLi;
      closeToTree();
    });
    // 창의 너비가 바뀌면 칸의 자리가 맞지 않게 되므로 닫는다. 높이만 바뀔 때(휴대폰의 주소 막대가 접힐 때)는 그대로 둔다
    var lastWidth = window.innerWidth;
    window.addEventListener('resize', function () { if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; closeAll(); } });
    var sideScroll = document.querySelector('.side-nav');
    if (sideScroll) sideScroll.addEventListener('scroll', function () { stopHover(); closeAll(); });
    // 목차를 다시 그리면 창을 연 줄이 사라지므로 창도 닫는다
    if (window.MutationObserver) new MutationObserver(closeAll).observe(tree, { childList: true });
  })();

  // 로그아웃: 잠긴 강의의 비밀번호를 이 기기에 기억해 둔 경우(StatiCrypt '기억하기')에만 버튼을 보이고, 누르면 지운다
  var logout = document.querySelector('.logout-btn');
  try {
    var keys = Object.keys(localStorage).filter(function (k) { return k.indexOf('staticrypt') === 0; });
    if (logout && keys.length) {
      logout.hidden = false;
      logout.addEventListener('click', function () {
        keys.forEach(function (k) { localStorage.removeItem(k); });
        location.reload();
      });
    }
  } catch (e) {}
  showCurrent();

  // 검색 창: search.json을 처음 열 때 한 번 받아 강의 제목과 과목 이름에서 찾는다(본문은 검색 자료에 넣지 않는다)
  var search = document.getElementById('search');
  var closeSearch = function () {};
  if (search) {
    var input = document.getElementById('search-input');
    var list = document.getElementById('search-results');
    var label = document.getElementById('search-label');
    var hint = document.getElementById('search-hint');
    var data = null, loading = null, active = -1, lastFocus = null;

    var esc = function (s) {
      return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
    };
    var highlight = function (text, terms) {
      var lower = text.toLowerCase(), ranges = [];
      terms.forEach(function (t) {
        for (var i = lower.indexOf(t); i !== -1; i = lower.indexOf(t, i + t.length)) ranges.push([i, i + t.length]);
      });
      ranges.sort(function (a, b) { return a[0] - b[0]; });
      var out = '', pos = 0;
      ranges.forEach(function (r) {
        var start = Math.max(r[0], pos);
        if (r[1] <= start) return;
        out += esc(text.slice(pos, start)) + '<mark>' + esc(text.slice(start, r[1])) + '</mark>';
        pos = r[1];
      });
      return out + esc(text.slice(pos));
    };
    // 제목에 남은 &amp; 같은 HTML 문자 참조를 글자로 되돌린다
    var decoder = document.createElement('textarea');
    var decode = function (s) { decoder.innerHTML = s || ''; return decoder.value; };
    var load = function () {
      if (!loading) {
        loading = fetch(search.getAttribute('data-src'))
          .then(function (r) { return r.json(); })
          .then(function (d) {
            d.forEach(function (p) { p.title = decode(p.title); });
            data = d;
          }, function () { data = []; });
      }
      return loading;
    };
    var setActive = function (i) {
      var items = list.children;
      if (!items.length) return;
      if (items[active]) items[active].classList.remove('active');
      active = (i + items.length) % items.length;
      items[active].classList.add('active');
      items[active].scrollIntoView({ block: 'nearest' });
    };
    var item = function (p, terms) {
      return '<li><a href="' + esc(p.url) + '"><span class="sr-title">' + highlight(p.title, terms) + '</span>' +
        '<span class="sr-meta">' + esc([p.category, p.date].filter(Boolean).join(' · ')) + '</span></a></li>';
    };
    var render = function () {
      var q = input.value.trim();
      var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      active = -1;
      if (!data) { list.innerHTML = ''; label.textContent = ''; hint.textContent = '글 목록을 불러오는 중…'; return; }
      if (!terms.length) {
        list.innerHTML = data.slice(0, 6).map(function (p) { return item(p, []); }).join('');
        label.textContent = data.length ? '강의 목록' : '';
        hint.textContent = data.length ? '' : '아직 글이 없습니다.';
        return;
      }
      var found = [];
      data.forEach(function (p) {
        var title = p.title.toLowerCase(), cat = (p.category || '').toLowerCase(), score = 0;
        for (var i = 0; i < terms.length; i++) {
          var t = terms[i], a = title.indexOf(t) !== -1, b = cat.indexOf(t) !== -1;
          if (!a && !b) return;
          score += (a ? 10 : 0) + (b ? 3 : 0);
        }
        found.push({ p: p, score: score });
      });
      found.sort(function (x, y) { return y.score - x.score; });
      list.innerHTML = found.slice(0, 20).map(function (r) { return item(r.p, terms); }).join('');
      label.textContent = found.length ? '검색 결과 ' + found.length + '개' : '';
      hint.textContent = found.length ? '' : '“' + q + '”에 맞는 글이 없습니다.';
      if (found.length) setActive(0);
    };
    var openSearch = function () {
      lastFocus = document.activeElement;
      setMenu(false);
      search.hidden = false;
      body.classList.add('search-open');
      input.value = '';
      render();
      input.focus();
      load().then(render);
    };
    closeSearch = function () {
      if (search.hidden) return;
      search.hidden = true;
      body.classList.remove('search-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    document.querySelectorAll('.search-open').forEach(function (b) { b.addEventListener('click', openSearch); });
    search.querySelectorAll('[data-close]').forEach(function (el) { el.addEventListener('click', closeSearch); });
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Enter') {
        var a = list.children[active] && list.children[active].querySelector('a');
        if (a) { e.preventDefault(); location.href = a.href; }
      }
    });
    document.addEventListener('keydown', function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        if (search.hidden) openSearch();
      }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSearch(); setMenu(false); }
  });

  var article = document.getElementById('article');
  // 강의 글 본문(_layouts/lecture.html의 .post 안). 과목 화면의 안내 글에는 강의 장과 접기를 만들지 않는다
  var lecture = article && article.closest('.post') ? article : null;
  // 공지 글(_layouts/notice.html의 .notice-post)은 문서형이라 강의 장 번호 카드와 접기를 만들지 않고, 오른쪽 목차만 만든다(공지 관리 설계 문서 "공지 영역과 문서형 화면")
  var plain = lecture && lecture.closest('.notice-post') ? true : false;

  // 본문의 링크는 모두 새 탭으로 연다. 같은 쪽 안으로 가는 링크(#)는 그대로 둔다(UR25)
  if (lecture) {
    lecture.querySelectorAll('a[href]').forEach(function (a) {
      if (a.getAttribute('href').charAt(0) === '#') return;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // 본문 첫 '# 제목'이 글 제목과 같으면 지워 제목이 두 번 보이지 않게 한다
  var postTitle = document.querySelector('.post-title');
  if (lecture && postTitle) {
    var first = lecture.firstElementChild;
    if (first && first.tagName === 'H1' && first.textContent.trim() === postTitle.textContent.trim()) first.remove();
  }

  // 강의 장: 본문에서 가장 큰 제목 단계의 제목마다, 그 제목부터 다음 같은 단계 제목 앞까지를 section.sx-sec으로 묶는다.
  // 제목은 머리(.sx-head)에 두고 나머지는 접는 상자(.sx-body)에 넣는다. 모두 펼친 상태로 시작하고, 머리 오른쪽 버튼이나 머리를 누르면 하나씩 접고 편다.
  // 글 front matter에 page_style이 있으면(.sx) `학습 목표` 밖의 강의 장 제목 앞에 1부터 번호를 붙이고, 캡처와 ①② 단계를 묶는다(모양은 assets/css/styles/<이름>.css).
  // 첫 강의 장 앞의 글(공지의 요약 칸)은 sx-intro로 묶는다(사이트 설계 "강의 장 번호와 강의 항 표시")
  var folds = [];
  var foldAll = document.querySelector('.fold-all');
  function setFold(sec, open) {
    sec.classList.toggle('sx-closed', !open);
    sec._body.style.height = '';
    sec._fold.setAttribute('aria-expanded', open ? 'true' : 'false');
    sec._fold.querySelector('.sx-fold-label').textContent = open ? '접기' : '펼치기';
  }
  function syncFoldAll() {
    if (!foldAll) return;
    var anyOpen = folds.some(function (s) { return !s.classList.contains('sx-closed'); });
    foldAll.textContent = anyOpen ? '모두 접기' : '모두 펼치기';
    foldAll.setAttribute('aria-pressed', anyOpen ? 'false' : 'true');
  }
  function toggleFold(sec) {
    var body = sec._body, opening = sec.classList.contains('sx-closed');
    var start = body.offsetHeight;
    setFold(sec, opening);
    var end = opening ? body.scrollHeight : 0;
    if (!opening) sec.classList.remove('sx-closed');
    body.style.height = start + 'px';
    requestAnimationFrame(function () { body.style.height = end + 'px'; });
    setTimeout(function () {
      if (!opening) sec.classList.add('sx-closed');
      body.style.height = '';
    }, 280);
    if (foldAll) setTimeout(syncFoldAll, 300);
  }
  // 운영체제 고르기: 원고의 `#### 탭: 윈도우`와 문장 속 `[맥: …]`를 강의 위의 단추 하나로 바꿔 보인다.
  // 표시가 없는 강의에는 단추를 만들지 않는다(사이트 설계 "운영체제를 골라 보이는 방법")
  var OS_LIST = [['win', '윈도우'], ['ubuntu', '우분투 · WSL'], ['mac', '맥']];
  var OS_NAMES = { '윈도우': 'win', 'windows': 'win', '우분투': 'ubuntu', 'ubuntu': 'ubuntu', 'wsl': 'ubuntu', 'linux': 'ubuntu', '리눅스': 'ubuntu', '맥': 'mac', 'macos': 'mac', 'mac': 'mac' };
  // `윈도우·우분투` 같은 이름을 ['win', 'ubuntu']로 바꾼다. 운영체제가 아닌 이름이 섞였으면 null이다
  var osOf = function (names) {
    var ids = [];
    var ok = names.split(/[·,]/).every(function (n) {
      var id = OS_NAMES[n.trim().toLowerCase()];
      if (id && ids.indexOf(id) < 0) ids.push(id);
      return !!id;
    });
    return ok ? ids : null;
  };
  var osParts = [], osNow = 'win', osBar = null, osFigures = [], osTocs = [];
  if (lecture && !plain) {
    var isHead =function (el) { return /^H[1-4]$/.test(el.tagName); };
    var levels = Array.prototype.filter.call(lecture.children, isHead).map(function (h) { return +h.tagName.charAt(1); });
    var secLv = Math.min.apply(null, levels);
    var styled = lecture.classList.contains('sx');
    var sec = null, chapNo = 0, intro = null, tabSeq = 0;
    Array.prototype.slice.call(lecture.children).forEach(function (el) {
      if (isHead(el) && +el.tagName.charAt(1) === secLv) {
        sec = document.createElement('section'); sec.className = 'sx-sec';
        lecture.insertBefore(sec, el);
        el.classList.add('sx-h');
        sec._no = 0;
        if (styled && !/^\s*학습 목표\s*$/.test(el.textContent)) {
          chapNo += 1; sec._no = chapNo;
          var num = document.createElement('span'); num.className = 'sx-num'; num.textContent = chapNo + '.';
          el.insertBefore(document.createTextNode(' '), el.firstChild);
          el.insertBefore(num, el.firstChild);
        }
        var head = document.createElement('div'); head.className = 'sx-head';
        var text = document.createElement('div'); text.className = 'sx-head-text';
        text.appendChild(el); head.appendChild(text);
        var fold = document.createElement('button'); fold.type = 'button'; fold.className = 'sx-fold';
        fold.innerHTML = '<span class="sx-fold-label"></span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        head.appendChild(fold);
        var body = document.createElement('div'); body.className = 'sx-body';
        sec.appendChild(head); sec.appendChild(body);
        sec._body = body; sec._fold = fold;
        (function (s) {
          fold.addEventListener('click', function (e) { e.stopPropagation(); toggleFold(s); });
          head.addEventListener('click', function (e) { if (!e.target.closest('a, button')) toggleFold(s); });
        })(sec);
        setFold(sec, true);
        folds.push(sec);
        return;
      }
      if (sec) { sec._body.appendChild(el); return; }
      if (styled && el.tagName !== 'SCRIPT') {
        if (!intro) { intro = document.createElement('div'); intro.className = 'sx-intro'; lecture.insertBefore(intro, el); }
        intro.appendChild(el);
      }
    });

    if (styled) {
      // 캡처: 이미지 하나뿐인 문단(![캡션](그림))은 그림과 캡션(alt)으로, 아직 그림이 없는 자리 표시 문단
      // ([화면 캡처: 이름 — 설명], [삽화: 이름 — 설명. 프롬프트: 경로] 다음 줄 ▲ 캡션)은 그림 틀로 만든다. 삽화 자리의 프롬프트 경로는 제작용이라 보이지 않는다. 바로 뒤의 ①② 단계 문단은 같은 묶음(.sx-group)에 넣는다
      var stepMark = function (el) {
        var t = el && el.tagName === 'P' && el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild.nodeValue.replace(/^\s+/, '') : '';
        return /^[①-⑳]/.test(t) ? t.charAt(0) : null;
      };
      var isCap = function (el) { return el && el.tagName === 'P' && el.textContent.trim().charAt(0) === '▲'; };
      var capText = function (h) { return h.replace(/^\s*(▲|&#9650;)\s*/, ''); };
      // 마크다운의 연속된 행은 한 문단으로 나온다. 인라인 코드와 링크 안의 글자는 그대로 둔다.
      lecture.querySelectorAll('.sx-body > p').forEach(function (p) {
        if (!stepMark(p)) return;
        var current = p, nodes = Array.from(p.childNodes);
        p.replaceChildren();
        nodes.forEach(function (node) {
          if (node.nodeType !== 3) { current.appendChild(node); return; }
          var lines = node.nodeValue.split(/\r?\n(?=[ \t]*[①-⑳])/);
          if (current.lastChild && current.lastChild.nodeName === 'BR' && /^[ \t]*[①-⑳]/.test(lines[0])) lines.unshift('');
          lines.forEach(function (line, index) {
            if (index) {
              if (current.lastChild && current.lastChild.nodeName === 'BR') current.lastChild.remove();
              var next = document.createElement('p');
              current.after(next); current = next;
            }
            if (line) current.appendChild(document.createTextNode(line));
          });
        });
      });
      var makeSteps = function (firstStep) {
        var ol = document.createElement('ol'); ol.className = 'sx-steps';
        var p = firstStep;
        while (p && stepMark(p)) {
          var next = p.nextElementSibling, mark = stepMark(p), li = document.createElement('li');
          var n = document.createElement('span'); n.className = 'sx-n'; n.textContent = mark; n.setAttribute('data-d', String(mark.charCodeAt(0) - 0x245F));
          p.firstChild.nodeValue = p.firstChild.nodeValue.replace(/^\s*[①-⑳]\s*/, '');
          var txt = document.createElement('div'); txt.className = 'sx-text'; txt.innerHTML = p.innerHTML;
          li.appendChild(n); li.appendChild(txt); ol.appendChild(li); p.remove(); p = next;
        }
        return ol;
      };
      // 강의별 실제 그림만 센다. 원고의 그림 경로와 대체 텍스트는 그대로 둔다.
      var figureIndex = 0;
      // 기존 공개본도 과목 안의 강의 제목을 기준으로 그림 번호를 매긴다.
      var heading = document.querySelector('h1.post-title');
      var titleNo = heading && heading.textContent.match(/^\s*(\d+)강(?:\.|\s|$)/);
      var lessonNumber = Number(titleNo ? titleNo[1] : window.SX_LESSON_NUMBER);
      var shot = function (p) {
        var img = p.children.length === 1 && p.firstElementChild.tagName === 'IMG' && p.textContent.trim() === '' ? p.firstElementChild : null;
        var m = !img && p.innerHTML.match(/^\s*\[(화면 캡처|인포그래픽|이미지|삽화): ([^\s—]+)\s*—\s*([\s\S]*?)\]\s*(?:<br\s*\/?>)?\s*((?:▲|&#9650;)[\s\S]*)?$/);
        if (!img && !m) return null;
        var fig = document.createElement('figure'); fig.className = 'sx-shot';
        var cap = document.createElement('figcaption');
        if (img) {
          fig.classList.add('sx-img'); fig.appendChild(img);
          cap.textContent = img.getAttribute('alt') || '';
        } else {
          var desc = m[3].replace(/\s*프롬프트:\s*[^\s<]+\s*$/, '');
          if (m[1] === '이미지') {
            // 이미지 자리: 프롬프트 글상자와 복사 버튼을 두고, 파일명은 글상자 위에 따로 크게 보인다. 글은 챕터별 프롬프트 파일에 Claude가
            // 쓴 글 그대로다(아래 SX_PROMPTS). 사용자가 그림을 만들 때 프롬프트 파일을 열지 않고 사이트에서 바로 복사해 쓰기 위해서다
            // (education/02-design/site.md "강의 페이지 동작과 모양")
            fig._promptId = m[2];
            fig.innerHTML = '<div class="sx-frame sx-has-prompt"><span class="sx-kind">' + m[1] + '</span><span class="sx-id">' + m[2] + '</span><pre class="sx-prompt"></pre><button type="button" class="sx-copy">프롬프트 복사</button></div>';
            var copyBtn = fig.querySelector('.sx-copy');
            copyBtn.addEventListener('click', function () {
              var prompt = fig.querySelector('.sx-prompt').textContent;
              var done = function () {
                copyBtn.textContent = '복사했습니다';
                setTimeout(function () { copyBtn.textContent = '프롬프트 복사'; }, 1500);
              };
              // 클립보드 쓰기가 막힌 브라우저에서는 숨긴 글상자를 골라 복사한다
              var fallback = function () {
                var ta = document.createElement('textarea'); ta.value = prompt; ta.setAttribute('readonly', '');
                ta.style.position = 'absolute'; ta.style.left = '-9999px'; document.body.appendChild(ta); ta.select();
                var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
                ta.remove(); if (ok) done();
              };
              if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(prompt).then(done, fallback);
              else fallback();
            });
          } else {
            fig.innerHTML = '<div class="sx-frame"><span class="sx-kind">' + m[1] + '</span><span class="sx-id">' + m[2] + '</span><span class="sx-desc">' + desc + '</span></div>';
          }
          if (m[4]) cap.innerHTML = capText(m[4]);
        }
        var after = p.nextElementSibling;
        if (isCap(after)) { cap.innerHTML = capText(after.innerHTML); after.remove(); }
        if (img && Number.isInteger(lessonNumber) && lessonNumber > 0) {
          var prefix = document.createElement('strong');
          prefix.textContent = '그림 ' + lessonNumber + '-' + (++figureIndex) + '.';
          cap.prepend(prefix, ' ');
          osFigures.push([fig, prefix]);
        }
        if (cap.textContent.trim()) fig.appendChild(cap);
        return fig;
      };
      lecture.querySelectorAll('.sx-body > p').forEach(function (p) {
        if (!p.isConnected) return;
        var fig = shot(p);
        if (!fig) return;
        var group = document.createElement('div'); group.className = 'sx-group';
        p.parentNode.insertBefore(group, p);
        group.appendChild(fig);
        var after = p.nextElementSibling; p.remove();
        if (stepMark(after)) group.appendChild(makeSteps(after));
        else group.classList.add('sx-solo');
      });
      // 캡처 없이 이어지는 ①② 단계: makeSteps가 단계 문단을 지우므로, 자리 표시를 먼저 넣고 만든 목록으로 바꾼다.
      // 지운 문단 앞에 넣으려다 오류로 스크립트가 멈춰, 요약 줄과 강의 절 번호가 빠진 강의가 있었다(2026-10-19)
      lecture.querySelectorAll('.sx-body > p').forEach(function (p) {
        if (!p.isConnected || !stepMark(p)) return;
        var parent = p.parentNode, spot = document.createComment('steps');
        parent.insertBefore(spot, p);
        parent.replaceChild(makeSteps(p), spot);
      });

      // 강의 장 요약 줄과 강의 절 번호(골든 HTML의 구조만 참고했고, 모양은 사이트의 제목과 회색 글자 그대로다):
      // 강의 장의 첫 문단이 `→ `로 시작하면 강의 장 제목 아래(접어도 보이는 자리)로 옮기고,
      // 강의 장 안의 h3(강의 절)에 N.M 번호를 붙인다. N은 강의 장 번호(학습 목표 밖의 강의 장을 1부터)다. h4(강의 항)에는 번호를 붙이지 않는다
      folds.forEach(function (s, i) {
        var first = s._body.firstElementChild;
        if (first && first.tagName === 'P' && /^\s*→\s/.test(first.textContent)) {
          first.className = 'sx-lead';
          s.querySelector('.sx-head-text').appendChild(first);
        }
        // 단계 묶음: `#### 단계: <제목>`과 그 아래 글(다음 제목 앞까지)을 단계 하나(sx-step)로, 이어지는 단계들을 한 묶음(sx-stepper)으로 묶는다.
        // 번호는 묶음마다 1부터 사이트가 붙이고, 제목 앞의 "단계:"는 화면에서 뺀다. 강의 항과 더 알아보기보다 먼저 묶어 항으로 세지 않게 한다(사이트 설계 "단계 묶음")
        // 탭 묶음: `#### 탭: <이름>`과 그 아래 글(다음 `#### 탭:`, `###`, `##`, 탭이나 단계가 아닌 `####` 앞까지)을 탭 하나로, 이어지는 탭을 한 묶음(sx-tabs)으로 묶는다.
        // 탭 안의 `#### 단계:`는 아래 단계 묶음이 탭 안에서 묶는다. 처음에는 첫 탭이 열려 있다(사이트 설계 "탭 묶음")
        var tabsBox = null;
        Array.prototype.slice.call(s._body.children).forEach(function (el) {
          if (el.tagName !== 'H4' || !/^\s*탭\s*:/.test(el.textContent)) return;
          if (!tabsBox || tabsBox.nextElementSibling !== el) {
            tabsBox = document.createElement('div'); tabsBox.className = 'sx-tabs';
            var list = document.createElement('div'); list.className = 'sx-tablist'; list.setAttribute('role', 'tablist');
            tabsBox.appendChild(list); el.parentNode.insertBefore(tabsBox, el);
            list.addEventListener('click', function (e) {
              var b = e.target.closest('.sx-tab'); if (!b) return;
              var box = b.closest('.sx-tabs');
              box.querySelectorAll('.sx-tab').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); x.tabIndex = x === b ? 0 : -1; });
              box.querySelectorAll(':scope > .sx-tab-panel').forEach(function (pn) { pn.hidden = pn.id !== b.getAttribute('aria-controls'); });
            });
          }
          tabSeq += 1;
          var id = 'sx-tab-' + tabSeq, first = !tabsBox.querySelector('.sx-tab');
          var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'sx-tab'; btn.id = id + '-t';
          btn.setAttribute('role', 'tab'); btn.setAttribute('aria-controls', id); btn.setAttribute('aria-selected', first ? 'true' : 'false'); btn.tabIndex = first ? 0 : -1;
          btn.textContent = el.textContent.replace(/^\s*탭\s*:\s*/, '').trim();
          var panel = document.createElement('div'); panel.className = 'sx-tab-panel'; panel.id = id; panel.hidden = !first;
          panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', btn.id);
          tabsBox.firstChild.appendChild(btn); tabsBox.appendChild(panel);
          var next = el.nextElementSibling; el.remove();
          while (next && !/^H[1-3]$/.test(next.tagName) && !(next.tagName === 'H4' && !/^\s*단계\s*:/.test(next.textContent))) {
            var after = next.nextElementSibling; panel.appendChild(next); next = after;
          }
        });
        var stepper = null;
        Array.prototype.slice.call(s._body.querySelectorAll(':scope > h4, :scope > .sx-tabs > .sx-tab-panel > h4')).forEach(function (el) {
          if (el.tagName !== 'H4' || !/^\s*단계\s*:/.test(el.textContent)) return;
          if (!stepper || stepper.nextElementSibling !== el) {
            stepper = document.createElement('div'); stepper.className = 'sx-stepper';
            el.parentNode.insertBefore(stepper, el);
          }
          var step = document.createElement('div'); step.className = 'sx-step';
          var n = document.createElement('span'); n.className = 'sx-step-n'; n.setAttribute('aria-hidden', 'true');
          n.textContent = String(stepper.children.length + 1);
          var main = document.createElement('div'); main.className = 'sx-step-main';
          step.appendChild(n); step.appendChild(main); stepper.appendChild(step);
          var t = el.firstChild;
          if (t && t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/^\s*단계\s*:\s*/, '');
          el.classList.add('sx-step-h');
          var next = el;
          while (next && !(next !== el && /^H[1-4]$/.test(next.tagName))) {
            var after = next.nextElementSibling; main.appendChild(next); next = after;
          }
        });
        // `#### 탭 끝`은 탭을 끝내고 함께 보는 본문으로 돌아가는 표시라 화면에서 뺀다
        Array.prototype.slice.call(s._body.children).forEach(function (el) {
          if (el.tagName === 'H4' && /^\s*탭 끝\s*$/.test(el.textContent)) el.remove();
        });
        // 탭 이름이 모두 운영체제이면 누르는 탭 대신 위의 단추를 따르는 묶음(sx-os)으로 바꾼다
        Array.prototype.slice.call(s._body.querySelectorAll(':scope > .sx-tabs')).forEach(function (box) {
          var tabs = Array.prototype.slice.call(box.querySelectorAll(':scope > .sx-tablist > .sx-tab'));
          var ids = tabs.map(function (b) { return osOf(b.textContent); });
          if (ids.some(function (x) { return !x; })) return;
          var group = document.createElement('div'); group.className = 'sx-os';
          tabs.forEach(function (b, i) {
            var part = document.createElement('div'); part.className = 'sx-os-part';
            var label = document.createElement('p'); label.className = 'sx-os-label';
            label.textContent = OS_LIST.filter(function (o) { return ids[i].indexOf(o[0]) >= 0; }).map(function (o) { return o[1]; }).join(', ');
            part.appendChild(label);
            var panel = box.querySelector('#' + b.getAttribute('aria-controls'));
            while (panel.firstChild) part.appendChild(panel.firstChild);
            part._os = ids[i]; osParts.push(part); group.appendChild(part);
          });
          box.parentNode.replaceChild(group, box);
        });
        // 더 알아보기: `#### 더 알아보기: …` 제목과 그 아래 글(다음 제목 앞까지)을 번호 없는 작은 참고 글(more-note)로 묶는다.
        // 번호를 단 절으로 두면 본 흐름처럼 읽혀, 참고사항처럼 작게 보이게 해 달라고 사용자가 짚었다(사용자 결정, 2026-10-22)
        Array.prototype.slice.call(s._body.children).forEach(function (el) {
          if (el.tagName !== 'H4' || !/^\s*더 알아보기/.test(el.textContent)) return;
          var note = document.createElement('div'); note.className = 'more-note';
          el.parentNode.insertBefore(note, el);
          el.classList.add('more-h');
          var next = el;
          while (next && !(next !== el && /^H[1-4]$/.test(next.tagName))) {
            var after = next.nextElementSibling; note.appendChild(next); next = after;
          }
        });
        // 강의 항: `#### 제목`(더 알아보기 빼고)과 그 아래 글(다음 제목 앞까지)을 번호 없는 묶음(hang)으로 묶고 제목을 진한 사각 라벨로 그려 강의 절 안에 든 것으로 보이게 한다(사용자 결정, 2026-11-01)
        Array.prototype.slice.call(s._body.children).forEach(function (el) {
          if (el.tagName !== 'H4' || el.classList.contains('more-h')) return;
          var hang = document.createElement('div'); hang.className = 'hang';
          el.parentNode.insertBefore(hang, el);
          var next = el;
          while (next && !(next !== el && /^H[1-4]$/.test(next.tagName))) {
            var after = next.nextElementSibling; hang.appendChild(next); next = after;
          }
        });
        var m = 0;
        Array.prototype.forEach.call(s._body.children, function (el) {
          if (el.tagName !== 'H3') return;
          m += 1;
          var num = document.createElement('span'); num.className = 'sx-subnum';
          num.textContent = s._no + '.' + m;
          el.insertBefore(document.createTextNode(' '), el.firstChild);
          el.insertBefore(num, el.firstChild);
        });
      });

      // 저장 위치: 그림 관리 폴더의 과목 기준 상대 경로를 표시한다.
      // 이 PC의 경로를 쓰지 않아 공개 사이트에 경로가 나가지 않는다.
      // 프롬프트 파일의 글에 이 줄이 있으면 또 붙이지 않는다(작업 261029-69)
      var saveLine = function (id) {
        // 강의 번호는 레이아웃이 SX_LECTURE로 넣고, 없으면 주소(/<slug>/<강의 번호>/)에서 읽는다
        var no = window.SX_LECTURE || (location.pathname.split('/').filter(Boolean)[1] || '');
        return '저장 위치: ' + ('0' + no).slice(-2) + '/pending/' + id + '.png';
      };
      // 이미지 자리의 프롬프트 글: 강의 폴더의 그림 요청 프롬프트(<NN>/request-prompts/<위치>.md)에 Claude가 쓴 글을 그대로 보인다(레이아웃이 SX_PROMPTS로 넣는다).
      // 글에 저장 위치 줄이 없으면 끝에 붙인다. 파일에 글이 없는 자리는 "프롬프트 파일에 없음"만 보이고 복사 버튼을 두지 않는다(작업 261029-78)
      lecture.querySelectorAll('.sx-shot').forEach(function (fig) {
        if (!fig._promptId) return;
        // 공개 사이트는 배포 도구가 SX_PROMPTS를 null로 지운다. 그때는 프롬프트 상자와 복사 버튼을 빼고 그림 이름만 둔다(2026-11-15)
        if (window.SX_PROMPTS === null) {
          fig.querySelector('.sx-frame').classList.remove('sx-has-prompt');
          fig.querySelector('.sx-prompt').remove();
          fig.querySelector('.sx-copy').remove();
          return;
        }
        var text = window.SX_PROMPTS && window.SX_PROMPTS[fig._promptId];
        fig.querySelector('.sx-prompt').textContent = text ? text.replace(/\s+$/, '') + (/^(\* )?저장 위치:/m.test(text) ? '' : '\n' + saveLine(fig._promptId)) : '프롬프트 파일에 없음';
        if (!text) fig.querySelector('.sx-copy').remove();
      });
    }

    // 질문: 원고의 `> **❓ 질문**` 인용은 상자로 두지 않고 말풍선 선 그림을 단 질문 줄(q-line)로 바꾼다(사용자 결정, 2026-10-19).
    // 칸 안의 Q 글자는 강의 장 번호 칸(채운 칸 안의 숫자)과 같아 보여 바탕 없는 선 그림으로 바꿨다
    lecture.querySelectorAll('blockquote').forEach(function (q) {
      var p = q.firstElementChild, st = p && p.tagName === 'P' ? p.firstElementChild : null;
      if (!st || st.tagName !== 'STRONG' || p.firstChild !== st || !/^❓/.test(st.textContent.trim())) return;
      q.classList.add('q-line');
      var mark = document.createElement('span');
      mark.className = 'q-mark'; mark.setAttribute('aria-hidden', 'true');
      mark.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M12 3.6c4.7 0 8.4 3.3 8.4 7.4s-3.7 7.4-8.4 7.4c-1 0-2-.15-2.9-.43L4.6 19.9l1.2-3.7C4.4 14.9 3.6 13 3.6 11c0-4.1 3.7-7.4 8.4-7.4z"/>' +
        '<path d="M9.9 9.1a2.2 2.2 0 0 1 4.3.6c0 1.5-2.2 1.8-2.2 3.2"/><path d="M12 15.6v.05"/></svg>';
      q.insertBefore(mark, p);
    });

    // 잇는 줄: 강의 장 끝의 `> **↓ 이어서**` 인용은 상자로 두지 않고 옅은 구분선 아래 흐린 글자의 잇는 줄(go-line)로 그린다.
    // 일반 문단은 본문과, 질문 줄은 할 일과 구분되지 않아 사용자가 전용 모양을 골랐다(사용자 결정, 2026-10-26).
    // 강의 끝의 `> **→ 다음 강의**`, `> **→ 다음 주제**`도 같은 잇는 줄로 그린다. 정리 상자와 같은 상자라 둘이 구분되지 않았다(사용자 결정, 2026-11-03, 작업 261103-22)
    lecture.querySelectorAll('blockquote').forEach(function (q) {
      var p = q.firstElementChild, st = p && p.tagName === 'P' ? p.firstElementChild : null;
      if (!st || st.tagName !== 'STRONG' || p.firstChild !== st || !/^[↓→]/.test(st.textContent.trim())) return;
      // 강의 장 끝의 `↓ 이어서` 줄은 그리지 않는다. 원고에 남은 줄도 화면에서 뺀다(사용자 직접, 2026-11-04, 작업 261104-12, "줄 전체 빼")
      if (/^↓/.test(st.textContent.trim())) { q.remove(); return; }
      q.classList.add('go-line');
    });

    // 안내 상자 종류: 라벨로 상자를 참고, 정보, 팁, 경고로 가르고(co-note, co-info, co-tip, co-warn), 라벨 앞 그림 글자를 co-emoji로 감싸고
    // 그 종류의 선 아이콘(co-icon)을 넣는다. 원고의 글은 바꾸지 않는다. 세 테마가 같은 모양으로 그린다(lecture.css, 사이트 설계 "세 테마 본문의 같은 구조")
    var CO_KIND = [[/^💡\s*(사용 환경|용어 정리)/, 'info'], [/^(💡\s*참고|🎬)/, 'note'], [/^(💡|📌|✔)/, 'tip'], [/^⚠/, 'warn']];
    var CO_ICON = {
      note: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
      info: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 11v5M12 8v.01"/>',
      tip: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.9 10.6c.6.5.9 1.3.9 2.1V16h6v-.3c0-.8.3-1.6.9-2.1A6 6 0 0 0 12 3z"/>',
      warn: '<path d="M10.3 4.2L2.7 17.5A2 2 0 0 0 4.4 20.5h15.2a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 10v4M12 17v.01"/>'
    };
    lecture.querySelectorAll('blockquote').forEach(function (q) {
      if (q.classList.contains('q-line') || q.classList.contains('go-line')) return;
      var p = q.firstElementChild, st = p && p.tagName === 'P' ? p.firstElementChild : null;
      var label = st && st.tagName === 'STRONG' && p.firstChild === st ? st.textContent.trim() : '';
      var kind = 'info';
      for (var k = 0; k < CO_KIND.length; k++) if (CO_KIND[k][0].test(label)) { kind = CO_KIND[k][1]; break; }
      q.classList.add('co', 'co-' + kind);
      if (label) {
        var tn = st.firstChild, em = tn && tn.nodeType === 3 ? tn.nodeValue.match(/^\s*([^\s가-힣A-Za-z0-9]+)\s*/) : null;
        if (em) {
          var sp = document.createElement('span'); sp.className = 'co-emoji'; sp.textContent = em[0];
          tn.nodeValue = tn.nodeValue.slice(em[0].length);
          st.insertBefore(sp, tn);
        }
        st.classList.add('co-label');
      }
      var icon = document.createElement('span'); icon.className = 'co-icon'; icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + CO_ICON[kind] + '</svg>';
      // 아이콘은 끝에 붙이고 CSS가 왼쪽 위에 놓는다. 앞에 넣으면 라벨을 고르는 `blockquote > p:first-child` 규칙이 다른 테마에서 깨진다
      q.appendChild(icon);
    });

    // 대화 줄: 원고의 `- **이름:** "말"` 글머리표는 이름 칩과 다음 줄의 큰 글씨 말로 된 대화 줄(say-line)로 바꾼다.
    // 말이 본문 글씨와 같아 눈에 들어오지 않는다고 사용자가 짚었다(사용자 결정, 2026-10-22)
    lecture.querySelectorAll('li').forEach(function (li) {
      var st = li.firstElementChild;
      if (!st || st.tagName !== 'STRONG' || li.firstChild !== st || !/:$/.test(st.textContent.trim())) return;
      var rest = '';
      for (var n = st.nextSibling; n; n = n.nextSibling) rest += n.textContent;
      if (!/^\s*["“]/.test(rest)) return;
      var say = document.createElement('span');
      say.className = 'say-text';
      while (st.nextSibling) say.appendChild(st.nextSibling);
      if (say.firstChild && say.firstChild.nodeType === 3) say.firstChild.data = say.firstChild.data.replace(/^\s+/, '');
      st.textContent = st.textContent.trim().replace(/:$/, '');
      st.classList.add('say-who');
      li.classList.add('say-line');
      li.appendChild(say);
      li.parentElement.classList.add('say-list');
    });

    // 형광펜: 원고의 `==문장==`은 마크다운 변환이 글자 그대로 두므로, 코드 밖의 글자에서 찾아 형광펜(mark.hl)으로 바꾼다.
    // 굵은 글씨는 결론, 형광펜은 꼭 기억할 문장으로 쓰임을 나눈다(사용자 결정, 2026-10-22)
    // 여는 `==`와 닫는 `==`는 같은 문단 안에서 짝을 짓는다. 그 사이에 `코드`나 굵은 글씨가 끼어 글자가 여러 조각으로 나뉘어도
    // 한 형광펜으로 묶는다(2026-12-15. 그 전에는 글자 조각마다 따로 찾아서, 사이에 `코드`가 든 형광펜은 `==`가 그대로 보이고 다른 문장에 밑줄이 그어졌다).
    var HL_BLOCK = 'p, li, td, th, dd, dt, h4, h5, h6, summary';
    var hlBlockOf = function (t) { return t.parentElement.closest(HL_BLOCK) || t.parentElement; };
    var hlSkip = function (t) { return !!t.parentElement.closest('pre, code'); };
    var walker = document.createTreeWalker(lecture, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        return n.data.indexOf('==') < 0 || hlSkip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var hlBlocks = [];
    while (walker.nextNode()) {
      var hlBlock = hlBlockOf(walker.currentNode);
      if (hlBlocks.indexOf(hlBlock) < 0) hlBlocks.push(hlBlock);
    }
    hlBlocks.forEach(function (block) {
      // 이 문단의 코드 밖 글자에서 `=`가 꼭 두 개인 자리를 문서 차례로 모은다
      var tw = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
        acceptNode: function (t) {
          return hlSkip(t) || hlBlockOf(t) !== block ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      var spots = [];
      while (tw.nextNode()) {
        var re = /(^|[^=])==(?!=)/g, m;
        while ((m = re.exec(tw.currentNode.data))) {
          spots.push({ node: tw.currentNode, at: m.index + m[1].length });
          re.lastIndex = m.index + m[1].length + 2;
        }
      }
      // 앞에서부터 여는 자리와 닫는 자리를 짝짓는다. 사이가 비었거나 줄이 바뀌면 여는 자리를 글자로 두고 다음 자리부터 다시 짝짓는다
      var pairs = [];
      for (var i = 0; i + 1 < spots.length;) {
        var r = document.createRange();
        r.setStart(spots[i].node, spots[i].at + 2);
        r.setEnd(spots[i + 1].node, spots[i + 1].at);
        var inner = r.toString();
        if (!inner || inner.indexOf('\n') >= 0) { i += 1; continue; }
        pairs.push([spots[i], spots[i + 1]]);
        i += 2;
      }
      // 뒤의 짝부터 바꿔야 앞의 짝이 적어 둔 자리가 그대로 남는다
      for (var k = pairs.length - 1; k >= 0; k--) {
        var open = pairs[k][0], close = pairs[k][1];
        var range = document.createRange();
        range.setStart(open.node, open.at + 2);
        range.setEnd(close.node, close.at);
        var mark = document.createElement('mark');
        mark.className = 'hl';
        mark.appendChild(range.extractContents());
        range.insertNode(mark);
        // 닫는 `==`는 형광펜 바로 뒤의 글자 조각 맨 앞에, 여는 `==`는 여는 조각의 끝에 남아 있다
        var tail = open.node === close.node ? mark.nextSibling : close.node;
        if (tail && tail.nodeType === 3 && tail.data.slice(0, 2) === '==') tail.deleteData(0, 2);
        if (open.node.data.slice(open.at, open.at + 2) === '==') open.node.deleteData(open.at, 2);
      }
    });

    // 문장 속 운영체제 표시: `[윈도우·우분투: `Ctrl+S`][맥: `Cmd+S`]`를 운영체제마다의 조각(os-word)으로 바꾼다.
    // 코드 안의 글자는 읽지 않고, 같은 문단에서 닫히지 않은 표시는 글자 그대로 둔다. 안에 든 다른 대괄호는 짝을 세어 건너뛴다
    var osName = '(?:' + Object.keys(OS_NAMES).join('|') + ')';
    var osOpen = new RegExp('\\[\\s*(' + osName + '(?:\\s*[·,]\\s*' + osName + ')*)\\s*:\\s*', 'ig');
    var osBlocks = [];
    var osWalk = document.createTreeWalker(lecture, NodeFilter.SHOW_TEXT);
    while (osWalk.nextNode()) {
      var osText = osWalk.currentNode;
      osOpen.lastIndex = 0;
      if (hlSkip(osText) || !osOpen.test(osText.data)) continue;
      var osBlock = osText.parentElement.closest(HL_BLOCK + ', figcaption, .sx-text');
      if (osBlock && osBlocks.indexOf(osBlock) < 0) osBlocks.push(osBlock);
    }
    osBlocks.forEach(function (block) {
      var tw = document.createTreeWalker(block, NodeFilter.SHOW_TEXT), found = [], cur = null;
      while (tw.nextNode()) {
        var node = tw.currentNode, at = 0;
        if (hlSkip(node)) continue;
        while (at < node.data.length) {
          if (!cur) {
            osOpen.lastIndex = at;
            var m = osOpen.exec(node.data);
            if (!m) break;
            cur = { node: node, at: m.index, len: m[0].length, os: osOf(m[1]), depth: 0 };
            at = m.index + m[0].length;
            continue;
          }
          var ch = node.data.charAt(at);
          if (ch === '[') cur.depth += 1;
          else if (ch === ']' && cur.depth) cur.depth -= 1;
          else if (ch === ']') { cur.end = node; cur.endAt = at; found.push(cur); cur = null; }
          at += 1;
        }
      }
      // 뒤의 표시부터 바꿔야 앞의 표시가 적어 둔 자리가 그대로 남는다
      found.reverse().forEach(function (f) {
        f.end.deleteData(f.endAt, 1);
        var range = document.createRange();
        range.setStart(f.node, f.at + f.len);
        range.setEnd(f.end, f.endAt);
        var word = document.createElement('span'); word.className = 'os-word';
        word.appendChild(range.extractContents());
        range.insertNode(word);
        f.node.deleteData(f.at, f.len);
        word._os = f.os; osParts.push(word);
      });
    });
  }
  if (foldAll && folds.length) {
    foldAll.hidden = false;
    syncFoldAll();
    foldAll.addEventListener('click', function () {
      // 화면에 보이는 맨 위 강의 장 제목을 기억했다가, 접거나 편 뒤 그 제목이 같은 자리에 오게 한다.
      // 긴 강의 장 중간을 읽고 있어 화면에 강의 장 제목이 없으면, 읽던 강의 장의 제목을 화면 맨 위(24px)에 둔다
      var anchor = null, before = 0;
      folds.forEach(function (s) {
        var r = s.querySelector('.sx-h').getBoundingClientRect();
        if (!anchor && r.bottom > 0 && r.top < window.innerHeight) { anchor = s.querySelector('.sx-h'); before = r.top; }
      });
      if (!anchor) folds.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (!anchor && r.top <= 0 && r.bottom > 0) { anchor = s.querySelector('.sx-h'); before = 24 + (osBar ? osBar.getBoundingClientRect().bottom : 0); }
      });
      var open = foldAll.textContent !== '모두 접기';
      folds.forEach(function (s) { setFold(s, open); });
      syncFoldAll();
      if (anchor) window.scrollBy(0, anchor.getBoundingClientRect().top - before);
    });
  }

  // 고르지 않은 운영체제의 낱말을 뺀 글
  function osSeen(el) {
    if (!el.querySelector('.os-off')) return el.textContent;
    var copy = el.cloneNode(true);
    copy.querySelectorAll('.os-off').forEach(function (x) { x.remove(); });
    return copy.textContent;
  }

  // 그림 설명과 강의 목록의 글은 마크다운을 거치지 않아 백틱이 글자로 남는다. `이름`을 본문의 인라인 코드와 같은 모양으로 바꾼다
  document.querySelectorAll('.article figcaption, .lec-card-body :is(strong, span), .arch-title').forEach(function (el) {
    var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), list = [], node;
    while ((node = walk.nextNode())) if (/`[^`]+`/.test(node.data) && !node.parentElement.closest('code')) list.push(node);
    list.forEach(function (x) {
      var box = document.createDocumentFragment();
      x.data.split(/`([^`]+)`/).forEach(function (s, i) {
        if (!s) return;
        if (i % 2 === 0) { box.appendChild(document.createTextNode(s)); return; }
        var code = document.createElement('code');
        code.textContent = s;
        box.appendChild(code);
      });
      x.replaceWith(box);
    });
  });

  // 표를 가로 스크롤 상자로 감싼다
  document.querySelectorAll('.article table').forEach(function (t) {
    if (t.parentElement.classList.contains('table-wrap')) return;
    var w = document.createElement('div');
    w.className = 'table-wrap';
    t.parentNode.insertBefore(w, t);
    w.appendChild(t);
  });

  // 표의 짧은 칸 맞추기: 칸의 한 줄 너비(가장 긴 글을 한 줄에 놓은 너비, 머리 칸 포함)가 표 너비의 SHORT_SHARE 이하이고
  // 표에서 가장 넓은 칸의 한 줄 너비의 절반 이하이면 짧은 칸으로 보고 그 너비만 쓴다(작업 261028-31, 261103-21).
  // 나머지 칸은 table-layout: fixed가 남은 너비를 같게 나눈다. 모든 칸이 짧거나 길면 모든 칸을 같게 둔다(작업 261028-09).
  // 글자 수로 가르면 "Anthropic" 9자와 "Claude 앱(claude.ai)" 19자가 경계를 넘어 칸 폭이 어긋났다
  var SHORT_SHARE = 1 / 3;
  var measure = document.createElement('canvas').getContext('2d');
  function fitTables() {
  document.querySelectorAll('.article table').forEach(function (t) {
    var tw = t.parentElement.clientWidth;
    if (!tw) return;
    var auto = t.querySelector('colgroup[data-auto]');
    if (auto) auto.parentNode.removeChild(auto);
    t.style.width = '';
    if (!t.rows.length || t.querySelector('colgroup')) return;
    var n = t.rows[0].cells.length, need = [], short = 0, pxs = [];
    for (var c = 0; c < n; c++) {
      var px = 0;
      for (var r = 0; r < t.rows.length; r++) {
        var cell = t.rows[r].cells[c];
        if (!cell) continue;
        var text = osSeen(cell).trim(), cs = getComputedStyle(cell);
        measure.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        px = Math.max(px, measure.measureText(text).width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 12);
      }
      pxs.push(px);
    }
    var longest = Math.max.apply(null, pxs);
    pxs.forEach(function (px) {
      var isShort = px <= tw * SHORT_SHARE && px * 2 <= longest;
      need.push(isShort ? px : 0);
      if (isShort) short++;
    });
    if (short > 0 && short < n) setCols(t, need);
    keepWords(t, n, tw);
  });
  }
  function setCols(t, widths) {
    var old = t.querySelector('colgroup[data-auto]');
    if (old) old.remove();
    var base = parseFloat(getComputedStyle(t).fontSize);
    var cg = document.createElement('colgroup');
    cg.setAttribute('data-auto', '1');
    widths.forEach(function (px) {
      var col = document.createElement('col');
      if (px) col.style.width = (px / base).toFixed(2) + 'em';
      cg.appendChild(col);
    });
    t.insertBefore(cg, t.firstChild);
  }
  // 낱말이 칸보다 길면 낱말 가운데에서 줄이 꺾인다("example.c"와 "om"). 그런 칸이 있는 표만 칸 너비를 다시 나눈다.
  // 1) 가장 긴 낱말이 드는 너비를 칸마다 먼저 주고, 남은 너비를 다른 칸이 지금 비율대로 나눈다.
  // 2) 그래도 모자라면 긴 경로와 이름을 구분 기호(\ / _ , = .)의 뒤와 여는 괄호의 앞에서 꺾는다. 확장자는 떼지 않는다. 3) 그래도 모자라면 표를 넓혀 옆으로 민다(.table-wrap)
  function colWidths(t, n) {
    var w = [];
    for (var c = 0; c < n; c++) w.push(t.rows[0].cells[c] ? t.rows[0].cells[c].getBoundingClientRect().width : 0);
    return w;
  }
  function wordWidths(t, n) {
    t.classList.add('fit-words');
    var w = colWidths(t, n);
    t.classList.remove('fit-words');
    return w;
  }
  // 꺾을 자리에 글에 없는 글자(\u0001)를 끼운 뒤 그 글자로 나눈다
  function cut(s) {
    return s.replace(/([\\\/_,=])(?=\S)/g, '$1\u0001').replace(/\.(?=[A-Z]|[a-z]\w{4})/g, '.\u0001').replace(/(\w)(?=\()/g, '$1\u0001').split('\u0001');
  }
  function splitNames(t) {
    if (t._split) return;
    t._split = true;
    var walk = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), list = [], node;
    while ((node = walk.nextNode())) if (cut(node.data).length > 1) list.push(node);
    list.forEach(function (x) {
      var box = document.createDocumentFragment();
      cut(x.data).forEach(function (s, i) { if (i) box.appendChild(document.createElement('wbr')); box.appendChild(document.createTextNode(s)); });
      x.replaceWith(box);
    });
  }
  function keepWords(t, n, tw) {
    var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    var now = colWidths(t, n), word = wordWidths(t, n);
    if (!word.some(function (w, i) { return w > now[i] + .5; })) return;
    if (sum(word) > tw) { splitNames(t); word = wordWidths(t, n); }
    // em으로 적을 때의 반올림에 낱말이 걸리지 않게 1px를 더한다
    word = word.map(function (w) { return Math.ceil(w) + 1; });
    if (sum(word) >= tw) { setCols(t, word); if (sum(word) > tw) t.style.width = sum(word) + 'px'; return; }
    var fixed = word.map(function () { return false; }), out, again = true;
    while (again) {
      again = false;
      var left = tw - sum(word.filter(function (w, i) { return fixed[i]; })), free = sum(now.filter(function (w, i) { return !fixed[i]; }));
      out = now.map(function (w, i) { return fixed[i] ? word[i] : w * left / free; });
      out.forEach(function (w, i) { if (!fixed[i] && w < word[i]) { fixed[i] = true; again = true; } });
    }
    setCols(t, out);
  }
  // 칸 너비는 글꼴이 다 받아진 뒤와 테마를 바꿀 때 다시 정하고, 잰 너비에 여유 8px를 더한다. 문서 테마의 명조체가 헥사의 글꼴보다 넓어, 헥사로 정한 너비에서 문서 테마로 바꾸면 "하는 일"이 줄 꺾였다(2026-11-01)
  fitTables();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTables);
  // 화면 너비가 바뀌면(휴대폰을 돌릴 때 등) 낱말이 드는 너비를 다시 잰다
  var fitWidth = window.innerWidth, fitTimer;
  window.addEventListener('resize', function () {
    if (window.innerWidth === fitWidth) return;
    fitWidth = window.innerWidth;
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitTables, 150);
  });
  document.addEventListener('site-theme-change', function () {
    fitTables();
    if (document.fonts && document.fonts.ready) requestAnimationFrame(function () { document.fonts.ready.then(fitTables); });
  });

  // 잠긴 강의 그림 풀기: 배포가 잠긴 강의의 그림을 <이름>.enc로 암호화하고, 그 열쇠를 페이지와 함께 암호화한 meta image-key에 넣는다.
  // 페이지가 풀린 뒤 그림 자리가 화면에 가까워지면 받아 풀고 blob 주소로 건다. 본문만 잠기고 그림은 평문으로 공개됐기 때문이다(작업 261028-43)
  var encImgs = document.querySelectorAll('img[data-enc-src]');
  if (encImgs.length) {
    var keyMeta = document.querySelector('meta[name="image-key"]');
    var keyHex = ((keyMeta && keyMeta.getAttribute('content')) || '').match(/../g) || [];
    var keyBytes = new Uint8Array(keyHex.map(function (h) { return parseInt(h, 16); }));
    var keyP = window.crypto && crypto.subtle && keyBytes.length === 32
      ? crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt'])
      : Promise.reject(new Error('그림 열쇠가 없다'));
    keyP.catch(function () {});
    var encFail = function (img) {
      var note = document.createElement('p');
      note.className = 'enc-img-fail';
      note.textContent = '그림을 열지 못했습니다. 페이지를 새로 고쳐 비밀번호를 다시 넣어 주세요.';
      img.insertAdjacentElement('afterend', note);
    };
    var encLoad = function (img) {
      Promise.all([keyP, fetch(img.getAttribute('data-enc-src')).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })])
        .then(function (v) { var b = new Uint8Array(v[1]); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, v[0], b.slice(12)); })
        .then(function (plain) { img.src = URL.createObjectURL(new Blob([plain], { type: img.getAttribute('data-enc-type') || '' })); })
        .catch(function () { encFail(img); });
    };
    if ('IntersectionObserver' in window) {
      var encIo = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { encIo.unobserve(e.target); encLoad(e.target); } });
      }, { rootMargin: '800px 0px' });
      encImgs.forEach(function (img) { encIo.observe(img); });
    } else {
      encImgs.forEach(encLoad);
    }
  }

  // 그림 크게 보기: 본문 그림(.sx-img)을 누르면 어두운 바탕 위에 크게 띄우고, 오른쪽 위 닫기 버튼, 바깥 누르기, Esc로 닫는다.
  // 그림 아래에는 캡션을 둔다. 가로로 긴 그림과 화면 캡처의 작은 글자를 휴대폰에서도 읽게 하기 위해서다(작업 261028-34)
  var zoomImgs = document.querySelectorAll('.article .sx-img img');
  if (zoomImgs.length) {
    var zoom = document.createElement('div');
    zoom.className = 'img-zoom';
    zoom.hidden = true;
    zoom.setAttribute('role', 'dialog');
    zoom.setAttribute('aria-modal', 'true');
    zoom.setAttribute('aria-label', '그림 크게 보기');
    zoom.innerHTML = '<button type="button" class="img-zoom-close" aria-label="닫기">&times;</button><img alt=""><p class="img-zoom-cap"></p>';
    document.body.appendChild(zoom);
    var zImg = zoom.querySelector('img'), zCap = zoom.querySelector('.img-zoom-cap'), zClose = zoom.querySelector('.img-zoom-close'), zFrom = null;
    var closeZoom = function () {
      if (zoom.hidden) return;
      zoom.hidden = true;
      document.documentElement.classList.remove('img-zoom-open');
      if (zFrom) zFrom.focus();
    };
    zoomImgs.forEach(function (img) {
      img.setAttribute('tabindex', '0');
      var open = function () {
        var fig = img.closest('figure');
        var cap = fig && fig.querySelector('figcaption');
        zImg.src = img.currentSrc || img.src;
        zImg.alt = img.alt || '';
        zCap.textContent = cap ? osSeen(cap).trim() : (img.alt || '');
        zCap.hidden = !zCap.textContent;
        zFrom = img;
        zoom.hidden = false;
        document.documentElement.classList.add('img-zoom-open');
        zClose.focus();
      };
      img.addEventListener('click', open);
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    zoom.addEventListener('click', closeZoom);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeZoom(); });
  }

  // 코드 색: 코드 블록의 language-<이름> class를 highlight.js 언어 이름으로 바꾼 뒤 칠하고 복사 버튼을 단다
  var langMap = { shell: 'bash', bash: 'bash', powershell: 'powershell', sql: 'sql', text: 'plaintext', claude: 'plaintext', chatgpt: 'plaintext', python: 'python', javascript: 'javascript', html: 'xml', css: 'css', json: 'json', yaml: 'yaml', csharp: 'csharp' };
  document.querySelectorAll('.article pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    if (!code) return;
    var m = (code.className || '').match(/language-([\w-]+)/);
    var lang = m ? m[1] : 'text';
    code.className = 'language-' + (langMap[lang] || lang);
    if (window.hljs) { try { window.hljs.highlightElement(code); } catch (err) {} }

    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'copy-btn';
    copy.textContent = '복사';
    copy.addEventListener('click', function () {
      var text = code.innerText.replace(/\n$/, '');
      var done = function () {
        copy.textContent = '복사됨';
        copy.classList.add('done');
        setTimeout(function () { copy.textContent = '복사'; copy.classList.remove('done'); }, 1500);
      };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        ta.remove();
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
    pre.appendChild(copy);
  });

  // 오른쪽 목차: 강의 장 제목(.sx-h)과 그 아래 한 단계 제목으로 만든다(강의 장이 없으면 본문 제목 가운데 가장 큰 단계와 그 아래 한 단계).
  // 누른 제목이 접힌 강의 장 안에 있으면 그 강의 장을 먼저 펼친 뒤 이동한다.
  var toc = document.querySelector('.toc');
  var heads = [], tocLinks = [];
  if (lecture && toc) {
    heads = Array.prototype.filter.call(lecture.querySelectorAll('h1, h2, h3, h4'), function (h) {
      return h.textContent.trim();
    });
    var outer = heads.filter(function (h) { return !h.closest('.sx-body'); });
    var topLv = Math.min.apply(null, (outer.length ? outer : heads).map(function (h) { return +h.tagName.charAt(1); }));
    heads = heads.filter(function (h) { var lv = +h.tagName.charAt(1); return lv >= topLv && lv <= topLv + 1; });
    if (heads.length < 2) {
      heads = [];
      toc.closest('.post-wrap').classList.add('no-toc');
    } else {
      var ol = toc.querySelector('.toc-list');
      var group = -1;
      heads.forEach(function (h, i) {
        if (!h.id) h.id = 'section-' + (i + 1);
        var li = document.createElement('li');
        if (+h.tagName.charAt(1) > topLv) li.className = 'lv2'; else group++;
        li.setAttribute('data-group', group);
        var a = document.createElement('a');
        a.href = '#' + encodeURIComponent(h.id);
        a.textContent = h.textContent.trim();
        a.title = a.textContent;  // 한 줄에서 잘린 항목도 마우스를 올리면 전체 이름을 보인다(UR06)
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var sec = h.closest('.sx-sec');
          if (sec && sec.classList.contains('sx-closed')) { setFold(sec, true); syncFoldAll(); }
          h.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (history.replaceState) history.replaceState(null, '', '#' + encodeURIComponent(h.id));
          setMenu(false);
        });
        li.appendChild(a);
        ol.appendChild(li);
        tocLinks.push(a);
        osTocs.push([h, li, a]);
      });
    }
  }

  // 고른 운영체제의 부분만 보이고, 보이는 것만 세어 장, 절, 그림 번호와 목차를 다시 맞춘다
  function osApply() {
    var off = function (el, yes) { el.classList.toggle('os-off', yes); };
    var isOff = function (el) { return el.classList.contains('os-off'); };
    var isClosing = function (el) {
      var label = el.querySelector(':scope > p:first-child > strong:first-child');
      return el.tagName === 'BLOCKQUOTE' && !!label && /^\s*([📌✔]\uFE0F?\s*정리|→\s*다음 (강의|주제))/u.test(label.textContent);
    };
    osParts.forEach(function (p) { off(p, p._os.indexOf(osNow) < 0); });
    // 글이 모두 숨은 문단, 칸이 아닌 목록 줄, 상자는 빈 자리가 남지 않게 함께 숨긴다. 상자의 이름은 글로 세지 않는다
    var rest = function (el) {
      var copy = el.cloneNode(true);
      copy.querySelectorAll('.os-off, .co-label, .co-icon').forEach(function (x) { x.remove(); });
      return copy.textContent.trim() || copy.querySelector('img') ? true : false;
    };
    lecture.querySelectorAll('.os-word').forEach(function (w) {
      var el = w.parentElement.closest('p, li');
      while (el && el !== lecture && /^(P|LI|UL|OL|BLOCKQUOTE)$/.test(el.tagName)) { off(el, !rest(el)); el = el.parentElement; }
    });
    lecture.querySelectorAll('.sx-os').forEach(function (g) { off(g, Array.prototype.every.call(g.children, isOff)); });
    // 내용이 모두 숨은 절과 장은 제목도 숨긴다. 강의를 마치는 상자(정리, 다음 강의, 다음 주제)는 강의 전체의 것이라 마지막 절의 내용으로 세지 않는다
    var chap = 0;
    folds.forEach(function (s, at) {
      var items = Array.prototype.slice.call(s._body.children), all = items.length;
      while (at === folds.length - 1 && items.length && isClosing(items[items.length - 1])) items.pop();
      items.forEach(function (h, i) {
        if (h.tagName !== 'H3') return;
        var end = i + 1;
        while (end < items.length && items[end].tagName !== 'H3') end += 1;
        var under = items.slice(i + 1, end);
        off(h, under.length > 0 && under.every(isOff));
      });
      // 마지막 장이 모두 숨어도 마치는 상자는 남아야 하므로 장의 머리만 숨긴다
      var gone = items.length > 0 && items.every(isOff);
      off(s, gone && items.length === all);
      off(s.querySelector('.sx-head'), gone);
      if (gone || !s._no) return;
      chap += 1;
      s.querySelector('.sx-num').textContent = chap + '.';
      var no = 0;
      items.forEach(function (h) {
        if (h.tagName === 'H3' && !isOff(h)) h.querySelector('.sx-subnum').textContent = chap + '.' + (++no);
      });
    });
    var fig = 0;
    osFigures.forEach(function (f) {
      // 캡션에 표시가 있으면 그림의 대체 글도 보이는 캡션과 같게 한다
      var cap = f[0].querySelector('figcaption'), pic = f[0].querySelector('img');
      if (pic && cap.querySelector('.os-word')) pic.alt = osSeen(cap).replace(f[1].textContent, '').trim();
      if (!f[0].closest('.os-off')) f[1].textContent = f[1].textContent.replace(/-\d+\.$/, '-' + (++fig) + '.');
    });
    osTocs.forEach(function (t) {
      off(t[1], !!t[0].closest('.os-off'));
      t[2].textContent = t[2].title = t[0].textContent.trim();
    });
    osBar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.value === osNow ? 'true' : 'false'); });
    fitTables();
  }
  if (osParts.length) {
    try { osNow = localStorage.getItem('site-os') || osNow; } catch (e) {}
    if (!OS_LIST.some(function (o) { return o[0] === osNow; })) osNow = 'win';
    osBar = document.createElement('div'); osBar.className = 'os-bar';
    osBar.setAttribute('role', 'group'); osBar.setAttribute('aria-label', '내 운영체제');
    osBar.innerHTML = '<span class="os-bar-name">내 운영체제</span><span class="os-bar-set">' + OS_LIST.map(function (o) {
      return '<button type="button" value="' + o[0] + '">' + o[1] + '</button>';
    }).join('') + '</span>';
    lecture.parentNode.insertBefore(osBar, lecture);
    lecture.parentNode.classList.add('has-os');
    osBar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || b.value === osNow) return;
      // 단추 줄 아래에서 읽던 대목을 기억했다가 바꾼 뒤에도 같은 자리에 오게 한다. 그 대목이 숨으면 다음에 보이는 대목을 쓴다
      var line = osBar.getBoundingClientRect().bottom;
      var spots = Array.prototype.map.call(lecture.querySelectorAll('.sx-h, .sx-body > *'), function (el) { return [el, el.getBoundingClientRect()]; })
        .filter(function (s) { return s[1].height > 0 && s[1].bottom > line; });
      osNow = b.value;
      try { localStorage.setItem('site-os', osNow); } catch (e2) {}
      osApply();
      var keep = spots.filter(function (s) { return s[0].offsetParent !== null; })[0];
      if (keep) window.scrollBy(0, keep[0].getBoundingClientRect().top - keep[1].top);
      onScroll();
    });
    osApply();
  }

  // 스크롤: 읽은 정도 막대, 맨 위로 버튼, 목차의 지금 위치
  var bar = document.querySelector('.progress span');
  var toTop = document.querySelector('.to-top');
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (toTop) toTop.classList.toggle('show', y > 600);
    if (tocLinks.length) {
      var cur = 0;
      heads.forEach(function (h, i) { if (h.offsetParent !== null && h.getBoundingClientRect().top < 140) cur = i; });
      tocLinks.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
      // 강의 절은 지금 읽는 강의 장 것만 펼친다. 강의 장마다 강의 절을 두면 목차가 화면보다 길어져 지금 위치가 칸 밖으로 숨기 때문이다(UR6)
      var g = tocLinks[cur].parentNode.getAttribute('data-group');
      tocLinks.forEach(function (a) {
        var li = a.parentNode;
        if (li.classList.contains('lv2')) li.classList.toggle('open', li.getAttribute('data-group') === g);
      });
      // 강의 절이 많아 목차가 칸보다 길면 칸을 움직여 지금 위치 항목이 칸 안에 보이게 한다(UR6)
      var box = tocLinks[cur].closest('.toc-inner');
      if (box && box.scrollHeight > box.clientHeight) {
        var br = box.getBoundingClientRect(), ar = tocLinks[cur].getBoundingClientRect();
        if (ar.top < br.top + 56 || ar.bottom > br.bottom - 32) box.scrollTop += ar.top - br.top - box.clientHeight / 3;
      }
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startSite); else startSite();
