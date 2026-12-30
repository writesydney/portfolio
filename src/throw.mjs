// Case study: Throw pottery studio. Copy comes from the Figma frame "Case study 1".
import {kicker,item,quote as said,fade,fadeScript} from './parts.mjs';
const quote=q=>said(`“${q}”`,'Old site tester');

// Old menu link -> new menu entry
const C={one:'#e9a23b',four:'#5aa9cf',mem:'#76a05a',kid:'#9a78d0',group:'#e2725b',sign:'#4a4a4a',off:'#b9b8ab'};
const NEW=[['one','One-time pottery classes'],['four','4 week courses'],['mem','Memberships'],['kid','Kids courses'],['group','Group events'],['sign','Sign in'],['off','Off the main nav']];
const OLD=[
 ['Pottery Classes',['Pottery Wheel Experience','one'],['Pottery Date Night','one'],['Group Pottery Class','group'],['Pottery Courses','four'],['Pottery Classes','one'],['Pottery Bachelorette Party','group']],
 ['Lehi Classes',['lehi - Memberships','mem'],['lehi-kickstart','four'],['lehi - homeschool','kid'],['lehi - afterschool','kid'],['Lehi - Pottery Date Night','one']],
 ['Pottery Memberships',['Our Pottery Memberships','mem'],['Class Pack','mem'],['Kiln Updates','off'],['Manage My Membership','sign'],['Glaze Range','off']],
 ['About Throw Art Studio',['Our History','off'],['Location','off'],["FAQ's",'off'],['Gift Cards','off'],['Work Here!','off'],['Throw Art Studio Reviews','off'],['Studio Calendar','off']]];
const MAP_LABEL='Diagram: 23 links in the old menu regrouped into five offerings and a sign in link, with nine links moved off the main navigation.';
function menuMap(){
  // Drawn at the full 832px page width, with the spacing from Figma.
  let y=72,left='',lines='';
  const ty=Object.fromEntries(NEW.map(([k],i)=>[k,99+i*84.2]));
  for(const [head,...links] of OLD){
    left+=`<text x="84" y="${y}" font-size="11" font-weight="700" fill="#000">${head}</text>`;y+=21;
    for(const [name,k] of links){
      const c=(y-3.8).toFixed(1);
      left+=`<circle cx="87.5" cy="${c}" r="3.5" fill="${C[k]}"/><text x="98" y="${y.toFixed(1)}" font-size="11" fill="var(--body)">${name}</text>`;
      lines+=`<path d="M284 ${c}C395 ${c} 395 ${ty[k]} 510 ${ty[k]}" stroke="${C[k]}"${k=='off'?' stroke-dasharray="2 3"':''}/>`;y+=22.3;
    }
    y+=14.7;
  }
  const right=NEW.map(([k,n])=>{const t=ty[k],off=k=='off',w=off?212:n.length*8.65+32;
    return `<rect x="524" y="${t-20.5}" width="${w}" height="${off?96:41}" rx="7" ${off?'fill="none" stroke="#b9b8ab" stroke-dasharray="4 3"':'fill="#fff"'}/><circle cx="537" cy="${t}" r="4.5" fill="${off?'#4a4a4a':C[k]}"/><text x="547" y="${t+5}" font-size="14" font-weight="700" fill="#000">${n}</text>`
      +(off?`<text font-size="14" fill="var(--body)"><tspan x="534" y="${t+34}">Footer, home page, or</tspan><tspan x="534" y="${t+57}">chosen during booking</tspan></text>`:'')}).join('');
  const big=`<svg class="wide" viewBox="0 0 832 728" role="img" aria-label="${MAP_LABEL}"><text x="84" y="42" font-size="14" fill="var(--body)">Old menu</text><text x="524" y="42" font-size="14" fill="var(--body)">New menu</text><g fill="none" stroke-width="1.2">${lines}</g>${left}${right}</svg>`;
  return `<div class="panel map">${big}${phoneMap()}</div>`;
}
// The same diagram redrawn for phones, so the labels stay readable.
function phoneMap(){
  let y=52,left='',lines='';
  const ROW=16,X=236,ty=Object.fromEntries(NEW.map(([k],i)=>[k, 64+i*67]));
  for(const [head,...links] of OLD){
    left+=`<text x="14" y="${y}" font-size="9" font-weight="700" fill="#000">${head}</text>`;y+=ROW;
    for(const [name,k] of links){
      const c=y-3;
      left+=`<circle cx="17" cy="${c}" r="2.5" fill="${C[k]}"/><text x="24" y="${y}" font-size="9" fill="var(--body)">${name}</text>`;
      lines+=`<path d="M170 ${c}C208 ${c} 204 ${ty[k]} ${X-6} ${ty[k]}" stroke="${C[k]}"${k=='off'?' stroke-dasharray="2 3"':''}/>`;y+=ROW;
    }
    y+=10;
  }
  const split={one:['One-time','pottery classes'],off:['Off the main nav','Footer, home','page, or chosen','during booking']};
  const right=NEW.map(([k,n])=>{const t=ty[k],off=k=='off',[a,...more]=split[k]||[n],w=Math.max(a.length,...more.map(m=>m.length))*5.52+22,h=18+more.length*13+8;
    return `<rect x="${X}" y="${t-13}" width="${w}" height="${h}" rx="5" ${off?'fill="none" stroke="#b9b8ab" stroke-dasharray="4 3"':'fill="#fff"'}/><circle cx="${X+8}" cy="${t}" r="3" fill="${off?'#4a4a4a':C[k]}"/><text font-size="9" font-weight="700" fill="#000"><tspan x="${X+15}" y="${t+3}">${a}</tspan>${off?'':more.map((m,i)=>`<tspan x="${X+15}" y="${t+16+i*13}">${m}</tspan>`).join('')}</text>`
      +(off?`<text font-size="9" fill="var(--body)">${more.map((m,i)=>`<tspan x="${X+8}" y="${t+16+i*13}">${m}</tspan>`).join('')}</text>`:'')}).join('');
  return `<svg class="narrow" viewBox="0 0 354 ${y+10}" role="img" aria-label="${MAP_LABEL}"><text x="14" y="28" font-size="11" fill="var(--body)">Old menu</text><text x="${X}" y="28" font-size="11" fill="var(--body)">New menu</text><g fill="none" stroke-width="1">${lines}</g>${left}${right}</svg>`;
}

