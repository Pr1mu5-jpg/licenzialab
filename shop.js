const PRODUCTS = [{"id": "kaspersky-standard", "title": "Kaspersky Standard", "price": 1890, "terms": "3 устройства · 1 год"}, {"id": "kaspersky-plus", "title": "Kaspersky Plus", "price": 2590, "terms": "3 устройства · 1 год"}, {"id": "kaspersky-premium", "title": "Kaspersky Premium", "price": 3490, "terms": "3 устройства · 1 год"}, {"id": "kaspersky-safe-kids", "title": "Kaspersky Safe Kids", "price": 1190, "terms": "Семейная лицензия · 1 год"}, {"id": "kaspersky-password-manager", "title": "Kaspersky Password Manager", "price": 990, "terms": "Подписка · 1 год"}, {"id": "kaspersky-who-calls", "title": "Kaspersky Who Calls", "price": 1090, "terms": "Подписка · 1 год"}, {"id": "drweb-security-space", "title": "Dr.Web Security Space", "price": 1720, "terms": "1 ПК · 1 год"}];
const ITEM_KEY = 'licenselab_demo_cart_v1';
function currency(n){return new Intl.NumberFormat('ru-RU').format(n)+' ₽'}
function getCart(){try{let raw=JSON.parse(localStorage.getItem(ITEM_KEY)||'{}');if(!raw||typeof raw!=='object'||Array.isArray(raw))return {};let out={};for(const p of PRODUCTS){let x=Number(raw[p.id]);if(Number.isSafeInteger(x)&&x>0)out[p.id]=Math.min(x,20)}return out}catch(e){return {}}}
function saveCart(cart){try{localStorage.setItem(ITEM_KEY,JSON.stringify(cart))}catch(e){}updateBadge()}
function updateBadge(){let n=Object.values(getCart()).reduce((a,b)=>a+b,0);document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent=n)}
function notify(message){const old=document.querySelector('.toast');if(old)old.remove();const a=document.createElement('div');a.className='toast';a.setAttribute('role','status');a.textContent=message;Object.assign(a.style,{position:'fixed',bottom:'22px',right:'20px',background:'#153a43',color:'white',padding:'14px 18px',borderRadius:'10px',zIndex:'1000',boxShadow:'0 12px 30px #1236',maxWidth:'300px'});document.body.appendChild(a);setTimeout(()=>a.remove(),2400)}
function track(name){if(typeof window.ym==='function'&&window.LICENCELAB_METRIKA_ID){window.ym(window.LICENCELAB_METRIKA_ID,'reachGoal',name)}}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){const id=add.getAttribute('data-add');if(!PRODUCTS.some(p=>p.id===id))return;const cart=getCart();cart[id]=Math.min(20,(cart[id]||0)+1);saveCart(cart);notify('Товар добавлен в корзину');track('add_to_cart')}});
function initCatalog(){const search=document.getElementById('catalog-search');if(!search)return;let cat='all';const buttons=[...document.querySelectorAll('[data-filter]')];const cards=[...document.querySelectorAll('[data-product-card]')];function apply(){const q=search.value.trim().toLocaleLowerCase('ru-RU');let shown=0;cards.forEach(card=>{const ok=(cat==='all'||card.dataset.category===cat)&&(card.dataset.search||'').includes(q);card.hidden=!ok;card.style.display=ok?'':'none';if(ok)shown++});const el=document.getElementById('no-products');if(el)el.style.display=shown?'none':'block';const count=document.getElementById('shown-count');if(count)count.textContent=shown}buttons.forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.filter;buttons.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});apply()}));search.addEventListener('input',apply);apply()}
function initCart(){const list=document.getElementById('cart-items');if(!list)return;const summary=document.getElementById('order-summary');const empty=document.getElementById('cart-empty');const form=document.getElementById('order-form');const totalEl=document.getElementById('cart-total');const countEl=document.getElementById('items-count');const outcome=document.getElementById('demo-outcome');const prefix=document.body.dataset.root||'';
function render(){let cart=getCart();let lines=PRODUCTS.filter(p=>cart[p.id]);let total=lines.reduce((a,p)=>a+p.price*cart[p.id],0);let count=lines.reduce((a,p)=>a+cart[p.id],0);list.textContent='';for(const p of lines){let row=document.createElement('article');row.className='cart-row';row.innerHTML=`<img src="${prefix}assets/${p.id}.svg" alt="" width="78" height="60" loading="lazy"><div><h3><a href="${prefix}products/${p.id}/">${p.title}</a></h3><p>${p.terms}</p><button class="remove-button" data-remove="${p.id}" type="button">Удалить</button></div><div class="cart-price"><strong>${currency(p.price*cart[p.id])}</strong><div class="cart-actions"><button class="qty-button" data-qty="-1" data-id="${p.id}" type="button" aria-label="Уменьшить количество ${p.title}">−</button><b>${cart[p.id]}</b><button class="qty-button" data-qty="1" data-id="${p.id}" type="button" aria-label="Увеличить количество ${p.title}">+</button></div></div>`;list.appendChild(row)}list.style.display=lines.length?'':'none';empty.style.display=lines.length?'none':'';summary.style.display=lines.length?'':'none';totalEl.textContent=currency(total);countEl.textContent=count;outcome.style.display='none'}
list.addEventListener('click',e=>{let button=e.target.closest('[data-remove], [data-qty]');if(!button)return;let id=button.dataset.remove||button.dataset.id;let cart=getCart();if(button.dataset.remove){delete cart[id]}else{cart[id]=(cart[id]||0)+Number(button.dataset.qty);if(cart[id]<=0)delete cart[id];if(cart[id]>20)cart[id]=20}saveCart(cart);render()});
if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;outcome.style.display='block';outcome.textContent='Демо-заказ сформирован. Никакие данные не отправлены, оплата не выполнялась, лицензия не выдаётся.';track('demo_order');outcome.scrollIntoView({behavior:'smooth',block:'nearest'})});render()}
function bootShop(){updateBadge();initCatalog();initCart();if(location.pathname.includes('/catalog'))track('catalog_view');if(location.pathname.includes('/products/'))track('product_view')}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootShop);else bootShop();


