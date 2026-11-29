<script setup lang="ts">
// The Google Maps embed captures scroll-wheel input for zoom, which hijacks
// page scrolling. Gate it behind a click so the page scrolls normally until
// the visitor explicitly wants to interact with the tour.
const tourActive = ref(false);

// The home section fades through a few photos of the venue. The other photos
// are only rendered after mount so they don't delay the first one.
// The order is shuffled once per page load. useState carries the server's order
// to the client, so both render the same first photo.
const homePhotos = useState("home-photos", () => {
  const remaining = [
    "/images/photos/snooker-muurschildering.jpg",
    "/images/photos/pool-darts.jpg",
    "/images/photos/snooker-darts.jpg",
    "/images/photos/zithoek-bar.jpg",
    "/images/photos/snooker.jpg",
  ];
  const shuffled = [];
  while (remaining.length > 0) {
    shuffled.push(...remaining.splice(Math.floor(Math.random() * remaining.length), 1));
  }
  return shuffled;
});
const homePhotoIndex = ref(0);
const mounted = ref(false);
let homePhotoTimer = 0;

onMounted(() => {
  mounted.value = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  homePhotoTimer = window.setInterval(() => {
    homePhotoIndex.value = (homePhotoIndex.value + 1) % homePhotos.value.length;
  }, 6000);
});

onBeforeUnmount(() => clearInterval(homePhotoTimer));

const snookerDivisions = {
  "Eerste afdeling": "A, B en C",
  "Derde afdeling": "D",
  "Vierde afdeling": "E en F",
  "Vijfde afdeling": "G en H",
  "Zaterdagreeks": "I",
};

const photos = [
  { src: "/images/photos/zithoek-bar.jpg", alt: "Zithoek met muurschildering en bar" },
  { src: "/images/photos/snooker-darts.jpg", alt: "Snookertafels en dartsbanen" },
  { src: "/images/photos/darts.jpg", alt: "Dartsbanen" },
  { src: "/images/photos/snooker.jpg", alt: "Snookertafels" },
  { src: "/images/photos/pool-darts.jpg", alt: "Pooltafels, dartsbanen en zithoek" },
  { src: "/images/photos/golfbiljart-pool.jpg", alt: "Golfbiljart en pooltafel" },
  { src: "/images/photos/snooker-muurschildering.jpg", alt: "Snookertafels voor de muurschildering" },
  { src: "/images/photos/bar.jpg", alt: "Bar" },
  { src: "/images/photos/tafelvoetbal.jpg", alt: "Tafelvoetbal" },
  { src: "/images/photos/snooker-vooraanzicht.jpg", alt: "Snookertafels, vooraanzicht" },
];

useSeoMeta({
  title: "Snooker, Darts, Pool & Games in Beverlo (Beringen, Limburg)",
  keywords: "Play-ER, Beverlo, Beringen, Snooker, Darts, Pool, Golfbiljart, Tafelvoetbal, Kicker, Kaarten, poolen in Limburg, indoor activiteiten Limburg, teambuilding Limburg",
  description: "Kom snookeren, darten of poolen bij Play-ER in Beverlo (Beringen, Limburg). Speel ook kicker (tafelvoetbal) of golfbiljart. Reserveer of plan je teambuilding.",
  ogImage: new URL("/images/photos/snooker-darts.jpg", useSiteConfig().url).href,
  ogImageAlt: "Snookertafels en dartsbanen bij Play-ER in Beverlo",
  ogImageWidth: 1600,
  ogImageHeight: 739,
});
</script>

