import Icon from "./Icon.jsx";
import { useState } from "preact/hooks";
import { sports } from "./sports.js";
import { buttonGlow } from "./button-glow.js";
import SportCard from "./SportCard.jsx";
import heroImage from "./assets/hero-friends.png";
import eventImage from "./assets/event/spikeball.jpg";

const featuredIndices = [0, 16, 2, 6, 10, 12];
const catalog = [...featuredIndices.map((index) => sports[index]), ...sports.filter((_, index) => !featuredIndices.includes(index))];

export default function HomePage() {
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <section class="home-hero page-width" aria-labelledby="home-title">
        <div class="hero-composition" data-tilt>
          <div class="hero-copy">
            <h1 id="home-title">ZNAJDŹ<br />SWÓJ<br /><span class="hero-last-word">RUCH<span class="orange-dot">.</span></span></h1>
            <div class="hero-intro"><div class="hero-actions"><a {...buttonGlow} class="button button-primary" href="./Quiz/">Znajdź swój sport <span aria-hidden="true"><Icon name="arrow-up-right" /></span></a><a {...buttonGlow} class="button button-dark" href="https://docs.google.com/forms/d/e/1FAIpQLSek3jrWwokrVQnmCw2zdqMxaCUphdXh5SBs5Bqfwz43N9NAGQ/viewform?usp=dialog">Zgłoś się do udziału <span aria-hidden="true"><Icon name="arrow-up-right" /></span></a></div></div>
          </div>
          <div class="hero-visual" aria-hidden="true">
            <span class="hero-outline-word">PLAY</span>
            <img class="hero-athlete hero-friends" src={heroImage} alt="" fetchPriority="high" />
            <div class="hero-orange-overlay" />
          </div>
        </div>
      </section>

      <section class="home-event page-width" data-reveal>
        <a href="./Event/" class="home-event-image" aria-label="Poznaj wydarzenie Sportnisz"><img src={eventImage} alt="Gra w SpikeBall" loading="lazy" /><span class="round-arrow" aria-hidden="true"><Icon name="arrow-up-right" /></span></a>
        <div class="home-event-copy"><h2>Event<br /><span class="muted-text">Sportowy</span></h2><p>Dowiedz się więcej</p><a {...buttonGlow} class="button button-primary home-event-cta" href="./Event/">Poznaj wydarzenie <span aria-hidden="true"><Icon name="arrow-up-right" /></span></a><span class="home-photo-credit">Zdjęcie: <a href="https://commons.wikimedia.org/wiki/File:Spikeball_game.jpg">Esmé James</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></span></div>
      </section>

      <section class="home-manifesto page-width" data-reveal>
        <h2>Nie każdy musi<br />grać <span class="muted-text">w to samo.</span></h2>
        <p>Od frisbee po slackline.<br />Sprawdź, co Cię porusza.</p>
      </section>

      <section class="sport-catalog page-width" id="sporty" aria-labelledby="catalog-title">
        <header class="section-heading" data-reveal><h2 id="catalog-title">Wybierz coś<br /><span class="muted-text">nieoczywistego.</span></h2></header>
        <div class="sport-list" id="sports-catalog-list">
          {(showAll ? catalog : catalog.slice(0, 6)).map((sport, index) => <SportCard key={sport.name} {...sport} index={index} />)}
        </div>
        <div class="catalog-more"><button {...buttonGlow} class="button button-outline" type="button" aria-expanded={showAll} aria-controls="sports-catalog-list" onClick={() => setShowAll(!showAll)}>{showAll ? "Pokaż mniej" : "Zobacz wszystkie 18 sportów"}<span aria-hidden="true"><Icon name={showAll ? "minus" : "plus"} /></span></button></div>
      </section>

      <section class="quiz-invitation" data-reveal>
        <div class="page-width quiz-invitation-inner"><h2>Nie wiesz od<br />czego zacząć<span>?</span></h2><a {...buttonGlow} class="button button-dark" href="./Quiz/">Sprawdź w quizie <span aria-hidden="true"><Icon name="arrow-up-right" /></span></a></div>
      </section>
    </>
  );
}
