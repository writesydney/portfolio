// Case study: Throw pottery studio. Copy comes from the Figma frame "Case study 1".
import {kicker,item,quote as said,fade,fadeScript} from './parts.mjs';
const quote=q=>said(`“${q}”`,'Old site tester');

// Old menu link -> new menu entry
const C={one:'#e9a23b',four:'#5aa9cf',mem:'#76a05a',kid:'#9a78d0',group:'#e2725b',sign:'#4a4a4a',off:'#b9b8ab'};
const NEW=[['one','One-time pottery classes'],['four','4 week courses'],['mem','Memberships'],['kid','Kid courses'],['group','Group events'],['sign','Sign in'],['off','Off the main nav']];
const OLD=[
 ['Pottery Classes',['Pottery Wheel Experience','one'],['Pottery Date Night','one'],['Group Pottery Class','group'],['Pottery Courses','four'],['Pottery Classes','one'],['Pottery Bachelorette Party','group']],
 ['Lehi Classes',['lehi - Memberships','mem'],['lehi-kickstart','four'],['lehi - homeschool','kid'],['lehi - afterschool','kid'],['Lehi - Pottery Date Night','one']],
 ['Pottery Memberships',['Our Pottery Memberships','mem'],['Class Pack','mem'],['Kiln Updates','off'],['Manage My Membership','sign'],['Glaze Range','off']],
 ['About Throw Art Studio',['Our History','off'],['Location','off'],["FAQ's",'off'],['Gift Cards','off'],['Work Here!','off'],['Throw Art Studio Reviews','off'],['Studio Calendar','off']]];
function menuMap(){
  let y=64,left='',lines='';
  const ty=Object.fromEntries(NEW.map(([k],i)=>[k,80+i*68]));
  for(const [head,...links] of OLD){
    left+=`<text x="28" y="${y}" font-size="10" font-weight="700" fill="#000">${head}</text>`;y+=18;
    for(const [name,k] of links){
      left+=`<circle cx="31" cy="${y-3.5}" r="3" fill="${C[k]}"/><text x="42" y="${y}" font-size="10" fill="var(--body)">${name}</text>`;
      lines+=`<path d="M212 ${y-3.5}C310 ${y-3.5} 310 ${ty[k]} 404 ${ty[k]}" stroke="${C[k]}"${k=='off'?' stroke-dasharray="2 3"':''}/>`;y+=18;
    }
    y+=16;
  }
  const right=NEW.map(([k,n])=>{const t=ty[k],off=k=='off',w=off?216:n.length*7.35+36;
    return `<rect x="412" y="${t-17}" width="${w}" height="${off?80:34}" rx="6" ${off?'fill="none" stroke="#b9b8ab" stroke-dasharray="4 3"':'fill="#fff"'}/><circle cx="425" cy="${t}" r="3.5" fill="${off?'#4a4a4a':C[k]}"/><text x="435" y="${t+4}" font-size="12" font-weight="700" fill="#000">${n}</text>`
      +(off?`<text font-size="12" fill="var(--body)"><tspan x="422" y="${t+27}">Footer, home page, or</tspan><tspan x="422" y="${t+46}">chosen during booking</tspan></text>`:'')}).join('');
  const list=NEW.map(([k,n])=>`<li><i style="background:${C[k]}"></i><strong>${n}</strong><ul>${OLD.flatMap(g=>g.slice(1)).filter(l=>l[1]==k).map(l=>`<li>${l[0]}</li>`).join('')}</ul></li>`).join('');
  return `<div class="panel map"><svg viewBox="0 0 661 ${y+8}" role="img" aria-label="Diagram: 23 links in the old menu regrouped into five offerings and a sign in link, with nine links moved off the main navigation."><text x="28" y="38" font-size="12" fill="var(--body)">Old menu</text><text x="412" y="38" font-size="12" fill="var(--body)">New menu</text><g fill="none" stroke-width="1.2">${lines}</g>${left}${right}</svg><ul>${list}</ul></div>`;
}

