// The About page. Copy comes from the Figma frame "155:5503".
// The resume is files/sydney-robertson-resume.pdf. To update it, replace that file and keep the name.
const part=(h,...p)=>`<section><h2>${h}</h2>${p.map(x=>`<p>${x}</p>`).join('')}</section>`;
export default pic=>`<div class="about">
${pic('about-portrait','Portrait of Sydney Robertson, smiling')}
<section><h1 class="label">About me</h1><p>I’m Sydney, a product designer in Utah. For the past five years I’ve designed at Chatbooks, the app people use to turn their camera rolls into printed photo books. I started as an intern and now lead design on new features.</p></section>
${part('How I work','I once heard that when LEGO tests a new set and kids can’t build it from the wordless instructions, they change the set, not the instructions. That’s how I try to design. Our job isn’t to explain something complicated. It’s to make the thing less complicated, so people don’t carry that load. If I had to sum up what I bring as a designer, it’s this: I take on the complexity so the people using it don’t have to.')}
${part('Get in touch','<a href="mailto:writesydney@gmail.com">writesydney@gmail.com</a> · <a href="https://www.linkedin.com/in/sydney-robertson-a5b866132/" target="_blank" rel="noopener">LinkedIn</a> · <a href="sydney-robertson-resume.pdf" target="_blank">Resume PDF</a><br>Based in Utah, open to remote or hybrid.')}
${part('Outside of design','When I’m not working, I’m usually climbing. I love how it forces me to focus completely on the problem in front of me. In winter, I ski both in bounds and in the backcountry. It’s my favorite way to fight off the winter gloom. I also make ceramics at a studio every week. After a day of screens, it’s refreshing to do something completely analog.')}
<div class="photos">${pic('about-climbing','Climbing in the mountains, holding a rope on a steep rock face')}${pic('about-skiing','Two people skiing up a snowy hill')}${pic('about-ceramics','Looking at shelves of handmade ceramics')}</div>
</div>`;
