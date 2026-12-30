// Building blocks shared by the case studies.
// Project names, used above each case study, under the home page thumbnails and in the "Next" links.
export const names={throw:'Throw studio <strong>website design</strong>',chatbooks:'Chatbooks <strong>Catch-up flows</strong>'};
export const kicker=(a,b)=>`<div class="kicker"><h2>${a}</h2>${b?`<p>${b}</p>`:""}</div>`;
export const item=(h,...p)=>`<div class="item"><h3>${h}</h3>${p.map(x=>`<p>${x}</p>`).join('')}</div>`;
export const quote=(q,who)=>`<blockquote><p>${q}</p><footer>${who}</footer></blockquote>`;
export const rows=(cls,list)=>`<dl class="${cls}">${list.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
// Two images in one panel that fade back and forth. `images/NAME-before` pairs with `images/NAME`.
export const fade=(cls,before,after)=>`<figure class="panel ${cls} fade" data-show="after"><div class="shots">${after}${before}</div><figcaption><button type="button" aria-label="Showing after. Switch to before."><span>After</span><span>Before</span></button></figcaption></figure>`;
// Fades while on screen, starting with the After. A click or tap anywhere on the panel switches it and stays there until it is scrolled away.
// No automatic fading if motion is turned off.
export const fadeScript=`<script>
(()=>{
  const BEFORE=3000,AFTER=4500,still=matchMedia('(prefers-reduced-motion: reduce)');
  const watch=new IntersectionObserver(list=>list.forEach(e=>e.target.dispatchEvent(new CustomEvent(e.isIntersecting?'enter':'leave'))),{threshold:.5});
  document.querySelectorAll('.fade').forEach(f=>{
    let timer;const other=()=>f.dataset.show=='before'?'after':'before';
    const show=to=>{f.dataset.show=to;f.querySelector('button').setAttribute('aria-label','Showing '+to+'. Switch to '+other()+'.')};
    const run=to=>{show(to);clearTimeout(timer);timer=setTimeout(()=>run(other()),to=='before'?BEFORE:AFTER)};
    // Always opens on the After, and only starts counting once that image has loaded.
    const after=f.querySelector('.shots').lastElementChild.previousElementSibling,img=after.matches('img')?after:after.querySelector('img');let seen=false;
    f.addEventListener('enter',()=>{seen=true;show('after');if(still.matches)return;const go=()=>{if(seen&&f.dataset.show=='after'&&!f.dataset.held)run('after')};img.complete?go():img.addEventListener('load',go,{once:true})});
    f.addEventListener('leave',()=>{seen=false;delete f.dataset.held;clearTimeout(timer)});
    f.addEventListener('click',()=>{f.dataset.held=1;clearTimeout(timer);show(other())});
    watch.observe(f);
  });
})();
</script>`;
