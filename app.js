const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 펼치기')});
nav.querySelectorAll('a,button').forEach(el=>el.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 펼치기')}));
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(el=>{el.classList.remove('active');el.setAttribute('aria-pressed','false')});button.classList.add('active');button.setAttribute('aria-pressed','true');const category=button.dataset.filter;document.querySelectorAll('.model-card').forEach(card=>card.hidden=category!=='all'&&card.dataset.category!==category)}));
const offers=document.querySelector('.offer-extra'),showAll=document.querySelector('#showAllOffers');showAll.setAttribute('aria-expanded','false');showAll.addEventListener('click',()=>{offers.hidden=!offers.hidden;showAll.setAttribute('aria-expanded',String(!offers.hidden));showAll.textContent=offers.hidden?'전체 차종 보기 ＋':'대표 차종만 보기 −'});
const modal=document.querySelector('#modal'),title=document.querySelector('#modalTitle'),body=document.querySelector('#modalContent');
const modelOptions=['희망 차량 선택','C-Class','E-Class','S-Class','GLC','GLE','GLS','G-Class','전기차','기타 차량'];
const select=(label,values,selected='')=>{const wrap=document.createElement('div');const l=document.createElement('label');l.textContent=label;const field=document.createElement('select');field.setAttribute('aria-label',label);values.forEach(v=>{let o=document.createElement('option');o.textContent=v;o.selected=v===selected;field.append(o)});wrap.append(l,field);return wrap};
const note=(s)=>{const el=document.createElement('p');el.className='demo-note';el.textContent=s;return el};
const contact=(label,href,primary=false)=>{const a=document.createElement('a');a.className='btn '+(primary?'btn-gold':'btn-small');a.href=href;a.textContent=label;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}return a};const contacts=()=>{const row=document.createElement('div');row.className='dialog-contacts';row.append(contact('카카오톡 상담','https://open.kakao.com/me/benz',true),contact('전화 상담','tel:+821025182520'),contact('문자 문의','sms:+821025182520'));return row};
function showDialog(kind,model=''){
body.replaceChildren();
if(kind==='chat'){title.textContent='카카오톡 상담';body.append(note('정하은 SC에게 바로 상담을 요청하실 수 있습니다.'),contacts());}
if(kind==='models'){title.textContent=model+' 제원 · 옵션';body.append(select('세부 모델',model==='SUV'?['GLC','GLE','GLS','G-Class']:model==='세단'?['C-Class','E-Class','S-Class']:['전기차 모델 선택']),note('세부 제원과 옵션은 모델 및 연식에 따라 다릅니다. 선택하신 차량의 정확한 사양은 정하은 SC에게 문의해 주세요.'),contacts());}
if(kind==='quote'||kind==='drive'||kind==='service'){
title.textContent=kind==='quote'?'차량 견적 상담':kind==='drive'?'시승 신청':'서비스 예약';
body.append(select('희망 차량',modelOptions,model));
if(kind==='quote')body.append(select('구매 방식',['구매 방식 선택','현금','할부','리스','렌트']));
if(kind==='drive')body.append(select('방문 희망 시간',['시간대 선택','오전','오후','협의 후 결정']));
if(kind==='service')body.append(select('서비스 내용',['서비스 선택','정기점검','일반 정비','기타 문의']));
body.append(note(kind==='quote'?'선택하신 차량과 구매 방식을 전화, 문자 또는 카카오톡으로 알려주시면 맞춤 견적을 안내해 드립니다.':'선택하신 차량과 희망 일정을 전화, 문자 또는 카카오톡으로 알려주세요. 예약은 상담 후 확정됩니다.'),contacts());
}
modal.showModal();}
document.querySelectorAll('[data-dialog]').forEach(el=>el.addEventListener('click',()=>showDialog(el.dataset.dialog,el.dataset.model||'')));
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