<!-- eslint-disable vue/no-multiple-template-root -->
<template>
  <section id="home" class="relative isolate w-full overflow-hidden shadow-lg">
    <template v-for="(photo, index) in homePhotos" :key="photo">
      <div
        v-if="index === 0 || mounted"
        class="absolute inset-0 -z-10 bg-cover bg-center transition-opacity duration-1000"
        :class="index === homePhotoIndex ? 'opacity-100' : 'opacity-0'"
        :style="{ backgroundImage: `url(${photo})` }"
      ></div>
    </template>
    <div class="home-overlay absolute inset-0 -z-10"></div>
    <app-header />
    <!-- TODO: Static header -->
    <!-- <div class="mx-auto max-w-6xl px-6 py-20 flex justify-center h-[656px]"> -->
    <div class="mx-auto max-w-6xl px-8 pb-20 flex justify-center h-[400px] md:h-[656px]">
      <div class="flex flex-col items-center justify-center gap-8">
        <img class="ps-10" src="~/assets/images/Play-ER_Dark.svg" alt="Play-ER logo" width="660" />
        <div class="text-lg text-white text-center px-8 text-shadow-xl">
          <h3 class="font-medium">OPENINGSUREN</h3>
          <div>maandag - donderdag vanaf <span class="text-primary">17:00</span></div>
          <div>vrijdag - zondag vanaf <span class="text-primary">13:00</span></div>
          <div class="mt-4">Van harte welkom!</div>
        </div>
      </div>
    </div>
  </section>
  <section id="reserveren" class="w-full shadow-lg">
    <div class="mx-auto max-w-6xl px-8 py-20">
      <div class="mx-auto flex max-w-xl flex-col gap-8">
        <h1>RESERVEREN</h1>
        <p>Een avondje snookeren, darten, poolen, ... met vrienden of een teambuilding met je collega's?</p>
        <app-booking />
      </div>
    </div>
  </section>
  <section id="events" class="w-full shadow-lg">
    <div class="mx-auto max-w-6xl px-8 py-20 flex flex-col gap-8">
      <h1>EVENTS</h1>
      <div class="grid grid-cols-1 gap-8">
        <nuxt-link
          to="/2026/6-reds-summer-cup#resultaten"
          class="event-card group flex flex-col md:flex-row gap-8 border-4 border-gray-700 p-8 text-white"
        >
          <div class="flex items-center justify-center md:basis-2/5">
            <img
              src="/images/2026/6-reds-summer-cup/logo-dark.svg"
              alt="6 Reds SummER Cup 2026 logo"
              class="w-full max-w-xs h-auto drop-shadow-lg"
            />
          </div>
          <div class="flex flex-1 flex-col gap-4">
            <div class="flex flex-wrap items-center gap-3">
              <h2>6 Reds SummER Cup 2026</h2>
              <span
                class="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary"
              >
                <u-icon name="i-lucide-lock" /> Enkel voor leden
              </span>
            </div>
            <p class="text-white">
              Een recreatieve zomercompetitie in 6 Reds snookerformat bij Play-ER. Vier toernooien
              van woensdag 17 juni t.e.m. vrijdag 31 juli, met finaledag op vrijdag 14 augustus 2026.
            </p>
            <span
              class="mt-auto inline-flex w-fit items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-medium text-white transition group-hover:bg-blue-600"
            >
              Bekijk de uitslagen
              <u-icon name="i-lucide-arrow-right" class="transition group-hover:translate-x-0.5" />
            </span>
          </div>
        </nuxt-link>
      </div>
    </div>
  </section>
  <section id="contact" class="w-full shadow-lg">
    <div class="mx-auto max-w-6xl px-8 py-20 flex flex-col gap-8">
      <h1 class="text-shadow-lg">CONTACT</h1>
      <div class="flex gap-10">
        <div class="flex flex-1 flex-col border-4 border-gray-700 bg-white">
          <div class="basis-[210px] flex flex-col justify-center overflow-hidden">
            <nuxt-img
              src="/images/play-er-store-front.jpg"
              alt="Voorgevel gebouw Play-ER"
              fit="cover"
            />
          </div>
          <div class="flex flex-col gap-8 p-8">
            <div class="flex flex-wrap gap-4">
              <div class="flex flex-1 flex-col">
                <div class="text-sm">Telefoonnummer</div>
                <a class="text-lg" href="tel:+32469649875">+32 469 64 98 75</a>
              </div>
              <div class="flex flex-1 flex-col">
                <div class="text-sm">E-mailadres</div>
                <a class="text-lg" href="mailto:info@play-er.be">info@play-er.be</a>
              </div>
            </div>
            <div class="flex flex-wrap gap-4">
              <div class="flex flex-1 flex-col">
                <div class="text-sm">Adres</div>
                <a
                  class="text-lg"
                  href="https://www.google.com/maps/place/Beverlo-Dorp+14,+3581+Beringen/@51.0877722,5.2255537,16.75z/data=!4m6!3m5!1s0x47c1305cb79abb61:0x409459a39482b087!8m2!3d51.0879745!4d5.2218059!16s%2Fg%2F11c2bsn6ss?entry=ttu&g_ep=EgoyMDI1MDczMC4wIKXMDSoASAFQAw%3D%3D"
                  >Beverlo-Dorp 14<br />3581 Beringen</a
                >
              </div>
              <div class="flex flex-1 flex-col">
                <div class="text-sm">btw-nummer</div>
                <div class="text-lg">BE 1024.080.468</div>
              </div>
            </div>
          </div>
        </div>
        <div class="hidden sm:flex flex-1"></div>
      </div>
    </div>
  </section>
  <section id="virtuele-tour" class="relative w-full aspect-[4/5] md:aspect-video max-h-[90vh] shadow-lg">
    <iframe
      src="https://www.google.com/maps/embed?pb=!4v1785139379558!6m8!1m7!1sCAoSHENJQUJJaERxczVPcDJKTlB3aVlKa21qSXZacEI.!2m2!1d51.0876369021636!2d5.221876303705498!3f24.8596647566065!4f0.2628490028937023!5f0.7820865974627469"
      class="absolute inset-0 h-full w-full border-0"
      :class="{ 'pointer-events-none': !tourActive }"
      allowfullscreen
      loading="lazy"
      referrerpolicy="strict-origin-when-cross-origin"
    ></iframe>
    <button
      v-if="!tourActive"
      type="button"
      class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40 transition hover:bg-black/50"
      @click="tourActive = true"
    >
      <h1 class="text-shadow-lg text-white">VERKEN PLAY-ER IN 360°</h1>
      <span class="text-white text-shadow-lg">Klik om te verkennen</span>
    </button>
    <button
      v-else
      type="button"
      class="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-md bg-black/60 px-3 py-2 text-sm text-white transition hover:bg-black/80"
      @click="tourActive = false"
    >
      <u-icon name="i-lucide-x" />
      Sluit tour
    </button>
  </section>
  <section id="games" class="w-full shadow-lg">
    <div class="mx-auto max-w-6xl px-8 py-20 flex flex-col gap-8">
      <h1>GAMES</h1>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div class="flex flex-col gap-4">
          <img src="/images/games/snooker.png" alt="Snooker afbeelding" />
          <h2>SNOOKER</h2>
          <p>
            Voor de strategen onder ons. Onze 3 full-size snookertafels bieden de perfecte setting
            voor een rustige maar intense game.
          </p>
        </div>
        <div class="flex flex-col gap-4">
          <img src="/images/games/darts.png" alt="Darts afbeelding" />
          <h2>DARTS</h2>
          <p>
            Speel zoals het hoort: op onze 8 vaste dartsblokken, met echte pijlen. Je kan bij ons
            ook spelen op 1 Scolia-dartsbaan met AI. Ideaal voor een stevig duel met vrienden of
            een gezellige mini-competitie.
          </p>
        </div>
        <div class="flex flex-col gap-4">
          <img src="/images/games/pool.png" alt="Pool afbeelding" />
          <h2>POOL</h2>
          <p>
            Dé klassieker. Onze 2 professionele pooltafels zijn perfect voor zowel beginners als
            doorgewinterde spelers.
          </p>
        </div>
        <div class="flex flex-col gap-4">
          <img src="/images/games/golfbiljart.jpg" alt="Golfbiljart afbeelding" />
          <h2>GOLFBILJART</h2>
          <p>
            Een spel met traditie, dat nog altijd even leuk blijft. Makkelijk op te pikken, moeilijk
            om te stoppen.
          </p>
        </div>
        <div class="flex flex-col gap-4">
          <img src="/images/games/tafelvoetbal.jpg" alt="Tafelvoetbal afbeelding" />
          <h2>TAFELVOETBAL</h2>
          <p>
            Een klassieker die nooit verveelt. Speel een snelle match met vrienden en ontdek wie het
            snelst scoort. Perfect voor een intens duel vol adrenaline.
          </p>
        </div>
        <!-- <div class="flex flex-col gap-4">
            <img src="/images/games/bingo.png" alt="Bingo afbeelding" />
            <h2>BINGO (18+)</h2>
            <p>
              Probeer je geluk aan onze legendarische Tony Rus Bingokast. Spannend, nostalgisch én
              verslavend leuk.
            </p>
          </div> -->
      </div>
    </div>
  </section>
  <section id="fotos" class="w-full overflow-hidden shadow-lg">
    <u-carousel
      v-slot="{ item }"
      :items="photos"
      loop
      arrows
      :autoplay="{ delay: 5000 }"
      :prev="{ color: 'neutral', variant: 'solid' }"
      :next="{ color: 'neutral', variant: 'solid' }"
      :ui="{
        container: 'ms-0',
        item: 'ps-0 sm:basis-1/2 lg:basis-1/3',
        prev: 'start-4 sm:start-4',
        next: 'end-4 sm:end-4',
      }"
    >
      <img :src="item.src" :alt="item.alt" loading="lazy" class="w-full aspect-[3/2] object-cover" />
    </u-carousel>
  </section>
  <section id="clubs" aria-labelledby="clubs-title" class="w-full shadow-lg">
    <div class="mx-auto max-w-6xl px-8 py-20 flex flex-col gap-8">
      <h1 id="clubs-title">CLUBS</h1>
      <div class="grid gap-8 md:grid-cols-2 md:gap-x-16">
        <div class="md:row-span-2">
          <h2>Snooker Play-ER</h2>
          <p class="mt-3">
            Onze clubavond is momenteel op zondagavond vanaf <strong>17 uur</strong>.
            Rond <strong>18 uur</strong> spelen we een toernooi met wie er is.
          </p>
          <p class="mt-3">Onze 9 ploegen spelen interclub bij Snooker Limburg in het seizoen 2026–2027.</p>
          <dl class="my-4 divide-y divide-neutral-200 border-y border-neutral-200">
            <div
              v-for="(teams, division) in snookerDivisions"
              :key="division"
              class="flex flex-wrap justify-between gap-x-4 py-2"
            >
              <dt>{{ division }}</dt>
              <dd class="font-medium">{{ teams }}</dd>
            </div>
          </dl>
          <a
            href="https://www.snookerlimburg.be/index.php?Itemid=102&amp;id=1&amp;option=com_content&amp;view=article"
            class="font-medium underline underline-offset-4"
          >Bekijk de uitslagen bij Snooker Limburg</a>
        </div>
        <div>
          <h2>Darts Play-ER</h2>
          <p class="mt-3">Onze dartsploeg speelt in de eerste afdeling van Mijn Darts.</p>
          <a
            href="https://mijndarts.be/competitie"
            class="mt-4 inline-block font-medium underline underline-offset-4"
          >Bekijk de competitie bij Mijn Darts</a>
          <p class="mt-8">Er is ook nog plaats voor nieuwe dartsploegen. Interesse?</p>
        </div>
        <div>
          <h2>Golfbiljart Play-ER?</h2>
          <p class="mt-3">
            Play-ER heeft nog geen golfbiljartclub. Wil je hier competitie komen spelen?
            Laat het ons weten!
          </p>
        </div>
      </div>
      <p class="border-t border-neutral-200 pt-6">
        Zin om mee te spelen? Bel Play-ER op
        <a class="whitespace-nowrap font-medium underline underline-offset-4" href="tel:+32469649875">+32 469 64 98 75</a>.
      </p>
    </div>
  </section>