export default pic=>`<article class="case">
<div class="title"><p class="label">Throw pottery studio</p><h1 class="headline">The studio was simple. The website wasn’t.</h1></div>
<dl class="facts">
<div><dt>Role</dt><dd>Product &amp; Brand Designer (Sole designer)</dd></div>
<div><dt>Timeframe</dt><dd>Apr 2026-Dec 2026</dd></div>
<div><dt>Skills</dt><dd>Brand strategy, Information architecture, Product design, Web design</dd></div>
<div><dt>Team</dt><dd>JP (Owner), Sam (Engineering)</dd></div>
</dl>
<p>Throw is a pottery studio in Provo and Lehi, Utah. Its website grew one page at a time until customers couldn’t tell what to book or how to become a member. I designed a new design system, website, booking flow and member portal. Now beginners can book a class without calling to ask questions, and members can manage their own membership. It launched in November 2026.</p>

${fade('laptop',pic('throw-hero-before','The old Throw home page on a laptop, headed Welcome to Throw Art Studio'),pic('throw-hero','The new Throw home page on a laptop, headed Learn to throw'))}
<dl class="stats">
<div><dt>23 → 5</dt><dd>Menu links</dd></div>
<div><dt>37 pages → 18 pages</dt><dd>Overall pages</dd></div>
<div><dt>At the studio → online</dt><dd>How you join</dd></div>
<div><dt>19</dt><dd>Conflicts resolved</dd></div>
</dl>

<section>${kicker('The Problem','Customers couldn’t tell where to go')}<p class="headline">The site was complex because Throw had added to it, piece by piece, as the business grew.</p></section>
<div class="panel menus">${[1,2,3,4,5].map(i=>pic('throw-old-menu-'+i,`Old Throw mobile menu, screen ${i} of 5`)).join('')}</div>
<div class="problems">
<div>${item('01-Same class, different name','The same class was sold under different names across 23 menu links, so people couldn’t tell which one was right for them.')}${quote('I didn’t know that a Pottery Wheel Experience was a one-time class.')}</div>
<div>${item('02-You booked before you knew the details','You had to pick a day and time before you knew what the class involved. So checkout tried to explain everything in long blocks of text, and some of that text contradicted itself.')}${quote('So clay is included, but I pay for it in the studio? Is it included or not?')}</div>
<div>${item('03-You had to call or visit to join','Memberships are Throw’s biggest source of revenue, but you couldn’t buy one online. Every new member depended on staff answering a call or a message.')}${quote('Oh, I can’t buy a membership here?')}</div>
</div>

<section>${kicker('The Solution','Fewer choices &amp; clearer answers')}${item('01-Decide what Throw sells','Before designing anything, I needed to know what Throw actually sold. The price list, staff FAQ and website disagreed in 19 places, including two prices for the Pro membership. I put it all in one doc, and JP and I resolved every conflict. That doc became the source of truth for every page I designed.')}</section>
<section class="stack"><p class="headline">The first step was designing the part no one sees.</p>
<div class="panel doc">${pic('throw-conflicts','Table headed Conflicts to Resolve, comparing the price list, FAQ and website with the final decision')}</div>
<p>Part of the doc JP and I worked through. Each row is a place where the sources disagreed. Later sections covered the 12 policies that weren’t written down anywhere.</p></section>
<section class="stack"><p>Next, JP and I mapped how people usually get into pottery. A one-time class sparks interest, a 4-week course teaches the basics, and a membership is where people build skill. That became the site’s structure. The old menu’s 23 links became 5 offerings, ordered from least to most commitment.</p>${menuMap()}</section>
<div class="pair">
<div>${fade('phone',pic('throw-class-page-before','Old booking page on a phone, a long block of text describing the class'),pic('throw-class-page','New class page on a phone, showing price, when, where and what is included'))}${item('02-Answer questions before people book','The old flow asked people to pick a time before they knew what the class was, so checkout had to explain everything. Now each class page covers the price, what’s included, when and where, before you book.')}</div>
<div>${fade('phone',pic('throw-membership-page-before','Old membership page on a phone, a form for booking a studio tour'),pic('throw-membership-page','New membership page on a phone, headed Choose your membership'))}${item('03-Online memberships','For the first time, people can buy a membership online. Once they sign in, members can book workshops, check kiln updates, and pause or cancel, all in one place.')}</div>
</div>

<section>${kicker('The Outcome','A site that answers your questions')}<p class="headline">People understood class and course sign ups but memberships had trouble converting</p></section>
${fade('laptop',pic('throw-outcome-before','Old class page on a laptop, headed Our Provo Pottery Classes, with paragraphs of small text'),pic('throw-outcome','New Throw home page on a laptop, showing pottery class, course and membership cards'))}
<div class="pair">
${item('01-Launched in November 2026','Bookings held steady through a full rebuild, and <strong>engagement rose from 42% to 50%</strong> in the first month.')}
${item('02-People understand what they’re booking','On the old site, testers couldn’t tell the classes apart or buy a membership. On the new site, all five booked a one-time class and a 4-week course without help.')}
${item('03-We set up tracking','I asked Sam to track drop off, conversion and the questions customers asked. This tracking didn’t exist in a consolidated place before, so now everyone had access to the same numbers.')}
${item('04-Members can join online','6 people signed up in the first 4 weeks, which wasn’t possible before.','One early learning was that 90% of visitors left the plans page without picking a plan, and all five testers found the tiers confusing. So I redesigned the page (shown above) to put the tiers side by side and show billing up front.')}
</div>

<section>${kicker('Key takeaways','What I learned')}
<div class="lessons"><div>
${item('The website was a symptom','The confusing pages came from products and policies that had never been decided. Helping JP simplify what he sells mattered more than any screen I designed.')}
${item('Someone has to be committed to keeping things simple','The old site got messy one quick addition at a time, and the new one could too. Since I left just a month after the site was launched I wrote a guide for adding a class or changing a policy without breaking the structure. Next time I’d plan for who owns a site after launch from the very first week.')}
</div><div>
${item('I work best with a PM','There was no PM on this project, so I took on the work a PM usually owns: setting scope, deciding what made v1, and managing the client relationship. I do some of this in my day-to-day design work, but owning it fully showed me how much a PM shapes the product.','It also showed me that I do my best work in collaboration. The developer’s focus was on delivering what the client asked for, and the client had a steady stream of new ideas. I was often the one pushing for a simpler experience, one where customers could easily understand what Throw offers and how to sign up. Holding that line alone was hard. I missed having a partner to test ideas with and to help make the case to stakeholders.','Next time I’m in a role like this, I’ll set up decision-making earlier. I’ll agree on goals and scope up front and write down the reasons behind each decision, so that advocating for simplicity is a shared standard rather than one person’s opinion.')}
</div></div></section>
</article>${fadeScript}`;
