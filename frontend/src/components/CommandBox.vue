<template>
    <!-- Terminal box: the command, with its copy button in the top right corner -->
    <div class="command-box row no-wrap items-start rounded-sm bg-sunken border-default">
        <code class="command-box__command col text-body2">{{ command }}</code>
        <q-btn
            flat
            round
            dense
            size="sm"
            :icon="copyIcon"
            :class="`command-box__copy--${state}`"
            :aria-label="copyLabel"
            :title="copyLabel"
            @click="copy"
        />
    </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { copyToClipboard } from 'quasar';
import { useI18n } from 'vue-i18n';
import { matCheck, matContentCopy, matErrorOutline } from '@quasar/extras/material-icons';

// A command to copy into a terminal. Line breaks in the command are kept.
const props = defineProps<{ command: string }>();

const { t } = useI18n();

// After a click, the copy icon shows the result for a moment: a check mark, or an error
// icon when the browser refuses the clipboard (an iframe, a denied permission). The
// command stays selectable, so the label of the error tells the user to select it.
const RESULT_MS = 2000;
type CopyState = 'idle' | 'done' | 'failed';
const state = ref<CopyState>('idle');
let timer: ReturnType<typeof setTimeout> | undefined;

const COPY_ICONS: Record<CopyState, string> = {
    idle: matContentCopy,
    done: matCheck,
    failed: matErrorOutline,
};
const copyIcon = computed(() => COPY_ICONS[state.value]);

const copyLabel = computed(() => {
    if (state.value === 'done') {
        return t('command.copied');
    }
    return state.value === 'failed' ? t('command.copyFailed') : t('command.copy');
});

async function copy() {
    try {
        await copyToClipboard(props.command);
        state.value = 'done';
    } catch {
        state.value = 'failed';
    }
    clearTimeout(timer);
    timer = setTimeout(() => (state.value = 'idle'), RESULT_MS);
}

// A new command starts with the copy icon
watch(
    () => props.command,
    () => (state.value = 'idle'),
);

onBeforeUnmount(() => clearTimeout(timer));
</script>

<style scoped lang="scss">
.command-box {
    gap: var(--or-spacing-sm);
    padding: var(--or-spacing-sm-md);
    color: var(--or-text);

    // The page turns off text selection: the command must stay selectable
    &__command {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        user-select: text;
        font-family: inherit;
    }

    &__copy--done {
        color: var(--or-text-success);
    }

    &__copy--failed {
        color: var(--q-negative);
    }
}
</style>
