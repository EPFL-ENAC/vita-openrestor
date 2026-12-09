<template>
    <!-- Clicks fall through to the button: the split card opens the download dialog -->
    <button
        type="button"
        class="split-download plain-button row inline no-wrap items-center rounded-pill text-caption text-weight-bold text-no-wrap"
        :aria-label="a11yLabel"
        :disabled="disable"
        :title="disable ? t('datasets.download.notPublished') : undefined"
    >
        <img :src="downloadIcon" width="12" height="12" alt="" />
        {{ label }}
    </button>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import downloadIcon from 'assets/icons/download-16.svg';

// One download button of a split card: outlined pill
defineProps<{
    label: string;
    // Full name read by screen readers ("Download original audio of the Train split")
    a11yLabel: string;
    // The files are not published yet
    disable?: boolean;
}>();

const { t } = useI18n();
</script>

<style scoped lang="scss">
.split-download {
    gap: var(--or-spacing-xs);
    height: 32px;
    padding: 0 var(--or-spacing-sm-md);
    border: 1px solid var(--or-border-strong);
    color: var(--or-text);

    &:hover:enabled {
        background: var(--or-bg-control);
    }

    &:disabled {
        border-color: transparent;
        background: var(--or-bg-control);
        color: var(--or-text-placeholder);
        cursor: not-allowed;

        img {
            opacity: 0.4;
        }
    }
}
</style>
