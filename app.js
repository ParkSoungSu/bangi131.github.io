(() => {
  'use strict';
  const d = window.SITE_DATA;
  if(d.enableLegacy3D!==false){const towerLink=document.createElement('a');towerLink.textContent='대표동 상세 모델 ↗';towerLink.className='model-launch';towerLink.href=location.protocol==='file:'?'./대표동-정밀모델.html':'./model-study.html';document.querySelector('.hero-content').append(towerLink);}
  const memberLink=document.createElement('a');memberLink.textContent='조합원 공간 🔒';memberLink.href='./members.html';document.querySelector('#nav').append(memberLink);
  if(location.protocol==='file:')memberLink.addEventListener('click',event=>{event.preventDefault();alert('회원 기능은 서버가 필요합니다. 프로젝트 ZIP을 압축 해제하고 start.cmd를 실행한 뒤 http://127.0.0.1:8080/members.html 을 열어주세요. 공개 홈페이지는 이 파일에서 계속 보실 수 있습니다.');});
  const $ = s => document.querySelector(s);
  const el = (tag, text, cls) => {const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
  document.querySelectorAll('[data-name]').forEach(n=>n.textContent=d.name);
  document.title=`${d.name} | 도시의 다음 장`;
  $('#sample-label').textContent=d.label;
  d.headline.forEach((line,i)=>{if(i)$('#hero-title').append(document.createElement('br'));$('#hero-title').append(document.createTextNode(line));});
  $('#hero-intro').textContent=d.intro; $('#disclaimer').textContent=d.disclaimer;
  $('#hero-image').src=d.heroImage;$('#hero-image').alt=d.heroAlt;
  if(d.heroWidth&&d.heroHeight){$('#hero-image').width=d.heroWidth;$('#hero-image').height=d.heroHeight;$('#hero-image').style.aspectRatio=d.heroWidth+'/'+d.heroHeight;}
  const aerialFigure=el('figure',undefined,'aerial-figure');
  const aerialButton=el('button',undefined,'aerial-button');aerialButton.type='button';aerialButton.setAttribute('aria-label','콘셉트 조감도 크게 보기');
  const aerialImage=el('img');aerialImage.src=d.heroImage;aerialImage.alt=d.heroAlt;aerialImage.loading='lazy';
  aerialButton.append(aerialImage,el('span','조감도 크게 보기 ↗'));aerialFigure.append(aerialButton,el('figcaption','홍보용 콘셉트 조감도 · 실제 계획과 다를 수 있음'));
  $('.vision-visual').replaceWith(aerialFigure);
  const aerialDialog=el('dialog',undefined,'aerial-dialog');
  const aerialClose=el('button','✕','dialog-close');aerialClose.setAttribute('aria-label','조감도 닫기');
  const fullAerial=el('img');fullAerial.src=d.heroImage;fullAerial.alt=d.heroAlt;
  aerialDialog.append(aerialClose,fullAerial,el('p','홍보용 제안 이미지 · 실제 계획·구조·롯데타워 조망 미확인','fine'));document.body.append(aerialDialog);
  const openAerial=(src,alt,note='홍보용 제안 이미지 · 실제 계획·구조·롯데타워 조망 미확인')=>{fullAerial.src=src;fullAerial.alt=alt;aerialDialog.querySelector('p').textContent=note;aerialDialog.showModal();};
  // Hotspots use image percentages inside an uncropped, responsive image box.
  const hero=$('.hero');hero.classList.add('interactive-hero');
  const stage=el('div',undefined,'community-stage');
  const heroImg=$('#hero-image');heroImg.before(stage);stage.append(heroImg);
  stage.setAttribute('aria-label','시설 위치를 선택하면 상세 이미지를 확인할 수 있는 조감도');
  const help=el('p','시설 표시에 마우스를 올리거나 터치해 보세요.','community-help');stage.append(help);
  const panel=el('section',undefined,'community-preview');panel.hidden=true;panel.id='community-preview';panel.setAttribute('aria-label','커뮤니티시설 상세 이미지');
  const panelHeader=el('div',undefined,'community-preview-heading'),panelTitle=el('h2');panelTitle.id='community-preview-title';panel.setAttribute('aria-labelledby',panelTitle.id);
  const close=el('button','✕','community-close');close.type='button';close.setAttribute('aria-label','시설 미리보기 닫기');panelHeader.append(panelTitle,close);
  const cards=el('div',undefined,'community-preview-cards');panel.append(panelHeader,cards,el('p','시설 및 창밖 전망은 제안 이미지이며 실제 계획과 다를 수 있습니다.','community-preview-note'));
  const status=el('span',undefined,'community-sr');status.setAttribute('role','status');stage.append(status);
  let active=null,hideTimer;const hotspotButtons=[];
  const cancelHide=()=>clearTimeout(hideTimer);
  function hideCommunity(){cancelHide();active=null;panel.hidden=true;hotspotButtons.forEach(b=>b.setAttribute('aria-expanded','false'));status.textContent='';}
  function showCommunity(group){cancelHide();if(active===group.id&&!panel.hidden)return;active=group.id;panel.hidden=false;panel.dataset.position=group.id;panelTitle.textContent=group.name;cards.replaceChildren();
    group.items.forEach(item=>{const button=el('button',undefined,'community-card');button.type='button';button.setAttribute('aria-label',item.name+' 이미지 확대');const image=el('img');image.src=item.src;image.alt=item.name+' 홍보용 제안 이미지';image.width=1672;image.height=941;button.append(image,el('span',item.name+' ↗'));button.addEventListener('click',()=>{hideCommunity();openAerial(item.src,item.name+' 제안 이미지 · 실제 계획 및 조망과 다를 수 있음');});cards.append(button);});
    hotspotButtons.forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.group===group.id)));status.textContent=group.name+' 시설 이미지 '+group.items.length+'장이 열렸습니다.';
  }
  const scheduleHide=()=>{cancelHide();hideTimer=setTimeout(()=>{if(!panel.contains(document.activeElement)&&!hotspotButtons.includes(document.activeElement))hideCommunity();},300);};
  (d.communityHotspots||[]).forEach(group=>{const button=el('button',undefined,'community-hotspot');button.type='button';button.style.left=group.x+'%';button.style.top=group.y+'%';button.dataset.group=group.id;button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',panel.id);button.setAttribute('aria-label',group.name+' '+group.hint+' 상세 이미지 보기');button.append(el('span','+','hotspot-dot'),el('span',group.name,'hotspot-label'));button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')showCommunity(group);});button.addEventListener('pointerleave',scheduleHide);button.addEventListener('focus',()=>showCommunity(group));button.addEventListener('click',()=>showCommunity(group));hotspotButtons.push(button);stage.append(button);});
  stage.append(panel);panel.addEventListener('pointerenter',cancelHide);panel.addEventListener('pointerleave',scheduleHide);stage.addEventListener('focusout',()=>setTimeout(()=>{if(!stage.contains(document.activeElement))hideCommunity();},0));
  close.addEventListener('click',hideCommunity);document.addEventListener('keydown',e=>{if(e.key==='Escape')hideCommunity();});document.addEventListener('pointerdown',e=>{if(!stage.contains(e.target))hideCommunity();});
  aerialButton.addEventListener('click',()=>openAerial(d.heroImage,d.heroAlt));
  if(d.sitePlanImage){
    const section=el('section',undefined,'section site-plan-section');section.id='site-plan';
    const heading=el('div',undefined,'section-heading');heading.append(el('h2','단지와 호실을 한눈에'),el('p','14개 동의 구성과 면적별 타입을 확인하세요.'));
    const figure=el('figure',undefined,'aerial-figure');const button=el('button',undefined,'aerial-button');button.type='button';button.setAttribute('aria-label','단지·호실 배치도 크게 보기');
    const image=el('img');image.src=d.sitePlanImage;image.alt=d.sitePlanAlt;image.loading='lazy';image.width=1536;image.height=1024;button.append(image,el('span','배치도 확대 ↗'));figure.append(button,el('figcaption',d.sitePlanNote,'fine'));
    const unitCounts=el('div',undefined,'site-unit-counts');unitCounts.setAttribute('aria-label','전용면적별 전체 단지 호실 수');
    (d.unitMix||[]).forEach(row=>{const card=el('div',undefined,'site-unit-count');card.dataset.area=row.area;card.append(el('span','전용 '+row.area+'㎡'),el('strong',row.count.toLocaleString('ko-KR')+'호실'));unitCounts.append(card);});
    const totalUnits=(d.unitMix||[]).reduce((sum,row)=>sum+row.count,0);const totalCard=el('div',undefined,'site-unit-count site-unit-total');totalCard.append(el('span','전체 단지 합계'),el('strong',totalUnits.toLocaleString('ko-KR')+'호실'));unitCounts.append(totalCard);
    section.append(el('p','SITE PLAN · UNIT TYPES','eyebrow'),heading,unitCounts,el('p','전용면적 기준 · 전체 단지의 계획 세대수입니다. 대표층의 호실 위치·색상 예시와는 구분해 확인해 주세요.','fine'),figure);$('#vision').before(section);
    const navLink=el('a','단지배치도');navLink.href='#site-plan';$('#nav').insertBefore(navLink,$('#nav').querySelector('[href="#vision"]'));
    const dialog=el('dialog',undefined,'site-plan-dialog');const close=el('button','닫기 ✕','site-plan-close');close.type='button';const zoom=el('button','원본 크기로 보기','site-plan-zoom');zoom.type='button';zoom.setAttribute('aria-pressed','false');
    const toolbar=el('div',undefined,'site-plan-toolbar');toolbar.append(el('strong','단지·호실 배치도'),zoom,close);
    const scroller=el('div',undefined,'site-plan-scroll');const full=el('img');full.src=d.sitePlanImage;full.alt=d.sitePlanAlt;scroller.append(full);dialog.append(toolbar,scroller,el('p',d.sitePlanNote,'fine'));document.body.append(dialog);
    button.onclick=()=>{scroller.classList.remove('original-size');zoom.setAttribute('aria-pressed','false');zoom.textContent='원본 크기로 보기';dialog.showModal();};
    zoom.onclick=()=>{const on=scroller.classList.toggle('original-size');zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'화면에 맞추기':'원본 크기로 보기';};close.onclick=()=>dialog.close();
  }
  if(d.unitFloorPlans?.length){
    const section=el('section',undefined,'section unit-plan-section');section.id='unit-plans';
    section.append(el('p','UNIT PLANS · PRIVATE AREA','eyebrow'),el('h2','전용면적별 내부 평면도'),el('p','타입을 선택하면 공간 구성을 크게 볼 수 있습니다.','fine'));
    const grid=el('div',undefined,'unit-plan-grid');
    d.unitFloorPlans.forEach(plan=>{
      const count=d.unitMix.find(x=>x.area===plan.area)?.count;
      const card=el('article',undefined,'unit-plan-card');card.append(el('h3','전용 '+plan.area+'㎡'),el('p',(count?count.toLocaleString('ko-KR')+'호실 · ':'')+plan.layout,'unit-plan-info'));
      const button=el('button',undefined,'unit-plan-image');button.type='button';button.setAttribute('aria-label','전용 '+plan.area+'㎡ 내부 평면도 확대');
      const image=el('img');image.src=plan.src;image.alt=plan.alt;image.loading='lazy';image.width=1448;image.height=1086;button.append(image,el('span','평면도 크게 보기 ↗'));
      button.onclick=()=>openAerial(plan.src,plan.alt,d.unitFloorPlanNote);card.append(button);grid.append(card);
    });section.append(grid,el('p',d.unitFloorPlanNote,'fine'));$('#vision').before(section);
    const link=el('a','내부평면도');link.href='#unit-plans';const links=el('p',undefined,'unit-plan-shortcut');links.append(link);$('#site-plan')?.append(links);
  }
  const gallery=el('div',undefined,'concept-gallery');
  (d.gallery||[]).forEach(item=>{
    const figure=el('figure',undefined,'concept-card');
    const button=el('button',undefined,'concept-image');button.type='button';button.setAttribute('aria-label',item.label+' 크게 보기');
    const img=el('img');img.src=item.src;img.alt=item.alt;img.loading='lazy';img.width=1672;img.height=941;
    button.append(img,el('span','크게 보기 ↗'));button.addEventListener('click',()=>openAerial(item.src,item.alt));
    const caption=el('figcaption');caption.append(el('span',item.label,'eyebrow'),el('h3',item.title));
    figure.append(button,caption);gallery.append(figure);
  });
  const facilityHeading=el('div',undefined,'facility-heading');facilityHeading.append(el('p','SKY COMMUNITY · FIVE EXPERIENCES','eyebrow'),el('h3','하늘에서 만나는 다섯 가지 일상'),el('p','헬스장 · 수영장 · 골프연습장 · 독서실 · 영화관','fine'));
  aerialFigure.after(facilityHeading,gallery,el('p',d.galleryNote||'시설 및 조망은 제안 이미지로 실제 계획과 다를 수 있습니다.','fine'));
  if(d.locationGuideImage){
    const figure=el('figure',undefined,'aerial-figure location-guide');
    const button=el('button',undefined,'aerial-button');button.type='button';button.setAttribute('aria-label','광역 위치와 주변 환경 지도 확대');
    const image=el('img');image.src=d.locationGuideImage;image.alt=d.locationGuideAlt;image.loading='lazy';image.width=1672;image.height=941;
    button.append(image,el('span','지도 확대 ↗'));button.onclick=()=>openAerial(d.locationGuideImage,d.locationGuideAlt,d.locationGuideNote);
    figure.append(button,el('figcaption',d.locationGuideNote,'fine'));$('#location .map-layout').before(figure);
  }
  $('#map-image').src=d.mapImage;$('#large-map').src=d.mapImage;
  d.facts.forEach(([k,v])=>{const row=el('div');row.append(el('dt',k),el('dd',v));$('#facts').append(row);});
  $('.overview-title .pill').textContent='제공 자료 기준 계획안';
  $('.overview>.fine').textContent=d.planNote||'사용자 제공 자료 기준 구상이며 인허가 미확인입니다.';
  if(d.unitMix){
    const section=el('section',undefined,'household-section');section.setAttribute('aria-labelledby','household-title');
    const heading=el('h3','주택형별 세대 구성');heading.id='household-title';const total=d.unitMix.reduce((sum,x)=>sum+x.count,0);
    section.append(el('p','HOUSEHOLD COMPOSITION','eyebrow'),heading,el('p','총 '+total.toLocaleString('ko-KR')+'세대 · 신규 구상 기준','household-total'));
    const table=el('table',undefined,'household-table');table.append(el('caption','사용자 제시 면적 유형별 세대수'));const head=el('thead'),hr=el('tr');
    ['면적 유형','세대수'].forEach(text=>{const th=el('th',text);th.scope='col';hr.append(th);});head.append(hr);table.append(head);const body=el('tbody');
    d.unitMix.forEach(row=>{const tr=el('tr'),th=el('th',row.area+'㎡');th.scope='row';tr.append(th,el('td',row.count.toLocaleString('ko-KR')+'세대'));body.append(tr);});table.append(body);
    const foot=el('tfoot'),fr=el('tr'),ft=el('th','합계');ft.scope='row';fr.append(ft,el('td',total.toLocaleString('ko-KR')+'세대'));foot.append(fr);table.append(foot);section.append(table);
    section.append(el('p','면적은 사용자 제시 유형이며 전용/공급 구분은 미확인입니다. 임대·조합·일반분양별 배분은 이번 구상에서 정하지 않았습니다.','fine'));
    $('#about').append(section);
  }
  d.location.forEach(x=>{const c=el('article');c.append(el('span',x.no,'card-number'),el('p',x.tag,'eyebrow'),el('h3',x.title),el('p',x.body));$('#location-cards').append(c);});
  d.visions.forEach(([no,title,body])=>{const c=el('article');c.append(el('span',no,'card-number'),el('h3',title),el('p',body));$('#visions').append(c);});
  const progress=$('#progress');progress.replaceChildren();
  const progressHeading=el('div',undefined,'section-heading');progressHeading.append(el('h2','추진현황'),el('p','상세 추진 내용과 자료는 승인된 조합원에게만 공개됩니다.','fine'));
  const progressBox=el('div',undefined,'public-progress');const progressStage=el('strong','공개 단계 미등록');progressBox.append(el('span','현재 공개 단계','eyebrow'),progressStage);
  const progressLink=el('a','조합원 상세보기 · 로그인 필요 ↗','button gold');progressLink.href='./progress.html';
  if(location.protocol==='file:')progressLink.onclick=e=>{e.preventDefault();alert('상세 추진현황은 서버에서 로그인 후 확인할 수 있습니다. 서버 홈페이지에서 조합원 상세보기를 눌러주세요.');};
  progress.append(progressHeading,progressBox,progressLink);
  if(location.protocol!=='file:')fetch('/api/progress/public',{credentials:'same-origin',cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(p=>{progressStage.textContent=p.stage;}).catch(()=>{progressStage.textContent='공개 단계를 불러오지 못했습니다.';});
  d.notices.forEach(x=>{const details=el('details');const summary=el('summary');summary.append(el('span',x.date),el('strong',x.title),el('b','+'));details.append(summary,el('p',x.body));$('#notices').append(details);});
  const menu=$('.menu');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');$('#nav').classList.toggle('open',open);});
  $('#nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 열기');$('#nav').classList.remove('open');}));
  // Boundary matched by shared street corners in the two user-supplied screenshots.
  const ns='http://www.w3.org/2000/svg';
  function areaMap(id) {
    const box=el('div',undefined,'area-map');
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox',`0 0 ${d.mapBoundary.width} ${d.mapBoundary.height}`);
    svg.setAttribute('aria-label','방이동131구역 사용자 표시 참고 경계');
    const image=document.createElementNS(ns,'image');
    image.setAttribute('href',d.mapImage);image.setAttribute('width',d.mapBoundary.width);image.setAttribute('height',d.mapBoundary.height);
    const polygon=document.createElementNS(ns,'polygon');
    polygon.setAttribute('points',d.mapBoundary.points);polygon.setAttribute('class','area-boundary');
    polygon.setAttribute('tabindex','0');polygon.setAttribute('role','button');
    polygon.setAttribute('aria-label',`${d.name} 임시 명칭, 구역 안내 표시`);
    polygon.setAttribute('aria-expanded','false');polygon.setAttribute('aria-controls',id+'-info');
    const tooltip=el('div',undefined,'area-tooltip');tooltip.id=id+'-info';
    tooltip.append(el('span','AREA GUIDE','eyebrow'),el('strong',d.name),el('small','임시 명칭 · 사용자 표시 참고 경계'),el('p','사용자가 표시한 범위를 기본지도에 대조해 옮겼습니다. 공식 구역 지정·경계·면적은 확인되지 않았습니다.'));
    svg.append(image,polygon);box.append(svg,tooltip);
    const toggle=()=>{const active=box.classList.toggle('selected');polygon.setAttribute('aria-expanded',String(active));};
    polygon.addEventListener('click',toggle);
    polygon.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}if(e.key==='Escape'){box.classList.remove('selected');polygon.setAttribute('aria-expanded','false');polygon.blur();}});
    return box;
  }
  const old=$('#map-preview');const preview=areaMap('preview');preview.id='map-preview';old.replaceWith(preview);
  $('#large-map').replaceWith(areaMap('expanded'));
  $('#map-open').addEventListener('click',()=>$('#map-dialog').showModal());
  const mapIntro=$('.map-layout>div');
  mapIntro.querySelector('p:not(.eyebrow)').textContent='구역에 마우스를 올리거나 터치해 안내를 확인하세요.';
  mapIntro.querySelector('.fine').textContent='사용자 표시 범위 대조 · 공식 구역도 아님 · 노후도 색상 생략';
  $('#contact-open').addEventListener('click',()=>$('#contact-dialog').showModal());
  document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});});
  $('#contact-form').addEventListener('submit',e=>{e.preventDefault();if(!$('#message').value.trim()){$('#form-result').textContent='문의 내용을 입력해 주세요.';return;}$('#form-result').textContent='샘플 작성이 확인되었습니다. 실제 전송·저장·접수는 이루어지지 않았습니다.';});
  $('#year').textContent=new Date().getFullYear();
})();
