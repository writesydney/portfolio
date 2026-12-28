// Building blocks shared by the case studies.
export const kicker=(a,b)=>`<div class="kicker"><h2>${a}</h2>${b?`<p>${b}</p>`:""}</div>`;
export const item=(h,...p)=>`<div class="item"><h3>${h}</h3>${p.map(x=>`<p>${x}</p>`).join('')}</div>`;
export const quote=(q,who)=>`<blockquote><p>${q}</p><footer>${who}</footer></blockquote>`;
export const rows=(cls,list)=>`<dl class="${cls}">${list.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
// Two images in one panel that fade back and forth. `images/NAME-before` pairs with `images/NAME`.
export const fade=(cls,before,after)=>`<figure class="panel ${cls} fade" data-show="after"><div class="shots">${after}${before}</div><figcaption><button type="button" aria-label="Showing after. Switch to before."><span>After</span><span>Before</span></button></figcaption></figure>`;
// Fades while on screen. A click or tap anywhere on the panel switches it and stays there until it is scrolled away.
// No automatic fading if motion is turned off.
export const fadeScript=`<script>
(()=>{
  const BEFORE=3000,AFTER=4500,still=matchMedia('(prefers-reduced-motion: reduce)');
  const watch=new IntersectionObserver(list=>list.forEach(e=>e.target.dispatchEvent(new CustomEvent(e.isIntersecting?'enter':'leave'))),{threshold:.5});
  document.querySelectorAll('.fade').forEach(f=>{
    let timer;const other=()=>f.dataset.show=='before'?'after':'before';
    const show=to=>{f.dataset.show=to;f.querySelector('button').setAttribute('aria-label','Showing '+to+'. Switch to '+other()+'.')};
    const run=to=>{show(to);clearTimeout(timer);timer=setTimeout(()=>run(other()),to=='before'?BEFORE:AFTER)};
    f.addEventListener('enter',()=>{if(!still.matches)run('before')});
    f.addEventListener('leave',()=>clearTimeout(timer));
    f.addEventListener('click',()=>{clearTimeout(timer);show(other())});
    watch.observe(f);
  });
})();
</script>`;
