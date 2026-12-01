(() => {
 const nav=document.querySelector('.site-nav');
 if(nav){const toggle=nav.querySelector('.site-menu-toggle'),links=nav.querySelector('.site-nav-links');const close=()=>{links.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');nav.querySelectorAll('details').forEach(d=>d.open=false)};toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';links.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open))});links.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});document.addEventListener('click',e=>{if(!nav.contains(e.target))close()});nav.querySelectorAll('a').forEach(a=>{if(new URL(a.href).pathname===location.pathname&&a.getAttribute('href')!=='/')a.setAttribute('aria-current','page')});}
 if(new URLSearchParams(location.search).get('review')==='5'&&document.body.classList.contains('site-home')){
  const questions=['Что конкретно предлагается?','Кому и в каких ситуациях?','Какой результат можно получить?','Почему стоит читать дальше?','Что сделать прямо сейчас?'];
  const targets=['.hero-service','.hero .eyebrow','.hero .lead','.hero-trust','.hero .actions'];
  targets.forEach((s,i)=>{const el=document.querySelector(s);el.classList.add('review-tagged');const pin=document.createElement('span');pin.className='review-marker';pin.textContent=String(i+1);pin.setAttribute('aria-label',questions[i]);el.append(pin)});
  const legend=document.createElement('aside');legend.className='review-legend';legend.innerHTML='<strong>5 вопросов из видео</strong>'+questions.map((q,i)=>'<p><b>'+(i+1)+'</b><span>'+q+'</span></p>').join('')+'<small>Цифры нанесены только на рендер для обсуждения.</small>';document.body.append(legend);
 }
})();


/* Telegram discovery prompt: secondary, non-modal conversion. */
(() => {
 if (!document.body.matches('.site-home, .site-inner') || /\/(privacy(?:\.html)?|terms)(\/|$)/.test(location.pathname)) return;
 const KEY='ak_tg_discovery_seen_v1', SUPPRESS='ak_tg_diagnostic_intent_v1', WEEK=7*24*60*60*1000, DELAY=55000;
 let elapsed=0, last=performance.now(), active=!document.hidden, shown=false, stopped=false, panel;
 const read=(storage,key)=>{try{return storage.getItem(key)}catch{return null}};
 const write=(storage,key,value)=>{try{storage.setItem(key,value);return true}catch{return false}};
 const goal=(name)=>{try{if(typeof window.ym==='function')window.ym(111508227,'reachGoal',name,{path:location.pathname})}catch{}};
 const booking=(a)=>{try{const u=new URL(a.href,location.href);return u.hostname==='cal.com'||u.hostname==='app.cal.com'||(u.origin===location.origin&&u.hash==='#meeting')}catch{return false}};
 if(read(localStorage,KEY)&&Date.now()-Number(read(localStorage,KEY))<WEEK || read(sessionStorage,SUPPRESS)) return;
 const hide=(reason)=>{if(panel){panel.remove();panel=null}if(reason==='dismiss')goal('tg_popup_dismiss');stopped=true;clearInterval(timer)};
 const suppress=()=>{write(sessionStorage,SUPPRESS,'1');hide()};
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a&&booking(a))suppress()},true);
 document.addEventListener('focusin',e=>{const a=e.target.closest?.('a[href]');if(a&&booking(a))suppress()},true);
 const canShow=()=>!document.hidden&&!document.querySelector('dialog[open], [aria-modal="true"], .navlinks.is-open, .site-nav-links.is-open')&&!document.activeElement?.matches('input,textarea,select,[contenteditable="true"]')&&location.hash!=='#meeting';
 const show=()=>{
  if(shown||stopped||!canShow())return;
  if(!write(localStorage,KEY,String(Date.now()))) {stopped=true;clearInterval(timer);return;}
  shown=true;clearInterval(timer);
  const style=document.createElement('style');
  style.textContent=`
.ak-tg-prompt{position:fixed;right:24px;bottom:24px;z-index:45;box-sizing:border-box;width:min(385px,calc(100vw - 32px));max-height:calc(100dvh - 48px);overflow:auto;padding:26px 26px 22px;border:1px solid #b6c8b7;border-radius:22px;color:#18261f;background:#f5f8f1;background:linear-gradient(145deg,#fafcf5f5,#e6eee4f5);backdrop-filter:blur(18px);box-shadow:inset 0 1px 0 #fff,0 12px 38px #20372d30;font:15px/1.55 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif}
.ak-tg-prompt .ak-tg-label{display:block;color:#8a583e;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin:0 32px 12px 0}
.ak-tg-prompt h2{font:400 29px/1.12 'Iowan Old Style',Baskerville,Georgia,serif;letter-spacing:-.035em;margin:0 20px 12px 0}
.ak-tg-prompt p{margin:0 0 18px;color:#465048;font-size:14px;line-height:1.55}
.ak-tg-prompt .ak-tg-close{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;border-radius:50%;background:#fff8;color:#20372d;font:26px/44px Arial,sans-serif;cursor:pointer}
.ak-tg-prompt .ak-tg-link{display:flex;align-items:center;justify-content:center;min-height:48px;padding:12px 16px;border:1px solid #557868;border-radius:12px;background:linear-gradient(145deg,#426957,#254c39 45%,#19372b);color:#fff;text-decoration:none;font-size:14px;font-weight:600;box-shadow:inset 0 1px 0 #c5ddba70,0 6px 15px #16342416;text-align:center}
.ak-tg-prompt .ak-tg-close:focus-visible,.ak-tg-prompt .ak-tg-link:focus-visible{outline:3px solid #9e6646;outline-offset:3px}
@media(max-width:700px){.ak-tg-prompt{right:16px;bottom:calc(94px + env(safe-area-inset-bottom,0px));max-height:calc(100dvh - 118px);padding:20px}.ak-tg-prompt h2{font-size:25px}}
@media(max-height:450px){.ak-tg-prompt{bottom:12px;max-height:calc(100dvh - 24px)}}
@media(prefers-reduced-motion:no-preference){.ak-tg-prompt{animation:ak-tg-appear .2s ease-out}@keyframes ak-tg-appear{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}
`;
  document.head.append(style);
  panel=document.createElement('aside');panel.className='ak-tg-prompt';panel.setAttribute('aria-labelledby','ak-tg-prompt-title');
  panel.innerHTML='<button type="button" class="ak-tg-close" aria-label="Закрыть предложение">×</button><span class="ak-tg-label">Telegram-канал</span><h2 id="ak-tg-prompt-title">Пока не готовы записаться на встречу?</h2><p>В моём Telegram-канале я пишу о психологии бизнеса, деньгах и профессиональном развитии. Вы можете познакомиться с моим подходом ближе.</p><a class="ak-tg-link" href="https://t.me/+Qm8II15hp6czMWZi" target="_blank" rel="noopener noreferrer">Читать Telegram-канал</a>';
  panel.querySelector('.ak-tg-close').addEventListener('click',()=>hide('dismiss'));
  panel.querySelector('.ak-tg-link').addEventListener('click',()=>{goal('tg_popup_click');hide()});
  document.body.append(panel);goal('tg_popup_impression');
 };
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel)hide('dismiss')});
 document.addEventListener('visibilitychange',()=>{const now=performance.now();if(active)elapsed+=Math.max(0,now-last);last=now;active=!document.hidden});
 const timer=setInterval(()=>{const now=performance.now();if(active)elapsed+=Math.max(0,now-last);last=now;if(elapsed>=DELAY)show()},1000);
})();
