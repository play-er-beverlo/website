<script setup lang="ts">
// Midnight in Belgium at the end of 1 January.
const holidayBannerEndsAt = Date.parse("2027-01-02T00:00:00+01:00");
const showHolidayBanner = useState("holiday-banner-visible", () => Date.now() < holidayBannerEndsAt);
let holidayBannerTimeout: ReturnType<typeof setTimeout>;

onMounted(() => {
  const remaining = holidayBannerEndsAt - Date.now();
  showHolidayBanner.value = remaining > 0;
  if (remaining > 0) {
    holidayBannerTimeout = setTimeout(() => {
      showHolidayBanner.value = false;
    }, remaining);
  }
});

onUnmounted(() => clearTimeout(holidayBannerTimeout));
</script>

<!-- eslint-disable vue/no-multiple-template-root -->
<template>
  <nuxt-loading-indicator color="#00adee" />
  <div v-if="showHolidayBanner" class="shrink-0 bg-blue-400 px-4 py-2.5 text-center text-sm text-blue-950 sm:text-base">
    <p>
      <strong>Gesloten op 24, 25 en 31 december en 1 januari.</strong>
      <span class="block sm:ms-2 sm:inline">Fijne feestdagen!</span>
    </p>
  </div>
  <main class="flex-auto flex flex-col">
    <slot />
  </main>
  <app-footer class="flex-initial" />
</template>
