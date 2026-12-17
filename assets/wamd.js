(() => {
  const shape = {
    search: '<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16 16 5 5"/>',
    heart: '<path d="M12 21C9.1 18.6 2 14 2 8.5a5.5 5.5 0 0 1 10-3.1 5.5 5.5 0 0 1 10 3.1C22 14 14.9 18.6 12 21Z"/>',
    cart: '<path d="M1.5 3.5h3L7.2 16h11.5l2.8-9H5.4"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
    bag: '<path d="M4.6 7.5h14.8l1 12a2 2 0 0 1-2 2H5.6a2 2 0 0 1-2-2zM8.5 9V6a3.5 3.5 0 0 1 7 0v3"/>',
    menu: '<path d="M3 5.5h18M3 12h18M9 18.5h12"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    'chevron-left': '<path d="m14.5 5-7 7 7 7"/>',
    'chevron-right': '<path d="m9.5 5 7 7-7 7"/>',
    up: '<path d="m5 15 7-7 7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    plus: '<path d="M4 12h16M12 4v16"/>',
    minus: '<path d="M4 12h16"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    trash: '<path d="M3 6h18m-12 0V3h6v3m-10 0 1.2 14a1.4 1.4 0 0 0 1.4 1.2h8.8a1.4 1.4 0 0 0 1.4-1.2L19 6M10 10v7m4-7v7"/>',
    'arrow-left': '<path d="M20 12H4m7 7-7-7 7-7"/>',
    'arrow-right': '<path d="M4 12h16m-7 7 7-7-7-7"/>',
    user: '<circle cx="12" cy="7" r="4.3"/><path d="M3.5 21a8.6 7 0 0 1 17 0"/>',
    share: '<path d="M12 14V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2"/>',
    sort: '<path d="M7 3v18m-4-4 4 4 4-4m6-14v18m-4-14 4-4 4 4"/>',
    info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6m0-10v.1"/>',
    external: '<path d="M14 3h7v7m0-7L10 14m0-10H4v16h16v-6"/>',
    volume: '<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>',
    mute: '<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM16 9l6 6m0-6-6 6"/>'
  };
  window.wamdIcon = (name, size = 22) => '<svg aria-hidden="true" focusable="false" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+shape[name]+'</svg>';
})();

