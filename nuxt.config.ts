export default defineNuxtConfig({
  $development: {
    vite: {
      server: {
        allowedHosts: ["wired-informally-chicken.ngrok-free.app"],
      },
    },
  },
  app: {
    head: {
      titleTemplate: "%siteName %separator %s",
    },
  },
  compatibilityDate: "2026-05-03",
  css: ["~/assets/css/main.css"],
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
    },
    families: [
      {
        name: "Roboto",
        provider: "google",
      },
    ],
  },
  hub: {
    db: "sqlite",
  },
  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxthub/core",
    "@nuxtjs/seo",
    "@vueuse/nuxt",
  ],
  nitro: {
    preset: "cloudflare_module",
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
  ogImage: {
    zeroRuntime: true,
  },
  routeRules: {
    "/2026/6-reds-summer-cup/uitschrijven/**": { headers: { "Referrer-Policy": "strict-origin" } },
    "/api/bookings/stripe/callback": { headers: { "Referrer-Policy": "strict-origin" } },
    // The 2026 edition used to live at the unversioned path. Confirmation emails still link
    // there (uitschrijven, betaal-QR), so keep those URLs working. Temporary redirects on purpose:
    // a next edition may reclaim /6-reds-summer-cup.
    "/6-reds-summer-cup": { redirect: "/2026/6-reds-summer-cup" },
    "/6-reds-summer-cup/**": { redirect: "/2026/6-reds-summer-cup/**" },
    "/api/6-reds-summer-cup/**": { redirect: "/api/2026/6-reds-summer-cup/**" },
  },
  runtimeConfig: {
    public: {
      gaMeasurementId: "", // NUXT_PUBLIC_GA_MEASUREMENT_ID
      stripePublishableApiKey: "", // NUXT_PUBLIC_STRIPE_PUBLISHABLE_API_KEY
    },
    calApiKeys: JSON.parse(process.env.NUXT_CAL_API_KEYS ?? "{}"),
    calBookingGuests: JSON.parse(process.env.NUXT_CAL_BOOKING_GUESTS ?? "[]"),
    brevoApiKey: "", // NUXT_BREVO_API_KEY
    calWebhookSecret: "", // NUXT_CAL_WEBHOOK_SECRET
    stripeSecretApiKey: "", // NUXT_STRIPE_SECRET_API_KEY
    stripeWebhookSecret: "", // NUXT_STRIPE_WEBHOOK_SECRET
  },
  schemaOrg: {
    identity: {
      type: "LocalBusiness",
      "@type": "SportsActivityLocation",
      name: "Play-ER",
      description: "Bij Play-ER in Beverlo (Beringen, Limburg) kun je snookeren, darten, poolen, golfbiljart en tafelvoetbal spelen.",
      address: {
        streetAddress: "Beverlo-Dorp 14",
        postalCode: "3581",
        addressLocality: "Beringen",
        addressRegion: "Limburg",
        addressCountry: "BE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 51.0879745,
        longitude: 5.2218059,
      },
      telephone: "+32469649875",
      email: "info@play-er.be",
      image: "/images/photos/snooker-darts.jpg",
      logo: "/web-app-manifest-512x512.png",
      sameAs: [
        "https://www.facebook.com/profile.php?id=61578975490198",
        "https://www.instagram.com/player_beverlo",
      ],
    },
  },
  site: {
    defaultLocale: "nl-BE",
    name: "Play-ER",
    url: "https://www.play-er.be",
  },
  sitemap: {
    exclude: [
      "/2026/6-reds-summer-cup/wedstrijdblad/**",
      "/2026/6-reds-summer-cup/uitschrijven/**",
    ],
    zeroRuntime: true,
  },
  ui: {
    colorMode: false,
  },
});
