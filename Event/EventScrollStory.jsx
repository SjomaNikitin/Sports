import Icon from "../Icon.jsx";
import { buttonGlow } from "../button-glow.js";
import { useScrollStory } from "./use-scroll-story.js";

export default function EventScrollStory({ cards }) {
  const { rootRef, activeScene, goToScene } = useScrollStory(cards.length + 1);
  const chapters = ["Początek", ...cards.map((card) => card.label)];

  return (
    <section ref={rootRef} class="event-scroll-story" style={{ "--scene-count": chapters.length }} aria-label="Poznaj wydarzenie Sportnisz">
      <div class="event-story-stage">
        <div class="event-story-orbit" aria-hidden="true"><span /></div>
        <div class="event-story-topline page-width">
          <span class="eyebrow"><i aria-hidden="true" /> 02 / WYDARZENIE</span>
          <a class="event-story-skip" href="#event-sports">Poznaj sporty <span aria-hidden="true"><Icon name="arrow-up-right" /></span></a>
        </div>

        <div class="event-scenes">
          <header class="event-scene event-scene-intro page-width" id="event-scene-0">
            <div class="event-intro-type">
              <span class="event-scene-kicker">RUCH TO ZDROWIE</span>
              <h1>SPRÓBUJ<br />SAM<span class="event-orange">.</span></h1>
            </div>
            <div class="event-intro-aside">
              <span class="event-intro-star" aria-hidden="true"><Icon name="asterisk" /></span>
              <p>Nietypowe sporty</p>
              <span class="eyebrow">4 SPORTY. WSPÓLNA ENERGIA.</span>
            </div>
            <span class="event-intro-watermark" aria-hidden="true">PLAY</span>
          </header>

          {cards.map(({ title, label, description, sport, showEventDetails }, index) => (
            <article class={`event-scene event-scene-story page-width${index % 2 ? " event-scene-reversed" : ""}${showEventDetails ? " event-scene-registration" : ""}`} id={`event-scene-${index + 1}`} key={label} aria-labelledby={`event-scene-title-${index + 1}`}>
              <div class="event-scene-copy">
                <p class="event-scene-kicker"><span>0{index + 1}</span> {label}</p>
                <h2 id={`event-scene-title-${index + 1}`}>{title}</h2>
                <p class="event-scene-description">{description}</p>
                <span class="event-scene-sign" aria-hidden="true"><Icon name={index === 1 ? "arrow-up-right" : "plus"} /></span>
              </div>
              {showEventDetails ? (
                <aside class="event-info-box" aria-label="Informacje o wydarzeniu">
                  <h2 class="event-info-title">SZCZEGÓŁY WYDARZENIA</h2>
                  <dl class="event-info-list">
                    <div><dt>Data</dt><dd>16 stycznia 2027</dd></div>
                    <div><dt>Godzina</dt><dd>13:00–16:00</dd></div>
                    <div class="event-info-address"><dt>Adres</dt><dd>OSIR Mokotów - Niegocińska 2A, 02-698 Warszawa<br />Warszawa</dd></div>
                    <div><dt>Co zabrać?</dt><dd>Wygodne buty, strój sportowy i wodę</dd></div>
                    <div><dt>Sporty</dt><dd>Frisbee, Kubb, Beach Paddle, SpikeBall/Round Net</dd></div>
                  </dl>
                  <a {...buttonGlow} class="button button-primary event-register-button" href={'https://docs.google.com/forms/d/e/1FAIpQLSek3jrWwokrVQnmCw2zdqMxaCUphdXh5SBs5Bqfwz43N9NAGQ/viewform?usp=dialog'}>
                    Zgłoś się do udziału <span aria-hidden="true"><Icon name="arrow-up-right" /></span>
                  </a>
                  <p class="event-register-note">Zgłoszenia do 14 stycznia</p>
                </aside>
              ) : <figure class="event-scene-figure">
                <div class="event-scene-image-wrap">
                  <img style={{ objectPosition: sport.imagePosition }} src={sport.image} alt={sport.imageAlt} loading="eager" decoding="async" />
                  <span class="event-scene-image-index" aria-hidden="true">0{index + 1}</span>
                  <span class="event-scene-image-line" aria-hidden="true" />
                </div>
                <figcaption><span>SPORTNISZ / WSPÓLNIE W RUCHU</span><span>0{index + 1} — 03</span></figcaption>
              </figure>}
            </article>
          ))}
        </div>

        <div class="event-story-bottom page-width">
          <span class="event-scroll-hint">PRZEWIŃ, ABY ODKRYĆ <span aria-hidden="true"><Icon name="arrow-down" /></span></span>
          <nav class="event-chapters" aria-label="Rozdziały wydarzenia">
            {chapters.map((label, index) => (
              <button type="button" key={label} aria-label={`${index === 0 ? "Start" : `Rozdział ${index}`}: ${label}`} aria-current={activeScene === index ? "step" : undefined} aria-controls={`event-scene-${index}`} onClick={() => goToScene(index)}><span aria-hidden="true">{index === 0 ? "START" : `0${index}`}</span></button>
            ))}
          </nav>
          <span class="event-chapter-count" aria-hidden="true">0{activeScene} <span>/ 03</span></span>
        </div>
        <div class="event-story-progress" aria-hidden="true" />
      </div>
    </section>
  );
}