(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const links = {all:'/products', watch:'/المشاهدة/39187',games:'/الألعاب/39189',ai:'/الذكاء-الاصطناعي/39188'};
  let timer;
  function toast(message) {
    const n=$('#notice');
    n.textContent=message;
    n.classList.add('shown');
    clearTimeout(timer);
    timer=setTimeout(()=>n.classList.remove('shown'),2600);
  }
  window.W = {
    icon: window.wamdIcon,
    asset: path => document.body.dataset.assets+path.replace(/^assets\//,''),
    link: route => links[route], toast,
    on: (event,fn) => document.addEventListener('wm:'+event,fn)
  };
  function icons(root) {
    for(const art of root.querySelectorAll('.wc-art[data-title]')) {
      const t=art.dataset.title.toLowerCase();
      const colors=[[/netflix|نتفل/,'#9e121b'],[/shahid|شاهد/,'#008974'],[/disney|ديزني/,'#056681'],[/prime|برايم/,'#0757b9'],[/osn/,'#9e0055'],[/chatgpt|شات جي/,'#196457'],[/gemini|جيميني/,'#2957b7']];
      const match=colors.find(([test])=>test.test(t));
      if(match){ art.classList.add('wc-icon'); art.style.setProperty('--tint',match[1]); }
      art.removeAttribute('data-title');
    }
    for (const el of root.querySelectorAll('[data-icon]')) {
      el.insertAdjacentHTML('afterbegin', window.wamdIcon(el.dataset.icon));
      el.removeAttribute('data-icon');
    }
  }
  icons(document);
  document.addEventListener('error', event => {
    const img=event.target;
    if (img instanceof HTMLImageElement && img.closest('.wc-art,.item-image,.product-hero-image') && !img.dataset.fallback) {
      img.dataset.fallback='true';
      img.src=window.W.asset('assets/favicon.svg');
    }
  },true);
  for (const img of document.querySelectorAll('.wc-art img,.item-image img,.product-hero-image img')) {
    if (img.complete && !img.naturalWidth) img.dispatchEvent(new Event('error'));
  }
  function openPanel(id) {
    const dialog=document.getElementById(id);
    dialog.showModal();
    dialog.querySelector('input, [data-dismiss-dialog]')?.focus();
    if (id==='find') $('#wm-query').focus();
  }
  for(const button of document.querySelectorAll('[data-popup]')) button.onclick=()=>openPanel(button.dataset.popup==='menu'?'panel':'find');
  for(const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('keydown',e=>{ if(e.key==='Escape'){ e.preventDefault(); dialog.close(); } });
    dialog.addEventListener('click',e=>{
      const r=dialog.getBoundingClientRect();
      if(e.target.closest('[data-dismiss-dialog]') || (e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom))) dialog.close();
    });
  }
  const input=$('#wm-query'), results=$('#wm-matches');
  let delay, request;
  function choices() {
    results.replaceChildren();
    for(const a of document.querySelectorAll('.wamd-bar nav a:not(:first-child)')) {
      const row=document.createElement('a');
      row.href=a.href;
      row.textContent=a.textContent;
      results.append(row);
    }
  }
  choices();
  input.addEventListener('input',()=>{
    clearTimeout(delay);
    request?.abort();
    const term=input.value.trim();
    if (!term) return choices();
    results.textContent='جارٍ البحث…';
    delay=setTimeout(async()=>{
      request=new AbortController();
      try {
        const response=await fetch('/api/search?'+new URLSearchParams({term,language:'false'}),{signal:request.signal,headers:{Accept:'application/json'}});
        if(!response.ok) throw Error();
        const json=await response.json();
        if(input.value.trim()!==term) return;
        const items=json.data?.data ?? json.data;
        results.replaceChildren();
        for(const item of Array.isArray(items)?items:[]) {
          if (!item.url_key || !item.name) continue;
          const link=document.createElement('a');
          link.href='/'+String(item.url_key).replace(/^[/\\]+/,'');
          if (link.origin!==location.origin) continue;
          link.textContent=item.name;
          results.append(link);
        }
        if(!results.children.length) results.textContent='ما لقينا منتجات مطابقة. جرّب اسمًا آخر.';
      } catch(e) { if(e.name!=='AbortError') results.textContent='تعذّر البحث الآن. جرّب مرة أخرى.'; }
    },220);
  });
  input.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown') {e.preventDefault(); results.firstElementChild?.focus();}
    if(e.key==='Enter') results.firstElementChild?.click();
  });
  results.addEventListener('keydown',e=>{
    if(e.key==='ArrowUp') { e.preventDefault(); (e.target.previousElementSibling||input).focus(); }
    if(e.key==='ArrowDown') { e.preventDefault(); e.target.nextElementSibling?.focus(); }
  });

  // Product fragments are rendered by Twsaa. The preview catalog is never included.
  const feed=$('[data-feed]');
  function rail(element) {
    const controls=$('.wc-controls');
    const [prev,next]=controls.children;
    function update(){
      controls.hidden=element.scrollWidth<=element.clientWidth+1;
      prev.disabled=element.scrollLeft>=-1;
      next.disabled=element.scrollWidth-element.clientWidth+element.scrollLeft<2;
    }
    prev.onclick=()=>element.scrollBy({left:element.clientWidth*.9});
    next.onclick=()=>element.scrollBy({left:-element.clientWidth*.9});
    element.addEventListener('scroll',update,{passive:true});
    new ResizeObserver(update).observe(element);
    update();
  }
  if(feed) {
    const isHome=document.body.dataset.surface==='home';
    const target=isHome?$('#wc-rail'):$('#load_data');
    const more=$('.wm-more'), sort=$('#wm-sort'), result=$('.wm-results');
    let page=1, loading=false;
    const known=new Set();
    async function load(){
      if(loading) return;
      loading=true;
      if(!isHome) {more.hidden=true; sort.disabled=true; result.textContent='جارٍ التحميل…';}
      try {
        const url=new URL(feed.dataset.feed,location.origin);
        url.searchParams.set('page',page);
        if(sort?.value){url.searchParams.set('sort','price'); url.searchParams.set('order',sort.value);}
        const res=await fetch(url,{headers:{'X-Requested-With':'XMLHttpRequest',Accept:'application/json'}});
        if(!res.ok) throw Error();
        const response=await res.json();
        const doc=new DOMParser().parseFromString(response.html||'','text/html');
        const cards=[...doc.querySelectorAll('.wc-card')].filter(card=>{
          const id=card.dataset.productId||card.querySelector('a')?.getAttribute('href');
          if(!id || known.has(id)) return false;
          known.add(id);
          return true;
        });
        if(cards.length) {
          target.append(...cards);
          icons(target);
          feed.hidden=false;
          if(isHome) rail(target);
          page++;
        }
        if(!isHome) {
          more.hidden=!cards.length || response.has_more===false || page>response.last_page;
          more.textContent='عرض المزيد';
          result.textContent=known.size ? (cards.length?'':'عرضنا كل المنتجات') : 'لا توجد منتجات متاحة حاليًا';
        }
      } catch {
        if(!isHome) {
          result.textContent='تعذّر تحميل المنتجات.';
          more.hidden=false;
          more.textContent='إعادة المحاولة';
        }
      } finally { loading=false; if (sort) sort.disabled=false; }
    }
    more?.addEventListener('click',load);
    sort?.addEventListener('change',()=>{ target.replaceChildren(); known.clear(); page=1; load(); });
    load();
  }
  document.addEventListener('submit',async e=>{
    const form=e.target.closest('form[data-cart]');
    if(!form) return;
    e.preventDefault();
    const button=form.querySelector('button');
    if(button.disabled) return;
    button.disabled=true;
    try {
      const r=await fetch(form.dataset.cart,{method:'POST',body:new FormData(form),headers:{'X-Requested-With':'XMLHttpRequest',Accept:'application/json'}});
      const data=await r.json();
      const redirect=data['redirect-url'];
      if(redirect && new URL(redirect,location.href).origin===location.origin) return location.assign(redirect);
      if(!r.ok||!data.success) throw Error();
      if(data.count!=null) $('.cart-count').textContent=data.count;
      toast('تمت الإضافة إلى السلة');
    }catch{toast('تعذّرت الإضافة. راجع صفحة المنتج أو السلة.');}
    finally{button.disabled=false;}
  });
})();

