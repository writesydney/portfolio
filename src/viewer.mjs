// Tap an image to see it larger. Links and before/after panels keep their own tap behaviour.
// A sharper copy in images/large/ with the same name loads when the image opens.
export const viewer=`<dialog class="viewer" aria-label="Larger image"><img alt=""><button type="button" class="prev" aria-label="Previous image">←</button><button type="button" class="next" aria-label="Next image">→</button><button type="button" class="close" aria-label="Close">×</button></dialog>
<script>
(()=>{
  const box=document.querySelector('.viewer'),big=box.querySelector('img'),nav=box.querySelectorAll('.prev,.next');
  let set=[],at=0,x0=null,swiped=false;
  const show=i=>{
    at=(i+set.length)%set.length;const from=set[at],sharp=from.dataset.large;
    // Gallery photos further down may not have loaded yet, so their shape comes from the page.
    const [a,b]=(from.style.aspectRatio||'1/1').split('/').map(Number),w=from.naturalWidth||840,h=from.naturalHeight||840*b/a;
    from.loading='eager';box.classList.toggle('gray',from.matches('.screens img,.phone img,.backlog img'));
    big.style.setProperty('--r',w/h);big.style.setProperty('--w',(sharp?Math.round(1600*Math.min(1,w/h)):w)+'px');
    big.alt=from.alt;big.src=from.currentSrc||from.src;
    if(sharp){const load=new Image();load.onload=()=>{if(set[at]==from)big.src=sharp};load.src=sharp}
  };
  const open=img=>{
    const group=img.closest('.gallery,.photos,.panel');
    set=group?[...group.querySelectorAll('img')]:[img];
    if(group&&group.matches('.gallery')){const top=new Map(set.map(i=>[i,i.getBoundingClientRect()]));set.sort((a,b)=>top.get(a).top-top.get(b).top||top.get(a).left-top.get(b).left)}
    nav.forEach(b=>b.hidden=set.length<2);show(set.indexOf(img));box.showModal();
  };
  document.querySelectorAll('main img').forEach(img=>{
    if(img.closest('a,.fade'))return;
    img.classList.add('zoom');img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','View larger: '+img.alt);
    img.addEventListener('click',()=>open(img));
    img.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();open(img)}});
  });
  box.addEventListener('click',e=>{
    if(swiped){swiped=false;return}
    if(e.target.matches('.prev'))show(at-1);else if(e.target.matches('.next'))show(at+1);else box.close();
  });
  box.addEventListener('keydown',e=>{if(set.length>1&&e.key=='ArrowLeft')show(at-1);if(set.length>1&&e.key=='ArrowRight')show(at+1)});
  box.addEventListener('touchstart',e=>{swiped=false;x0=e.touches.length==1?e.touches[0].clientX:null},{passive:true});
  box.addEventListener('touchend',e=>{if(x0===null||set.length<2)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>40){swiped=true;show(at+(d<0?1:-1));setTimeout(()=>swiped=false,400)}},{passive:true});
  box.addEventListener('close',()=>{big.removeAttribute('src');set[at]&&set[at].focus({preventScroll:true})});
})();
</script>`;
