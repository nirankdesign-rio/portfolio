export function wildflowerPage() {
 const art=(n,alt,extra='')=>`<figure class="wf-art ${extra}"><img src="/assets/work-wildflower-${n}.webp" alt="${alt}" loading="lazy" decoding="async"></figure>`;
 const motion=(name,poster,label)=>`<figure class="wf-motion"><video loop muted playsinline preload="none" poster="/assets/work-wildflower-${poster}.webp" aria-label="${label}" data-project-video><source src="/assets/wildflower-${name}-loop.mp4" type="video/mp4"></video><button type="button" class="motion-control" data-video-toggle aria-label="Play ${label}">Play motion</button></figure>`;
 const story=(n,title,text)=>`<section class="wf-story"><span class="label">${n} / ${title}</span><div>${text}</div></section>`;
 return `<main class="subpage wf-page" id="main">
 <header class="wf-heading"><a class="label" href="/#works">Selected work / 01</a><div class="wf-title"><h1>Wildflower</h1><p>Comfort, with<br>a little character.</p></div><dl class="wf-meta"><div><dt>Discipline</dt><dd>Brand identity</dd></div><div><dt>Sector</dt><dd>Fashion & lifestyle</dd></div><div><dt>Year</dt><dd>2024</dd></div><div><dt>Designer</dt><dd>Niran K</dd></div></dl></header>
 ${motion('fashion',1,'Wildflower fashion identity')}
 ${story('01','The starting point',`<h2>Everyday comfort.<br>An expressive identity.</h2><p>Wildflower began with a simple ambition: comfortable clothing with a touch of glamour. The identity needed to feel happy and approachable, with room to grow beyond its first womenswear collection.</p><p>I explored that balance through a hand-drawn mark, a clear typographic foundation, and a palette that moves between grounded and playful.</p>`)}
 ${art(6,'Wildflower flower emblem and hand-drawn wordmark construction')}
 ${story('02','The character',`<h2>A small gesture.<br>A recognisable mark.</h2><p>A looping, thread-like W sits inside a flower-shaped emblem. The same gesture leads the wordmark, bringing a personal, tactile quality to an otherwise simple name.</p><p>The emblem can stand on its own on a label or bag. Alongside the full name, it becomes part of a broader visual language.</p>`)}
 ${motion('fabric',7,'Wildflower wordmark on blue fabric')}
 ${story('03','The system',`<h2>Softness, with structure.</h2><p>Instrument Sans gives the identity a clear, flexible voice. Around it, blue, green and plum sit alongside warmer yellow and orange accents—a palette with space for quiet moments and brighter expressions.</p>`)}
 <div class="wf-system">${art(5,'Instrument Sans typography study')}${art(8,'Wildflower palette: Hazel Green, Blue Angel, Light Plum, White, Shocking Orange and Texas Rose')}</div>
 ${story('04','Out in the world',`<h2>From the label<br>to the larger picture.</h2><p>The presentation brings the identity into fashion imagery, packaging, retail signage and printed materials. These applications show how the same mark and palette can change scale while keeping a consistent character.</p>`)}
 ${art(9,'Wildflower applications across billboards, fashion photography, packaging and shopping bags','wf-applications')}
 ${art(10,'Overview of the Wildflower identity across colour, fabric, symbol and wordmark','wf-overview')}
 <section class="wf-end"><span class="label">Wildflower / Brand identity</span><h2>Wildflower.</h2><a class="line-link" href="https://www.behance.net/gallery/204537333/Brand-Identity-Wildflower" target="_blank" rel="noopener noreferrer">View the original presentation</a><div class="wf-end-nav"><a href="/#works">All selected work</a><a href="/contact/">Let’s chat</a></div></section>
 </main>`;
}
