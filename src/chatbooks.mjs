// Case study: Chatbooks catch-up flows. Copy comes from the Figma frame "Case study 3".
// CHECK: the four headlines were read from a low-resolution preview.
import {kicker,item,quote,rows} from './parts.mjs';
const H={
  title:'People wanted their books. They were just behind.',
  problem:'Every month they waited, the pile got bigger and starting got harder.',
  studio:'First, we took the work off her plate.',
  outcome:'More people printed with Smart Select. Studio users printed more books each.',
};
const FUNNEL=[['Opened',100,100],['Tapped start',58.2,45.2],['Picked a month',43.5,28],['Sent photos',24.6,12.5],['Made a book',22.2,12.4],['Printed',16.8,10.8]];
const pct=v=>v==100?'100%':v.toFixed(1)+'%';
const bar=(cls,name,v)=>`<div class="bar ${cls}"><i style="width:${v*.86}%"></i><span><span class="skip">${name} </span>${pct(v)}</span></div>`;
const match=(a,b,c,cls)=>`<div class="match ${cls}"><p>${a}</p><i></i><p><strong>${b}</strong><br>${c}</p></div>`;

export default pic=>`<article class="case">
<div class="title"><p class="label">Chatbooks catch-up flows</p><h1 class="headline">${H.title}</h1></div>
${rows('facts',[['Role','Product Designer'],['Timeframe','2026'],['Skills','Product design, Interaction design, UX writing'],['Team','Marissa [title], Nick (iOS), Christie (Research), Heather (Data)']])}
<p>Chatbooks subscribers earn a credit for a new photo book every month. When life gets busy, the credits pile up and so does the guilt. I designed two flows that help people catch up on several books at once. In Studio, a real designer makes the books. In Smart Select, the app picks the photos and she has the final say.</p>

<div class="panel screens">${pic('chatbooks-hero-studio','Studio introduction screen')}${pic('chatbooks-hero-smart','Smart Select introduction screen')}${pic('chatbooks-hero-next','Screen inviting her to start the next book')}</div>
${rows('stats',[['24,000+','Books printed in 90 days'],['16.8% / 10.8%','Opened → printed (Smart Select / Studio)'],['2.7 / 3.6','Books per person who printed (Smart Select / Studio)'],['July → September','Studio launch → Smart Select launch']])}

<section>${kicker('The Problem','Wanting to catch up wasn’t enough')}<p class="headline">${H.problem}</p></section>
<div class="panel backlog">${pic('chatbooks-backlog','App screen listing a backlog of unmade books')}</div>
<div class="problems">
<div>${item('01-They still loved the books','In interviews, no one was angry or checked out. They were nurses, new parents and caregivers who had run out of time.')}${quote('“I love them, I’m just behind.”','Subscriber interview')}</div>
<div>${item('02-Starting was the hard part','Once people sat down, making the books was quick, often 15 to 30 minutes. There was just never a reason to start today.')}${quote('“I am a procrastinator and was able to do all four.”','Subscriber who printed 4+ books')}</div>
<div>${item('03-They caught up in bursts','People didn’t go back to one book a month. They made several in one sitting, but the app still had them start each one from scratch.')}${quote('She waits until she’s ready to “bang out” several books at once.','From an interview with a subscriber since 2015')}</div>
</div>

<section>${kicker('The Solution','Two ways to catch up')}${item('01-Studio: let someone else do it','We launched the Studio catch-up flow in July. She picks a month and sends her photos, and a real designer makes the book. She gets a text when the draft is ready and has 7 days to make changes before it prints.')}</section>
<section class="stack"><p class="headline">${H.studio}</p>
<div class="panel screens five">${['introduction','month picker','send photos','camera roll','confirmation'].map((n,i)=>pic('chatbooks-studio-'+(i+1),`Studio flow, step ${i+1}: ${n}`)).join('')}</div>
<p>The Studio flow. After each month, she’s invited to keep going with the next one.</p></section>
<section class="stack"><p>In its first two months, about 1 in 10 people who saw the flow printed a book. Handing over your photos is a big ask, and research showed some subscribers didn’t want to give up control of what went in. So we designed a second flow, Smart Select, and matched each one to how far behind someone was.</p>
<div class="panel matches"><div class="match head"><p>How far behind</p><i></i><p>What we suggest</p></div>
${match('3–8 unused credits','Smart Select','The app picks, she approves','smart')}${match('9+ unused credits','Studio','A real designer makes them','studio')}${match('Not sure','Choose your own way','A screen that compares both','')}</div></section>
<div class="pair">
<div><div class="panel phone">${pic('chatbooks-smart-review','Smart Select review screen with a grid of chosen photos')}</div>${item('02-Smart Select: do most of it for her','She picks the months and the app finds her best photos for each one. She can swap or remove anything before it prints, so it’s less work and she keeps the final say.')}</div>
<div><div class="panel phone">${pic('chatbooks-smart-next','Screen showing the next book ready to review')}</div>${item('03-Keep the momentum going','Research showed that progress carried people forward. When she finishes one book, the next is ready to review, so she never has to start over from the home screen.')}</div>
</div>

<section>${kicker('The Outcome','Two flows, two kinds of help')}<p class="headline">${H.outcome}</p></section>
<figure class="panel funnel"><figcaption><strong>Share of flow opens that reached each step</strong><p><i class="smart"></i>Smart Select<i class="studio"></i>Studio</p></figcaption>
${FUNNEL.map(([n,a,b])=>`<div class="step"><p>${n}</p><div>${bar('smart','Smart Select',a)}${bar('studio','Studio',b)}</div></div>`).join('')}</figure>
<div class="pair">
${item('01-24,000+ books in 90 days','From late September to December, people printed about 16,000 books through Smart Select and 8,600 through Studio.')}
${item('02-Smart Select reached the finish more','16.8% of opens led to a printed book within 30 days, compared with 10.8% for Studio. The two flows reach different people, so this isn’t a head-to-head test.')}
${item('03-Studio went deeper','Studio is aimed at the people furthest behind. When they printed, they averaged 3.6 books each, compared with 2.7 for Smart Select.')}
${item('04-Backlogs got smaller','42.5% of behind subscribers who opened a flow shrank their backlog in about five weeks, compared with 11.7% of those who didn’t.','That doesn’t prove the flows caused it. People who open one may already be more motivated to catch up.')}
</div>

<section>${kicker('Key takeaways','What I learned')}
<div class="lessons"><div>
${item('Being behind isn’t one problem','Some people want it handled for them. Others want a head start and the final say. Designing for both worked better than looking for one perfect flow.')}
${item('My best guesses still needed testing','We tested a shorter Studio intro and preselecting months in Smart Select. Early results showed no clear win for either, which reminded me that fewer steps isn’t always what people need.')}
</div><div>
${item('What I’d do next','Most people still leave early. More than 40% of Smart Select opens, and over half of Studio opens, end on the first screen. I’d start there, with a clearer promise of what happens next and how long it takes.','I’d also hold back a small group who never see the flows. That would show how many of these books wouldn’t have been made otherwise, which is the question I can’t answer yet.')}
</div></div></section>
</article>`;
