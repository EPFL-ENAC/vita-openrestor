<template>
    <span class="user-avatar row inline no-wrap items-center justify-center text-label-sm">
        {{ initials }}
    </span>
</template>

<script setup lang="ts">
// Account initials (Figma "Avatar")
defineProps<{
    initials: string;
}>();
</script>

<style scoped lang="scss">
.user-avatar {
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    border-radius: var(--or-radius-full);
    background: var(--or-bg-muted);
    color: var(--or-text-primary);
}
</style>
