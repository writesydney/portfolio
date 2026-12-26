// Building blocks shared by the case studies.
export const kicker=(a,b)=>`<div class="kicker"><h2>${a}</h2><p>${b}</p></div>`;
export const item=(h,...p)=>`<div class="item"><h3>${h}</h3>${p.map(x=>`<p>${x}</p>`).join('')}</div>`;
export const quote=(q,who)=>`<blockquote><p>${q}</p><footer>${who}</footer></blockquote>`;
export const rows=(cls,list)=>`<dl class="${cls}">${list.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
