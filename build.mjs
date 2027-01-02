// Builds the static site into dist/. Run: node build.mjs
// To replace an image, save the new one in images/ under the same name (jpg, png, webp, svg or gif).
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import throwCase from './src/throw.mjs';
import chatbooksCase from './src/chatbooks.mjs';
import about from './src/about.mjs';
import {names} from './src/parts.mjs';
import {viewer} from './src/viewer.mjs';
const root=import.meta.dirname, at=(...p)=>path.join(root,...p), dist=at('dist');
fs.rmSync(dist,{recursive:true,force:true}); fs.mkdirSync(at('dist/img'),{recursive:true});
fs.cpSync(at('fonts'),at('dist/fonts'),{recursive:true}); fs.cpSync(at('files'),dist,{recursive:true}); fs.copyFileSync(at('src/style.css'),at('dist/style.css')); fs.copyFileSync(at('images/star.svg'),at('dist/img/star.svg'));
// Browsers keep pages for about 10 minutes, so a replaced logo stays available for the ones that still ask for it.
fs.copyFileSync(at('images/logo.svg'),at('dist/img/logo.svg'));

const index=d=>Object.fromEntries(fs.readdirSync(at(d)).filter(f=>/\.(jpe?g|png|webp|svg|gif)$/i.test(f)).map(f=>[path.parse(f).name,at(d,f)]));
const real=index('images'), large=index('images/large');
const pic=(name,alt,ratio)=>{
  const f=real[name]; if(!f) throw Error('No image called '+name);
  const out='img/'+path.basename(f); fs.copyFileSync(f,at('dist',out));
  const big=large[name]; if(big) fs.cpSync(big,at('dist/large',path.basename(big)));
  const img=`<img src="${out}" alt="${alt}"${big?` data-large="large/${path.basename(big)}"`:''}${ratio?` style="aspect-ratio:1/${ratio}" loading="lazy"`:''}>`;
  // An animation with a NAME-still image shows the still to people who turn off motion.
  const still=real[name+'-still']; if(!still) return img;
  fs.copyFileSync(still,at('dist/img',path.basename(still)));
  return `<picture><source media="(prefers-reduced-motion: reduce)" srcset="img/${path.basename(still)}">${img}</picture>`;
};
const next={'throw.html':`<a href="chatbooks.html">Next: ${names.chatbooks}</a>`,'chatbooks.html':`<a href="throw.html">Next: ${names.throw}</a>`};
// The style file's address changes whenever its contents do, so browsers never pair a new page with old saved styles.
const version=createHash('md5').update(fs.readFileSync(at('src/style.css'))).digest('hex').slice(0,8);
const page=(file,title,current,desc,body)=>{
  const link=(href,t)=>`<a href="${href}"${t==current?' aria-current="page"':''}>${t}</a>`;
  fs.writeFileSync(at('dist',file),`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="claude:search" content="${desc}">
<meta name="description" content="${desc}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="style.css?v=${version}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><a class="logo" href="index.html" aria-label="Sydney Robertson, home">${pic('logo-face','')}</a><nav aria-label="Main">${link('index.html','Work')}${link('play.html','Play')}${link('about.html','About')}</nav></header>
<main id="main">${body}</main>
${next[file]?`<footer>${next[file]}</footer>
`:''}${/^(index|play)/.test(file)?'':viewer+'\n'}</body>
</html>
`)};

const tile=(href,img,label)=>`<${href?`a href="${href}"`:'div'} class="tile"><div class="thumb">${img}</div><p>${label}</p></${href?'a':'div'}>`;
page('index.html','Sydney Robertson, product designer','Work','Portfolio of Sydney Robertson, a product designer. The home page lists case studies as large image tiles, with links to a play section of illustration and ceramics. Minimal white layout with monospace text.',
`<h1 class="skip">Sydney Robertson, product designer</h1>
<div class="tiles">
${tile('throw.html',`<div class="pic device">${pic('throw-hero','')}</div>`,names.throw)}
${tile('chatbooks.html',`<div class="pic device screens">${[1,2,3].map(n=>pic('chatbooks-hero-'+n,'')).join('')}</div>`,names.chatbooks)}
</div>`);

page('throw.html','Throw studio website design','Work','Case study on redesigning a pottery studio website: the problem, the solution, the outcome and what the designer learned. Includes a diagram of the old and new menus.',throwCase(pic));

page('chatbooks.html','Chatbooks catch-up flows','Work','Case study on two app flows that help photo book subscribers catch up on unused credits: the problem, the solution, results as a bar chart, and what the designer learned.',chatbooksCase(pic));

page('play.html','Play','Play','Personal work from the portfolio: illustration and drawing, and ceramics, each opening a gallery.',
`<h1 class="skip">Play</h1><div class="tiles">
${tile('illustration.html',`<div class="pic">${pic('play-illustration','')}</div>`,'Illustration and drawing')}
${tile('ceramics.html',`<div class="pic">${pic('play-ceramics','')}</div>`,'Ceramics')}
</div>`);

page('about.html','About Sydney Robertson','About','About Sydney Robertson, a product designer in Utah: how the designer works, contact links, a resume and life outside of design.',about(pic));

// An animation sits inside a <picture>, so heights come from the image within it.
// Phones show galleries in two columns. Photos keep their top-to-bottom order, each going to whichever column is shorter.
const twoColumns=`<script>
(()=>{
  const cols=[...document.querySelector('.gallery').children],home=cols.map(c=>[...c.children]),tall=i=>+(i.matches('img')?i:i.querySelector('img')).style.aspectRatio.split('/')[1],phone=matchMedia('(max-width:640px)');
  const order=home.flatMap((c,x)=>{let y=0;return c.map(img=>{const at={img,x,y};y+=tall(img);return at})}).sort((a,b)=>Math.round(a.y*10)-Math.round(b.y*10)||a.x-b.x);
  const arrange=()=>{
    if(!phone.matches)return cols.forEach((c,x)=>c.append(...home[x]));
    const h=[0,0];order.forEach(({img})=>{const x=h[1]<h[0]-.05?1:0;cols[x].append(img);h[x]+=tall(img)});
  };
  phone.addEventListener('change',arrange);arrange();
})();
</script>`;
const galleries=JSON.parse(fs.readFileSync(at('src/galleries.json'),'utf8'));
for(const [key,title,alt] of [['illustration','Illustration','Illustration'],['ceramics','Ceramics','Ceramic work']]){
  let n=0;
  page(key+'.html',title,'Play',`${title} gallery: a three-column wall of images.`,
  `<h1 class="gallery-title">${title}</h1><div class="gallery">${galleries[key].map(c=>`<div>${c.map(([name,r])=>pic(`${key}-${name}`,`${alt} ${++n}`,r)).join('')}</div>`).join('')}</div>${twoColumns}`);
}
console.log(`Built ${fs.readdirSync(dist).filter(f=>f.endsWith('.html')).length} pages.`);