export default pic=>`<article class="case">
<div class="title"><p class="label">Throw pottery studio</p><h1 class="headline">The website wasn’t the problem. It was the symptom.</h1></div>
<dl class="facts">
<div><dt>Role</dt><dd>Product &amp; Brand Designer (Sole designer)</dd></div>
<div><dt>Timeframe</dt><dd>Apr 2026-Dec 2026</dd></div>
<div><dt>Skills</dt><dd>Brand strategy, Information architecture, Product design, Web design</dd></div>
<div><dt>Team</dt><dd>JP (Owner), Sam (Engineering)</dd></div>
</dl>
<p>Throw is a pottery studio that started in a garage and grew to two locations, in Provo and Lehi, Utah. Just before the second studio opened, JP, the owner, realized his website was getting unruly. Pages had been added as each need came up, until the site was a patchwork quilt. Customers couldn’t tell what to book or how to become a member. I designed a new website, booking flow and member portal. Now new customers understand what Throw sells and how to book, and members can join and manage their memberships online. It launched in November 2026.</p>

${fade('laptop',pic('throw-hero-before','The old Throw home page on a laptop, headed Welcome to Throw Art Studio'),pic('throw-hero','The new Throw home page on a laptop, headed Learn to throw'))}
<dl class="stats">
<div><dt>23 → 5</dt><dd>Menu links</dd></div>
<div><dt>37 pages → 18 pages</dt><dd>Overall pages</dd></div>
<div><dt>At the studio → online</dt><dd>How you join</dd></div>
<div><dt>19 → 0</dt><dd>Contradictory pricing and policies</dd></div>
</dl>

<section>${kicker('The Problem','Customers couldn’t tell where to go')}<p class="headline">The site was complex because Throw had added to it, piece by piece, as the business grew.</p></section>
${fade('menus',`<div class="row">${[1,2,3,4,5].map(i=>pic('throw-old-menu-'+i,`Old Throw mobile menu, screen ${i} of 5`)).join('')}</div>`,pic('throw-menu','New Throw mobile menu on one screen: One-time pottery classes, 4 week courses, Memberships, Kids courses, Group events and Sign in'))}
<div class="problems">
<div>${item('01-Same class, different name','Users couldn’t tell what to book, because one class was listed under as many as four different names.')}${quote('I didn’t know that a Pottery Wheel Experience was a one-time class.')}</div>
<div>${item('02-You booked before you knew the details','The site had people pick a day and time before they knew what a class involved. So checkout tried to explain everything in long blocks of text, and some of it contradicted itself.')}${quote('So clay is included, but I pay for it in the studio? Is it included or not?')}</div>
<div>${item('03-You had to call or visit to join','Memberships are Throw’s biggest source of revenue, but you couldn’t buy one online. Every new member depended on staff answering a call or a message.')}${quote('Oh, I can’t buy a membership here?')}</div>
</div>

<section>${kicker('The Solution','Fewer choices &amp; clearer answers')}${item('01-Decide what Throw sells','Before designing anything, I needed to know what Throw actually sold. The price list, staff FAQ and website disagreed in 19 places. I put it all in one doc, and JP and I resolved every conflict. That doc became the source of truth for every page I designed.')}</section>
<section class="stack"><p class="headline">The first step was designing the part no one sees.</p>
<p>This is part of the doc JP and I worked through to resolve conflicting prices and policies, and to write down the ones that weren’t recorded anywhere.</p>
<div class="panel doc">${pic('throw-conflicts','Table headed Conflicts to Resolve, comparing the price list, FAQ and website with the final decision')}</div></section>
<section class="stack"><p>Next, I mapped how people usually get into pottery. A one-time class sparks interest, a 4-week course teaches the basics, and a membership is where people build skill. I proposed this as the site’s structure, and JP agreed. Kids courses and group events sit outside that path, but they bring in enough business to earn their own spot. The old menu’s 23 links became 5 offerings: the three-step path first, then the two specialty offerings.</p>${menuMap()}</section>
<div class="pair">
<div>${fade('phone',pic('throw-class-page-before','Old booking page on a phone, a long block of text describing the class'),pic('throw-class-page','New class page on a phone, showing price, when, where and what is included'))}${item('02-Answer questions before people book','Now each class page covers the price, what’s included, when and where, before you book.')}</div>
<div>${fade('phone',pic('throw-membership-page-before','Old membership page on a phone, a form for booking a studio tour'),pic('throw-membership-page','New membership page on a phone, headed Choose your membership'))}${item('03-Online memberships','For the first time, people can buy a membership online. Once they sign in, members can book workshops, check kiln updates, and pause or cancel, all in one place.')}</div>
</div>

<section>${kicker('The Outcome','A site that answers your questions')}<p class="headline">People now understand what they are being sold and how to sign up.</p></section>
<div class="points">
${item('01-Launched in November 2026','Bookings held steady through a full rebuild, and <strong>engagement rose from 42% to 50%</strong> in the first month.')}
${item('02-Every tester booked without help','On the old site, testers couldn’t tell the classes apart or buy a membership. On the new site, all five booked a one-time class and a 4-week course on their own.')}
${item('03-Everyone sees the same numbers','I asked Sam to build dashboards for drop-off, conversions and customer questions, all in one place for the first time. I noticed that most customer questions are now about a specific booking (“Can I switch to February?”), not about what Throw sells.')}
${item('04-Membership went online','6 people joined online in the first 4 weeks, which wasn’t possible before. Most members still join in person after a 4-week course, so that number will most likely stay small.')}
</div>
${fade('laptop',pic('throw-outcome-before','Old class page on a laptop, headed Our Provo Pottery Classes, with paragraphs of small text'),pic('throw-outcome','New Throw home page on a laptop, showing pottery class, course and membership cards'))}

<section>${kicker('Key takeaways','What I learned')}
<div class="lessons"><div>
${item('Decisions came before design','The confusing pages came from products and policies no one had decided. Helping JP simplify what Throw sells mattered more than any screen I designed.')}
${item('Simple only lasts if someone owns it','The old site got messy one quick addition at a time, and the new one could too. Before I left, I wrote a guide for adding a class or changing a policy without breaking the structure. On my next project, I’ll decide who owns the site after launch in the first week, not the last.')}
</div><div>
${item('Make simplicity a shared rule, not an opinion','With no PM, I also set scope, decided what made V1, and managed the client. The client had a steady stream of new ideas, and I was often the one arguing to keep things simple. Next time I’ll agree on goals and write down the reasons behind each decision up front, so “keep it simple” is something we all agreed to, not one person’s taste.')}
</div></div></section>

<section>${kicker('Next steps','What I’d do if I was still on the project')}
<div class="lessons"><div>
${item('Onboard new members','Before I left, I designed member portal screens that guide new members through their first steps, like booking a free private lesson. Keeping members coming back is the problem I’d most like to keep working on.')}
${item('Let people reschedule, not only cancel','Customers ask for it often, especially for 4-week courses. I’d explore how to let them move a booking themselves.')}
</div><div>
${item('Fix pickup notifications','“Are my pieces ready?” is the second most common customer question and a clear pain point in their experience.')}
</div></div></section>
</article>${fadeScript}`;
