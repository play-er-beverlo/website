<script setup lang="ts">
useSeoMeta({
  title: "Cookiebeleid",
  description:
    "Welke cookies en lokale opslag de website van Play-ER gebruikt, waarvoor ze dienen en hoe je je keuze voor Google Analytics wijzigt.",
});
</script>

<template>
  <legal-page title="Cookiebeleid" updated="25 december 2026">
    <p>
      Cookies zijn kleine bestanden die een website op je toestel bewaart. Lokale opslag werkt
      gelijkaardig: je browser onthoudt gegevens voor deze website. Hieronder lees je wat we
      gebruiken en waarvoor. Hoe we met persoonsgegevens omgaan, staat in ons
      <nuxt-link to="/privacybeleid">privacybeleid</nuxt-link>.
    </p>

    <h2>Google Analytics: alleen met je toestemming</h2>
    <p>
      Met Google Analytics meten we welke pagina's bezocht worden, zodat we de website kunnen
      verbeteren. Google Analytics laadt pas nadat je op “Toestaan” klikt. Advertentiefuncties en
      Google-signalen staan uit.
    </p>
    <div class="table-scroll" tabindex="0" role="region" aria-label="Cookies van Google Analytics">
      <table>
        <thead>
          <tr>
            <th scope="col">Cookie</th>
            <th scope="col">Doel</th>
            <th scope="col">Bewaartermijn</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>_ga</code></td>
            <td>Bezoekers van elkaar onderscheiden</td>
            <td>Standaard 2 jaar</td>
          </tr>
          <tr>
            <td><code>_ga_…</code></td>
            <td>Je bezoek (sessie) bijhouden</td>
            <td>Standaard 2 jaar</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>Je keuze wijzigen</h2>
    <p>
      Klik onderaan elke pagina op “Cookievoorkeuren” om je toestemming te geven of in te trekken.
      Kies je “Weigeren”, dan stopt de meting en verwijderen we de cookies van Google Analytics.
      Weigeren heeft geen invloed op de rest van de website.
    </p>

    <h2>Stripe: voorschot bij een reservatie</h2>
    <p>
      We gebruiken Stripe uitsluitend om het voorschot bij een online reservatie te laten betalen.
      Stripe laadt samen met het reservatieformulier op de startpagina, dus ook als je nog niets
      reserveert. Het plaatst dan cookies om betalingen te beveiligen en fraude te voorkomen.
    </p>
    <div class="table-scroll" tabindex="0" role="region" aria-label="Cookies van Stripe">
      <table>
        <thead>
          <tr>
            <th scope="col">Cookie</th>
            <th scope="col">Doel</th>
            <th scope="col">Bewaartermijn</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>__stripe_mid</code></td>
            <td>Fraude voorkomen</td>
            <td>1 jaar</td>
          </tr>
          <tr>
            <td><code>__stripe_sid</code></td>
            <td>Fraude voorkomen</td>
            <td>30 minuten</td>
          </tr>
          <tr>
            <td><code>m</code> (m.stripe.com)</td>
            <td>Fraude voorkomen</td>
            <td>Meer dan 1 jaar</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Meer uitleg vind je in het
      <a href="https://stripe.com/legal/cookies-policy" target="_blank" rel="noopener noreferrer"
        >cookiebeleid van Stripe</a
      >.
    </p>

    <h2>Google Maps: 360°-tour</h2>
    <p>
      De 360°-tour op de startpagina komt van Google Maps en laadt samen met die pagina, los van je
      keuze voor Google Analytics. Je browser maakt daarbij verbinding met Google, dat cookies kan
      plaatsen of uitlezen. Meer uitleg vind je bij
      <a
        href="https://policies.google.com/technologies/cookies?hl=nl"
        target="_blank"
        rel="noopener noreferrer"
        >hoe Google cookies gebruikt</a
      >.
    </p>

    <h2>Lokale opslag voor de werking van de website</h2>
    <p>
      Deze gegevens bewaart je browser op je eigen toestel, tot je ze zelf wist. Ze zijn nodig om je
      keuzes en ingevulde formulieren te onthouden.
    </p>
    <div class="table-scroll" tabindex="0" role="region" aria-label="Lokale opslag">
      <table>
        <thead>
          <tr>
            <th scope="col">Naam</th>
            <th scope="col">Wat we onthouden</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>analytics-consent</code></td>
            <td>Je keuze voor Google Analytics</td>
          </tr>
          <tr>
            <td><code>booking:…</code></td>
            <td>
              Je gekozen spel, locatie, datum, tijdslot en duur, je naam, e-mailadres en
              telefoonnummer, en je lopende reservatie
            </td>
          </tr>
          <tr>
            <td><code>sixRedsSummerCup:…</code></td>
            <td>Je naam en e-mailadres bij een inschrijving voor de 6 Reds SummER Cup</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>Cookies zelf verwijderen</h2>
    <p>
      Via de instellingen van je browser kun je cookies en lokale opslag altijd wissen of blokkeren.
      Blokkeer je Stripe, dan kun je het voorschot van een reservatie mogelijk niet online betalen.
    </p>

    <h2>Vragen</h2>
    <p>
      Mail naar <a href="mailto:info@play-er.be">info@play-er.be</a> of bel
      <a href="tel:+32469649875">+32 469 64 98 75</a>.
    </p>
  </legal-page>
</template>
