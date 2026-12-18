<template>
    <section :id="id" class="docs-section column no-wrap">
        <h2 class="text-h2">{{ title }}</h2>
        <slot />
    </section>
</template>

<script setup lang="ts">
// One section of an article: a heading and its content. The id is the link target that the
// navigation and the "On this page" list use.
defineProps<{
    id: string;
    title: string;
}>();
</script>

<style scoped lang="scss">
.docs-section {
    gap: var(--or-space-16);
    padding-top: var(--or-space-24);
}
</style>
