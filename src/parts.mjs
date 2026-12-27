// Building blocks shared by the case studies.
export const kicker=(a,b)=>`<div class="kicker"><h2>${a}</h2><p>${b}</p></div>`;
export const item=(h,...p)=>`<div class="item"><h3>${h}</h3>${p.map(x=>`<p>${x}</p>`).join('')}</div>`;
export const quote=(q,who)=>`<blockquote><p>${q}</p><footer>${who}</footer></blockquote>`;
export const rows=(cls,list)=>`<dl class="${cls}">${list.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
// Two images in one panel that fade back and forth. `images/NAME-before` pairs with `images/NAME`.
export const fade=(cls,before,after)=>`<figure class="panel ${cls} fade" data-show="after"><div class="shots">${after}${before}</div><figcaption><button type="button" data-to="before" aria-pressed="false">Before</button><button type="button" data-to="after" aria-pressed="true">After</button></figcaption></figure>`;
// Fades while on screen. Clicking Before or After stays on that one. No automatic fading if motion is turned off.
export const fadeScript=`<script>
(()=>{
  const BEFORE=3000,AFTER=4500,still=matchMedia('(prefers-reduced-motion: reduce)');
  const watch=new IntersectionObserver(list=>list.forEach(e=>e.target.dispatchEvent(new CustomEvent(e.isIntersecting?'enter':'leave'))),{threshold:.5});
  document.querySelectorAll('.fade').forEach(f=>{
    let timer,held=false;
    const show=to=>{f.dataset.show=to;f.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.to==to))};
    const run=to=>{show(to);clearTimeout(timer);timer=setTimeout(()=>run(to=='before'?'after':'before'),to=='before'?BEFORE:AFTER)};
    f.addEventListener('enter',()=>{if(!held&&!still.matches)run('before')});
    f.addEventListener('leave',()=>clearTimeout(timer));
    f.addEventListener('click',e=>{const to=e.target.dataset.to;if(to){held=true;clearTimeout(timer);show(to)}});
    watch.observe(f);
  });
})();
</script>`;
