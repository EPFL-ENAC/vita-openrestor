<template>
    <router-link
        :to="to"
        class="arrow-link row inline no-wrap items-center text-label-md text-link"
    >
        <span>{{ label }}</span>
        <app-icon name="arrow-right" :size="14" />
    </router-link>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';
import AppIcon from 'components/AppIcon.vue';

// A link in the accent text color with an arrow after it, to another page of the site
defineProps<{
    label: string;
    to: RouteLocationRaw;
}>();
</script>

<style scoped lang="scss">
.arrow-link {
    align-self: flex-start;
    gap: var(--or-space-4);
}
</style>
