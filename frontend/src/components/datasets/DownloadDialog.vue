<template>
    <app-dialog
        :model-value="modelValue"
        :title="t('datasets.dialog.title')"
        :subtitle="t('datasets.dialog.subtitle')"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <dataset-picker v-model="datasetId" class="download-dialog__picker" />

        <div class="column no-wrap">
            <div
                v-for="row in rows"
                :key="row.id"
                class="download-dialog__split row no-wrap items-center border-top-subtle"
            >
                <div class="download-dialog__text col column no-wrap">
                    <span class="text-label-md">{{ row.name }}</span>
                    <span class="text-body-sm text-secondary">{{ row.text }}</span>
                </div>
                <app-checkbox
                    :model-value="selected.includes(row.id)"
                    :aria-label="t('datasets.dialog.include', { split: row.name })"
                    @update:model-value="(checked) => toggleSplit(row.id, checked)"
                />
            </div>
        </div>

        <div class="download-dialog__run column no-wrap">
            <span class="text-label-md text-secondary">{{ t('datasets.dialog.run') }}</span>
            <code-block v-if="command" :code="command" :copyable="false" />
            <p v-else class="text-body-sm text-status-warning" role="status">
                {{ t('datasets.dialog.noSplit') }}
            </p>
        </div>

        <template #actions>
            <app-button
                v-if="zipLabel"
                class="download-dialog__zip"
                icon="download"
                :label="zipLabel"
                @click="notice.preview()"
            />
            <q-space />
            <app-button
                variant="neutral"
                :icon="copyIcon"
                :label="copyLabel"
                :disable="command === null"
                @click="copyCommand"
            />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppCheckbox from 'components/AppCheckbox.vue';
import AppDialog from 'components/AppDialog.vue';
import CodeBlock from 'components/CodeBlock.vue';
import DatasetPicker from 'components/DatasetPicker.vue';
import { useCopy } from 'src/composables/useCopy';
import { useNotice } from 'src/composables/useNotice';
import type { DatasetId } from 'src/constants/datasets';
import { useDatasetsStore } from 'src/stores/datasets';
import type { Dataset, SplitId } from 'src/types/datasets';
import { formatNumber } from 'src/utils/format';
import { DEFAULT_DOWNLOAD_SPLITS, DOWNLOAD_SPLIT_ORDER, downloadCommand } from './command';
import { formatBytes, joinBullet } from './format';

// "Download data": the user picks a dataset and its splits, and gets one terminal command
// to copy. Nothing downloads in the browser: the full sets are too large for that.
const props = defineProps<{
    modelValue: boolean;
    // The dataset that is selected when the dialog opens
    initialDataset: DatasetId;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t, locale } = useI18n();
const notice = useNotice();
const store = useDatasetsStore();
const { copied, copy } = useCopy();

const datasetId = ref<DatasetId>(props.initialDataset);
const selected = ref<SplitId[]>([]);

const dataset = computed(() => store.byId(datasetId.value));

function splitsOf(target: Dataset): SplitId[] {
    return DOWNLOAD_SPLIT_ORDER.filter((id) => target.splits.some((split) => split.id === id));
}

// Each opening starts from the dataset of the button that opened it, with the two splits
// that a submission needs
watch(
    () => props.modelValue,
    (open) => {
        if (open) {
            datasetId.value = props.initialDataset;
            selected.value = splitsOf(dataset.value).filter((id) =>
                DEFAULT_DOWNLOAD_SPLITS.includes(id),
            );
        }
    },
    { immediate: true },
);

// Another dataset keeps the chosen splits that it has
watch(datasetId, () => {
    const available = splitsOf(dataset.value);
    selected.value = selected.value.filter((id) => available.includes(id));
});

function toggleSplit(id: SplitId, checked: boolean) {
    selected.value = checked
        ? [...selected.value, id]
        : selected.value.filter((split) => split !== id);
}

// What the dialog says under the name of a split. The words depend on what the dataset
// publishes: a clip count, classes, clean references, a download size.
function splitText(target: Dataset, id: SplitId): string {
    const split = target.splits.find((s) => s.id === id);
    if (!split) {
        throw new Error(`Dataset "${target.id}" has no "${id}" split`);
    }
    if (id === 'evaluation') {
        return t(`datasets.dialog.split.evaluation.${target.references}`);
    }
    if (split.clipCount === null) {
        return id === 'test'
            ? t('datasets.dialog.split.test.uncounted')
            : t(`datasets.split.${id}.use`);
    }
    const count = formatNumber(split.clipCount, locale.value);
    if (id === 'test') {
        const key = target.degradationClasses.length > 0 ? 'perClass' : 'plain';
        return t(`datasets.dialog.split.test.${key}`, { count });
    }
    if (id === 'train' && target.downloadBytes !== null) {
        const size = formatBytes(target.downloadBytes, locale.value);
        return t('datasets.dialog.split.train', { count, size });
    }
    if (id === 'validation') {
        return t('datasets.dialog.split.validation', { count });
    }
    return t(`datasets.split.${id}.use`);
}

const rows = computed(() =>
    splitsOf(dataset.value).map((id) => ({
        id,
        name: t(`datasets.split.${id}.name`),
        text: splitText(dataset.value, id),
    })),
);

// null when no split is chosen: there is nothing to run
const command = computed(() =>
    selected.value.length > 0 ? downloadCommand(datasetId.value, selected.value) : null,
);

const zipLabel = computed(() => {
    const bytes = dataset.value.sampleZipBytes;
    if (bytes === null) {
        return null;
    }
    return joinBullet(t('datasets.actions.sampleZip'), formatBytes(bytes, locale.value));
});

const copyIcon = computed(() => (copied.value ? 'check' : 'copy'));
const copyLabel = computed(() =>
    copied.value ? t('datasets.dialog.copied') : t('datasets.dialog.copy'),
);

async function copyCommand() {
    if (command.value !== null) {
        await copy(command.value);
    }
}
</script>

<style scoped lang="scss">
.download-dialog {
    // The three chips fit on one line of the dialog with the 4 px gap (the design has 6 px)
    &__picker.dataset-picker {
        gap: var(--or-space-4);
    }

    &__split {
        gap: var(--or-space-16);
        padding: var(--or-space-12) 0;
    }

    &__text {
        gap: var(--or-space-2);
        min-width: 0;
    }

    &__run {
        gap: var(--or-space-4);
    }

    // Keeps the two spaces on each side of the bullet in the button label
    &__zip :deep(.q-btn__content) {
        white-space: pre;
    }
}
</style>
