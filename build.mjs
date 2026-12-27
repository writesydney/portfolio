// Builds the static site into dist/. Run: node build.mjs
// Real images: put them in images/ using the stand-in's name (any of jpg, png, webp, svg, gif).
// They replace the low-resolution copy in stand-ins/ automatically.
import fs from 'node:fs';
import path from 'node:path';
import throwCase from './src/throw.mjs';
import chatbooksCase from './src/chatbooks.mjs';
const root=import.meta.dirname, at=(...p)=>path.join(root,...p), dist=at('dist');
fs.rmSync(dist,{recursive:true,force:true}); fs.mkdirSync(at('dist/img'),{recursive:true});
fs.cpSync(at('fonts'),at('dist/fonts'),{recursive:true}); fs.copyFileSync(at('src/style.css'),at('dist/style.css'));

const index=d=>Object.fromEntries(fs.readdirSync(at(d)).filter(f=>/\.(jpe?g|png|webp|svg|gif)$/i.test(f)).map(f=>[path.parse(f).name,at(d,f)]));
const real=index('images'), temp=index('stand-ins'), missing=[];
const pic=(name,alt,ratio)=>{
  const f=real[name]??temp[name]; if(!f) throw Error('No image called '+name);
  if(!real[name]) missing.push(name);
  const out='img/'+path.basename(f); fs.copyFileSync(f,at('dist',out));
  const img=`<img src="${out}" alt="${alt}"${ratio?` style="aspect-ratio:1/${ratio}" loading="lazy"`:''}>`;
  // An animation with a NAME-still image shows the still to people who turn off motion.
  const still=real[name+'-still']; if(!still) return img;
  fs.copyFileSync(still,at('dist/img',path.basename(still)));
  return `<picture><source media="(prefers-reduced-motion: reduce)" srcset="img/${path.basename(still)}">${img}</picture>`;
};
const next={'throw.html':'<a href="chatbooks.html">Next: Chatbooks catch-up flows</a>','chatbooks.html':'<a href="throw.html">Next: Throw Pottery Studio website</a>'};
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
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><a class="logo" href="index.html" aria-label="Sydney Robertson, home">${pic('logo','')}</a><nav aria-label="Main">${link('index.html','Work')}${link('play.html','Play')}<span>Resume</span></nav></header>
<main id="main">${body}</main>
${next[file]?`<footer>${next[file]}</footer>
`:''}</body>
</html>
`)};

const tile=(href,img,label)=>`<${href?`a href="${href}"`:'div'} class="tile"><div class="thumb">${img}</div><p>${label}</p></${href?'a':'div'}>`;
page('index.html','Sydney Robertson, product designer','Work','Portfolio of Sydney Robertson, a product designer. The home page lists case studies as large image tiles, with links to a play section of illustration and ceramics. Minimal white layout with monospace text.',
`<h1 class="intro headline">Hi, I’m Sydney Robertson, a product designer, and I like to make things easier to use.</h1>
<div class="tiles">
${tile('throw.html',`<div class="pic device">${pic('throw-hero','')}</div>`,'Throw Pottery Studio website')}
${tile('chatbooks.html',`<div class="pic device screens">${['studio','smart','next'].map(n=>pic('chatbooks-hero-'+n,'')).join('')}</div>`,'Chatbooks catch-up flows')}
</div>`);

page('throw.html','Throw pottery studio','Work','Case study on redesigning a pottery studio website: the problem, the solution, the outcome and what the designer learned. Includes a diagram of the old and new menus.',throwCase(pic));

page('chatbooks.html','Chatbooks catch-up flows','Work','Case study on two app flows that help photo book subscribers catch up on unused credits: the problem, the solution, results as a bar chart, and what the designer learned.',chatbooksCase(pic));

page('play.html','Play','Play','Personal work from the portfolio: illustration and drawing, and ceramics, each opening a gallery.',
`<h1 class="skip">Play</h1><div class="tiles">
${tile('illustration.html',`<div class="pic">${pic('play-illustration','')}</div>`,'Illustration and drawing')}
${tile('ceramics.html',`<div class="pic">${pic('play-ceramics','')}</div>`,'Ceramics')}
</div>`);

const galleries=JSON.parse(fs.readFileSync(at('src/galleries.json'),'utf8'));
for(const [key,title,alt] of [['illustration','Illustration','Illustration'],['ceramics','Ceramics','Ceramic work']]){
  let n=0;
  page(key+'.html',title,'Play',`${title} gallery: a three-column wall of images.`,
  `<h1 class="gallery-title">${title}</h1><div class="gallery">${galleries[key].map(c=>`<div>${c.map(([name,r])=>pic(`${key}-${name}`,`${alt} ${++n}`,r)).join('')}</div>`).join('')}</div>`);
}
console.log(`Built ${fs.readdirSync(dist).filter(f=>f.endsWith('.html')).length} pages. Images still using stand-ins: ${new Set(missing).size}`);
