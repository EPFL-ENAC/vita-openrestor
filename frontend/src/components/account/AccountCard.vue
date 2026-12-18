<template>
    <section
        :id="id"
        class="account-card column no-wrap rounded-xl"
        :class="{ 'account-card--danger': danger }"
    >
        <div class="account-card__heading column no-wrap">
            <h2 class="text-h3">{{ title }}</h2>
            <p v-if="subtitle" class="text-body-sm text-secondary">{{ subtitle }}</p>
        </div>
        <slot />
    </section>
</template>

<script setup lang="ts">
// One outlined card of the account page. The id is the link target of the left navigation.
withDefaults(
    defineProps<{
        id: string;
        title: string;
        subtitle?: string | undefined;
        // Red outline: the card holds actions that cannot be undone
        danger?: boolean;
    }>(),
    { subtitle: undefined, danger: false },
);
</script>

<style scoped lang="scss">
.account-card {
    gap: var(--or-space-20);
    padding: var(--or-space-24);
    border: 1px solid var(--or-border-default);

    &--danger {
        border-color: var(--or-status-danger-default);
    }

    &__heading {
        gap: var(--or-space-4);
    }
}
</style>