</template>

<style scoped>
@reference "./../assets/css/main.css";

section#home {
  @apply bg-neutral-500;
  background: radial-gradient(circle, rgba(102, 102, 102, 1) 0%, rgba(50, 48, 49, 1) 75%);
}

/* Darkens the rotating photos so the logo and opening hours stay readable. */
.home-overlay {
  background-image: radial-gradient(circle, rgba(0, 0, 0, 0.4) 10%, rgba(0, 0, 0, 0.9) 100%);
}

section#contact {
  background-color: #f7f6f6; /* Google maps background color */
  background-image: url("~/assets/images/google_maps.png");
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
}

/* Continues the contact section's light background so it reads as one block. */
section#virtuele-tour {
  background-color: #f7f6f6;
}

/* Dark section, matching the 6 Reds Summer Cup "resultaten" section. */
section#events {
  @apply bg-neutral-500 text-white;
}

/* Mini 6-reds-summer-cup hero: the dark-background logo needs a dark card. */
.event-card {
  @apply bg-neutral-500 no-underline transition;
  background: radial-gradient(circle, rgba(102, 102, 102, 1) 0%, rgba(50, 48, 49, 1) 75%);
  background-image: radial-gradient(circle, rgba(0, 0, 0, 0.4) 10%, rgba(0, 0, 0, 0.9) 100%),
    url("~/assets/images/home_banner.jpg");
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
}

.event-card:hover {
  @apply border-primary;
}

/* The global h2 colour matches this card's dark background, so force white. */
.event-card h2 {
  @apply text-white;
}
</style>
