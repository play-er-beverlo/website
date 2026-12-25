<script setup>
defineProps({
  title: { type: String, required: true },
  // Date of the last change to the text, already formatted for display.
  updated: { type: String, required: true },
});
</script>

<!-- eslint-disable vue/no-multiple-template-root -->
<template>
  <div class="w-full bg-neutral-500 shadow-lg">
    <app-header base="/" />
  </div>
  <article class="legal mx-auto w-full max-w-3xl px-8 py-16">
    <h1>{{ title }}</h1>
    <p class="text-sm text-neutral-600">Laatst bijgewerkt op {{ updated }}</p>
    <slot />
  </article>
</template>

<style scoped>
@reference "../assets/css/main.css";

.legal :deep(h2) {
  @apply mt-10 mb-3;
}

.legal :deep(p),
.legal :deep(ul) {
  @apply mt-3 leading-7;
}

.legal :deep(ul) {
  @apply list-disc space-y-2 ps-5;
}

.legal :deep(a) {
  @apply underline underline-offset-2;
}

.legal :deep(.table-scroll) {
  @apply mt-4 overflow-x-auto;
}

.legal :deep(table) {
  @apply w-full text-left text-sm leading-6;
}

.legal :deep(th),
.legal :deep(td) {
  @apply border-b border-neutral-200 py-2 pe-4 align-top;
}

.legal :deep(code) {
  @apply text-[0.8125rem] whitespace-nowrap;
}
</style>