(() => {
  'use strict';
  const hero = document.querySelector('.premiere');
  if (!hero) return;
  const site = window.W;
  const q = sel => hero.querySelector(sel);
  const screens = q('.pm-screen');
  const copy = q('.pm-copy');
  const slides = [
    {key:'watch', title:'شاهد. العب. ابتكر.', eyebrow:'متجر ومض الرقمي', text:'اشتراكات المشاهدة والألعاب وأدوات الذكاء الاصطناعي،\n كلّها في مكان واحد.', action:'تسوّق الآن', route:'all'},
    {key:'games', title:'ابدأ التحدّي.', eyebrow:'الألعاب', text:'من ملاعب كرة القدم إلى عوالم المغامرة،\n اكتشف ألعاب <bdi>Xbox</bdi> و<bdi>Steam</bdi>.', action:'تصفّح الألعاب', route:'games'},
    {key:'ai', title:'أطلق أفكارك.', eyebrow:'الذكاء الاصطناعي', text:'اكتب وصمّم وطوّر أفكارك مع\n <bdi>ChatGPT</bdi> و<bdi>Google Gemini</bdi>.', action:'استكشف الأدوات', route:'ai'}
  ];
  const dots = [...hero.querySelectorAll('.pm-steps button')];
  let active=0, touch, audio;
  const sound=q('.pm-audio');
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const stills=[q('.pm-still')];
  function picture(i) {
    if (stills[i]) return stills[i];
    const p=document.createElement('picture');
    p.className='pm-still';
    const src=document.createElement('source');
    src.media='(max-width:740px)';
    src.srcset=site.asset('assets/mobile-'+slides[i].key+'.webp');
    const img=new Image();
    img.alt='';
    p.append(src,img);
    screens.append(p);
    img.src=site.asset('assets/hero-'+slides[i].key+'.webp');
    stills[i]=p;
    return p;
  }
  function show(i) {
    const next=(i+slides.length)%slides.length;
    if (next===active) return;
    const s=slides[next];
    const p=picture(next);
    active=next;
    const reveal=()=>{
      if(active!==next) return;
      stills.forEach(frame=>frame.classList.toggle('is-on', frame===p));
      hero.dataset.scene=s.key;
      dots.forEach((dot,j)=>j===active ? dot.setAttribute('aria-current','true') : dot.removeAttribute('aria-current'));
      q('.pm-brand span').textContent=s.eyebrow;
      q('h1').innerHTML=s.title.replaceAll('.', '<span>.</span>');
      q('p').innerHTML=s.text.replace('\n','<br>');
      q('.pm-cta span').textContent=s.action;
      q('.pm-cta').href=site.link(s.route);
      if(!media.matches) copy.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
    };
    p.querySelector('img').decode().then(reveal,reveal);
  }
  const prev=q('.pm-prev'), next=q('.pm-next');
  prev.innerHTML=site.icon('chevron-left',20);
  next.innerHTML=site.icon('chevron-right',20);
  prev.onclick=()=>show(active-1);
  next.onclick=()=>show(active+1);
  dots.forEach((button,i)=>{ button.onclick=()=>show(i); });
  hero.addEventListener('keydown',e=>{
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    show(active+(e.key==='ArrowLeft'?-1:1));
    if (dots.includes(e.target)) dots[active].focus();
  });
  hero.addEventListener('touchstart',e=>{ touch=e.touches.length===1 ? e.touches[0] : null; }, {passive:true});
  hero.addEventListener('touchend',e=>{
    if (!touch) return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    const dy=e.changedTouches[0].clientY-touch.clientY;
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.6) show(active+(dx<0?1:-1));
    touch=null;
  },{passive:true});
  function audioUI() {
    const playing=audio && !audio.paused;
    sound.innerHTML=site.icon(playing?'volume':'mute',19);
    sound.title=playing?'إيقاف الموسيقى':'تشغيل موسيقى ومض';
    sound.setAttribute('aria-pressed',String(!!playing));
  }
  audioUI();
  sound.onclick=async()=>{
    if(!audio) {
      audio=new Audio(site.asset('assets/score.mp3'));
      audio.volume=.55;
      for(const event of ['playing','pause','ended']) audio.addEventListener(event,audioUI);
    }
    if(!audio.paused) return audio.pause();
    try { await audio.play(); } catch { site.toast('تعذّر تشغيل الموسيقى'); }
  };
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) audio?.pause(); });
  window.addEventListener('pagehide',()=>audio?.pause());
  site.on('route',()=>{ if(site.route!=='home') audio?.pause(); });
  hero.addEventListener('pointermove',e=>{
    if(media.matches || e.pointerType!=='mouse') return;
    const b=hero.getBoundingClientRect();
    screens.style.setProperty('--tilt-x', (e.clientX/b.width-.5)*12+'px');
    screens.style.setProperty('--tilt-y', ((e.clientY-b.top)/b.height-.5)*8+'px');
  });
  hero.addEventListener('pointerleave',()=>{ screens.style.removeProperty('--tilt-x'); screens.style.removeProperty('--tilt-y'); });
})();