/* Дополнительные функции творческого задания №1 */
const SURVEY_KEY = 'licenselab_visitor_survey_v1';
function initDashboard(){
  const recommend=document.getElementById('recommend-btn');
  if(recommend){
    recommend.addEventListener('click',()=>{
      const need=document.getElementById('need-device').value;
      const level=document.getElementById('need-level').value;
      let id='kaspersky-standard', reason='Базовая защита компьютера.';
      if(need==='family'){id='kaspersky-safe-kids';reason='Семейные функции и родительский контроль.'}
      else if(need==='password'){id='kaspersky-password-manager';reason='Инструмент для хранения и управления паролями.'}
      else if(need==='phone'){id='kaspersky-who-calls';reason='Определение неизвестных номеров и предупреждения о спаме.'}
      else if(level==='extended'){id='kaspersky-plus';reason='Расширенный набор функций защиты и приватности.'}
      else if(level==='premium'){id='kaspersky-premium';reason='Более полный набор функций в линейке.'}
      const p=PRODUCTS.find(x=>x.id===id);
      document.getElementById('recommend-result').innerHTML=`<strong>Рекомендация: ${p.title}</strong><br>${reason}<br><a href="../products/${p.id}/">Открыть карточку →</a>`;
      track('dashboard_recommend');
    });
  }
  const prod=document.getElementById('calc-product'), qty=document.getElementById('calc-qty');
  if(prod&&qty){
    const fmt=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
    const update=()=>{
      let q=Math.max(1,Math.min(20,parseInt(qty.value||'1',10)||1));
      qty.value=q;
      document.getElementById('calc-unit').textContent=fmt(Number(prod.value));
      document.getElementById('calc-count').textContent=q;
      document.getElementById('calc-total').textContent=fmt(Number(prod.value)*q);
    };
    prod.addEventListener('change',update);qty.addEventListener('input',update);update();
    document.getElementById('calc-add').addEventListener('click',()=>{
      const selected=PRODUCTS.find(x=>x.price===Number(prod.value));
      if(!selected)return;
      const cart=getCart();cart[selected.id]=Math.min(20,(cart[selected.id]||0)+Number(qty.value));
      saveCart(cart);notify('Набор добавлен в демонстрационную корзину');track('dashboard_add_to_cart');
    });
  }
}
function initSurvey(){
  const form=document.getElementById('visitor-survey');if(!form)return;
  const status=document.getElementById('survey-status');
  const read=()=>{try{return JSON.parse(localStorage.getItem(SURVEY_KEY)||'null')}catch(e){return null}};
  const existing=read();
  if(existing&&existing.answers){
    for(const [name,value] of Object.entries(existing.answers)){
      const input=form.querySelector(`input[name="${name}"][value="${CSS.escape(value)}"]`);
      if(input)input.checked=true;
    }
    status.textContent='Ранее сохранённые ответы загружены из этого браузера.';
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const fd=new FormData(form), answers={catalog:fd.get('catalog'),info:fd.get('info'),intent:fd.get('intent')};
    const payload={project:'ЛицензияЛаб',savedAt:new Date().toISOString(),answers};
    try{localStorage.setItem(SURVEY_KEY,JSON.stringify(payload));status.textContent='Ответы сохранены на этом устройстве. Серверу они не передавались.';notify('Ответы опроса сохранены');track('survey_submit')}
    catch(err){status.textContent='Не удалось сохранить ответы: хранилище браузера недоступно.'}
  });
  document.getElementById('survey-reset').addEventListener('click',()=>{
    localStorage.removeItem(SURVEY_KEY);form.reset();status.textContent='Локально сохранённые ответы очищены.';
  });
  document.getElementById('survey-export').addEventListener('click',()=>{
    const payload=read();if(!payload){status.textContent='Сначала сохраните ответы.';return}
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='licenselab-survey-results.json';a.click();URL.revokeObjectURL(url);
  });
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-copy]');if(!b)return;
  const el=document.getElementById(b.dataset.copy);if(!el)return;
  navigator.clipboard?.writeText(el.innerText).then(()=>notify('Текст публикации скопирован')).catch(()=>notify('Скопируйте текст вручную'));
});
const previousBoot=bootShop;
bootShop=function(){previousBoot();initDashboard();initSurvey()};
