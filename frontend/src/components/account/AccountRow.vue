<template>
    <div class="account-row row no-wrap items-center border-top-subtle">
        <div class="col column no-wrap account-row__text">
            <span class="text-label-lg">{{ title }}</span>
            <span class="text-body-sm text-secondary">{{ description }}</span>
        </div>
        <slot />
    </div>
</template>

<script setup lang="ts">
// One line of a card: what it is at the left, its badge and buttons (default slot) at the right
defineProps<{
    title: string;
    description: string;
}>();
</script>

<style scoped lang="scss">
.account-row {
    gap: var(--or-space-12);
    padding: var(--or-space-12) 0;

    &__text {
        gap: var(--or-space-2);
        min-width: 0;
    }
}
</style>
