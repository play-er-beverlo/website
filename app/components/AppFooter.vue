<script lang="ts" setup></script>

<template>
  <footer class="w-full py-6">
    <div
      class="flex flex-col sm:flex-row gap-4 mx-auto max-w-6xl px-8 sm:justify-between items-center text-center"
    >
      <div class="copyright">
        &copy; {{ new Date().getFullYear() }} Play-ER. Alle rechten voorbehouden.
      </div>
      <div class="flex flex-wrap items-center justify-center gap-x-6 print:hidden">
        <nuxt-link to="/privacybeleid" class="inline-flex min-h-11 items-center">Privacybeleid</nuxt-link>
        <nuxt-link to="/cookiebeleid" class="inline-flex min-h-11 items-center">Cookiebeleid</nuxt-link>
        <analytics-consent />
      </div>
      <div class="website-by">
        Website door
        <a href="https://steffbeckers.com/nl" target="_blank" rel="noopener noreferrer"
          >Steff Beckers</a
        >
      </div>
    </div>
  </footer>
</template>

<style scoped>
@reference "./../assets/css/main.css";

footer {
  @apply bg-neutral-500 text-white;
}
</style>
