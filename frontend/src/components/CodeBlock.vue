<template>
    <div class="code-block row no-wrap items-start bg-inverse rounded-md">
        <pre class="code-block__code col text-mono-md">{{ code }}</pre>
        <button
            v-if="copyable"
            type="button"
            class="code-block__copy plain-button"
            :aria-label="copied ? t('copy.done') : t('copy.action')"
            @click="copy"
        >
            <app-icon :name="copied ? 'check' : 'copy'" :size="16" />
        </button>
    </div>
</template>

<script setup lang="ts">
import AppIcon from 'components/AppIcon.vue';
import { useI18n } from 'vue-i18n';
import { useCopy } from 'src/composables/useCopy';

// Terminal commands and other text to copy, on the inverse surface (dark in the light theme,
// light in the dark theme). Long lines wrap.
const props = withDefaults(
    defineProps<{
        code: string;
        copyable?: boolean;
    }>(),
    { copyable: true },
);

const { t } = useI18n();
const { copied, copy: copyText } = useCopy();

function copy() {
    void copyText(props.code);
}
</script>

<style scoped lang="scss">
.code-block {
    gap: var(--or-space-12);
    padding: var(--or-space-12) var(--or-space-16);
    color: var(--or-text-inverse);

    &__code {
        min-width: 0;
        margin: 0;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        user-select: text;
    }

    &__copy {
        flex-shrink: 0;
        height: 20px;
        color: var(--or-text-inverse);
    }
}
</style>
