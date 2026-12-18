<template>
    <main class="studio-split page-column row items-start">
        <div class="studio-split__main col column no-wrap">
            <slot />
        </div>
        <aside class="studio-split__aside">
            <slot name="aside" />
        </aside>
    </main>
</template>

<script setup lang="ts">
// Frame of the Studio pages that have a help panel: the content on the left (default slot)
// and the panel on the right (slot "aside"). On a narrow window the panel goes below.
</script>

<style scoped lang="scss">
.studio-split {
    gap: var(--or-space-40);
    padding-top: var(--or-space-40);
    padding-bottom: var(--or-space-64);

    &__main {
        gap: var(--or-space-32);
        min-width: 0;
    }

    &__aside {
        flex-shrink: 0;
        width: 320px;
    }
}

@media (max-width: $breakpoint-sm-max) {
    .studio-split {
        &__main,
        &__aside {
            flex-basis: 100%;
            width: 100%;
        }
    }
}
</style>
