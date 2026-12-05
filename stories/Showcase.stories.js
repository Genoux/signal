const componentCount = Object.keys(import.meta.glob('./components/*.stories.js')).length;

export default { title: 'Showcase' };

export const Hero = {
  render: () => `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero-copy">
    <p class="eyebrow">signal · design system</p>
    <h1 id="hero-title">Quiet until something needs you.</h1>
    <p class="hero-lead">Tokens and plain-CSS components for tools that watch work happen. The chrome stays grey, one loud colour marks what waits on you, and every fact is visible before you act.</p>
    <ul class="facts">
      <li><b>${componentCount}</b><span>components</span></li>
      <li><b>0</b><span>dependencies</span></li>
      <li><b>2</b><span>themes</span></li>
      <li><b>AA</b><span>WCAG 2.2</span></li>
    </ul>
    <p class="hero-note">Switch between Signal, dark, and Fog, light, from the toolbar. Every value is read from <code>css/signal.css</code>, generated from one token file.</p>
  </div>
  <div class="hero-demo">
    <div class="hero-window">
      <div class="hero-titlebar"><span>atlas</span><span class="sg-tag">sample data</span></div>
      <div class="hero-rail">
        <div class="sg-section-head sg-section-head--wait"><span>needs you</span><span class="sg-section-head__count">1</span></div>
        <div class="sg-attn" tabindex="0">
          <div class="sg-attn__title">Approve the database migration</div>
          <div class="sg-attn__meta">assistant · laptop:atlas</div>
          <div class="sg-attn__status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><span>wants to run a command</span><em class="sg-attn__age">waiting 4m</em></div>
          <div class="sg-attn__cmd"><i class="sg-prompt">$</i> pnpm db:migrate</div>
          <div class="sg-attn__actions"><button class="sg-btn sg-btn--primary" type="button"><kbd>Enter</kbd>open</button><button class="sg-btn" type="button"><kbd>l</kbd>locate</button></div>
        </div>
        <div class="sg-section-head"><span>running</span><span class="sg-section-head__count">2</span></div>
        <div class="sg-row" tabindex="0"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><span class="sg-row__title">Rewrite search ranking</span><span class="sg-row__age">12m</span><span class="sg-row__meta">builder · 4 of 7 call sites moved</span></div>
        <div class="sg-row" tabindex="0"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><span class="sg-row__title">Lay out the map view</span><span class="sg-row__age">6m</span><span class="sg-row__meta">assistant · drawing the rail</span></div>
        <div class="sg-section-head sg-section-head--done"><span>done</span><span class="sg-section-head__count">1</span></div>
        <div class="sg-row" tabindex="0"><svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span class="sg-row__title">Landing page copy pass</span><span class="sg-row__age">41m</span><span class="sg-row__meta">website · 3 files</span></div>
      </div>
    </div>
  </div>
</section>
`,
};

export const Principles = {
  render: () => `
<div class="principles-stage">
<h2>Principles</h2>
<p class="group-lead">Three rules decide almost every choice in the system.</p>
<div class="principles">
  <article class="principle">
    <div aria-hidden="true" class="principle-demo"><span class="sg-chip"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><b>4</b> running</span><span class="sg-chip"><svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><b>2</b> done</span><span class="sg-chip"><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><b>1</b> waiting</span></div>
    <h3>Quiet until needed</h3>
    <p>Surfaces, borders and text stay graphite. Only something waiting on you gets the loud colour, and nothing else pulses for attention.</p>
  </article>
  <article class="principle">
    <div aria-hidden="true" class="principle-demo principle-type"><span class="principle-sans">Approve the database migration</span><span class="principle-mono">assistant · laptop:atlas · 18m</span></div>
    <h3>Mono for machines, sans for prose</h3>
    <p>Names, paths, numbers and commands are set in JetBrains Mono. Sentences a person reads are set in Instrument Sans.</p>
  </article>
  <article class="principle">
    <div aria-hidden="true" class="principle-demo principle-glyphs"><span><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>waiting</span><span><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>running</span><span><svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>done</span><span><svg class="sg-icon sg-tone-err" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg>failed</span><span><svg class="sg-icon sg-tone-idle" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>asleep</span></div>
    <h3>Glyph, colour and word</h3>
    <p>A status is never colour alone. Each has its own glyph, and the word always sits beside it or in its accessible name.</p>
  </article>
</div>
</div>
`,
};
