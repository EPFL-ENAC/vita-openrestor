<template>
    <q-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)">
        <!-- A div: Quasar gives pointer events back only to a div child of the dialog -->
        <div
            class="download-dialog column no-wrap rounded-lg bg-raised"
            role="document"
            :aria-label="title"
        >
            <div class="row no-wrap items-start justify-between">
                <div class="download-dialog__heading column no-wrap">
                    <h2 class="text-h5 q-ma-none">{{ title }}</h2>
                    <p v-if="size" class="text-body2 text-muted q-ma-none">{{ size }}</p>
                </div>
                <q-btn
                    v-close-popup
                    flat
                    round
                    dense
                    :icon="matClose"
                    :aria-label="t('dialog.close')"
                />
            </div>

            <p class="text-body1 text-soft q-ma-none">{{ t('datasets.download.intro') }}</p>

            <command-box :command="command" />

            <p class="text-body2 text-muted q-ma-none">
                {{ t('datasets.download.resume') }}
                <a
                    class="download-dialog__link"
                    href="https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
                    target="_blank"
                    rel="noopener"
                    >{{ t('datasets.download.install') }}</a
                >
            </p>
        </div>
    </q-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { matClose } from '@quasar/extras/material-icons';
import CommandBox from 'components/CommandBox.vue';
import { formatSize } from './download';

// Download of a bucket prefix: the sync command to copy into a terminal.
// A command, not a browser download, because the splits are terabytes and the command resumes.
const props = defineProps<{
    modelValue: boolean;
    title: string;
    // null when the size is not known
    sizeBytes: number | null;
    command: string;
}>();

const emit = defineEmits<{
    'update:modelValue': [open: boolean];
}>();

const { t, locale } = useI18n();

const size = computed(() =>
    props.sizeBytes === null ? null : formatSize(props.sizeBytes, locale.value),
);
</script>

<style scoped lang="scss">
.download-dialog {
    gap: var(--or-spacing-md);
    width: 560px;
    max-width: 100%;
    padding: var(--or-spacing-md-lg);
    color: var(--or-text);

    &__heading {
        gap: var(--or-spacing-xs);
    }

    &__link {
        color: var(--q-primary);
    }
}
</style>
