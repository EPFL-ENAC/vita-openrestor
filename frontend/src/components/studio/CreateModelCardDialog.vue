<template>
    <app-dialog
        :model-value="modelValue"
        :title="t('studio.createCard.title')"
        :subtitle="t('studio.createCard.subtitle')"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <div class="create-card__fields row no-wrap items-start">
            <app-input v-model="name" class="col" :label="t('studio.createCard.name')" />
            <app-select
                v-model="version"
                class="create-card__version"
                :label="t('studio.createCard.version')"
                :options="versionOptions"
            />
        </div>

        <!-- The preview takes no file: the two files of the design are listed below -->
        <button
            type="button"
            class="create-card__drop plain-button column no-wrap items-center rounded-lg"
            @click="notice.preview()"
        >
            <app-icon name="upload" :size="22" />
            <span class="text-label-md">{{ t('studio.createCard.drop.title') }}</span>
            <span class="text-body-sm text-secondary">{{ t('studio.createCard.drop.hint') }}</span>
        </button>

        <ul v-if="files.length > 0" class="create-card__files column no-wrap">
            <li
                v-for="row in fileRows"
                :key="row.name"
                class="create-card__file row no-wrap items-center bg-surface rounded-md"
            >
                <app-icon name="file" :size="18" />
                <div class="col column no-wrap create-card__file-text">
                    <span class="text-mono-md ellipsis">{{ row.name }}</span>
                    <span class="text-body-sm text-secondary">
                        {{ row.first }}
                        <span class="create-card__bullet" aria-hidden="true">•</span>
                        {{ row.second }}
                    </span>
                </div>
                <button
                    type="button"
                    class="create-card__remove plain-button"
                    :aria-label="t('studio.createCard.file.remove', { file: row.name })"
                    @click="removeFile(row.name)"
                >
                    <app-icon name="x" :size="16" />
                </button>
            </li>
        </ul>

        <section
            v-if="filesComplete"
            class="create-card__checks column no-wrap border-subtle rounded-lg"
        >
            <h3 class="text-label-md text-secondary">{{ t('studio.createCard.preflight') }}</h3>
            <div
                v-for="check in draft.checks"
                :key="check.id"
                class="create-card__check row no-wrap items-center text-body-sm"
                :class="check.state === 'passed' ? 'text-default' : 'text-secondary'"
            >
                <app-icon
                    :name="check.state === 'passed' ? 'check' : 'clock'"
                    :size="16"
                    :class="check.state === 'passed' ? 'text-status-success' : 'text-secondary'"
                />
                <span class="col">{{ checkText(check.id) }}</span>
            </div>
        </section>

        <p v-if="showMissing && !canCreate" class="text-body-sm text-status-danger" role="alert">
            {{ t('studio.createCard.missing') }}
        </p>

        <template #actions>
            <app-button v-close-popup variant="ghost" :label="t('studio.cancel')" />
            <app-button
                variant="neutral"
                :label="t('studio.createCard.submit')"
                :loading="saving"
                @click="create"
            />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';
import AppIcon from 'components/AppIcon.vue';
import AppInput from 'components/AppInput.vue';
import AppSelect from 'components/AppSelect.vue';
import { useNotice } from 'src/composables/useNotice';
import { TRACKS } from 'src/constants/datasets';
import { useStudioStore } from 'src/stores/studio';
import type { DraftFile, ModelCardDraft, PreflightCheck } from 'src/types/studio';

// "Create a model card": a model name, a version and the two files of a local export.
// The checks show once both files are there. The preview uploads nothing: the dialog opens
// with the files of the last export, as the server reports them.
const props = defineProps<{
    modelValue: boolean;
    draft: ModelCardDraft;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();
const notice = useNotice();
const store = useStudioStore();

const name = ref('');
const version = ref('');
const files = ref<DraftFile[]>([]);
const saving = ref(false);
// The reminder shows only after a first try to create
const showMissing = ref(false);

// Each opening starts again from the draft
watch(
    () => props.modelValue,
    (open) => {
        if (open) {
            name.value = props.draft.name;
            version.value = props.draft.version;
            files.value = [...props.draft.files];
            showMissing.value = false;
        }
    },
    { immediate: true },
);

const versionOptions = computed(() =>
    props.draft.versions.map((value) => ({ value, label: value })),
);

// A card needs the restored audio and the metrics
const filesComplete = computed(() =>
    (['audio', 'metrics'] as const).every((kind) => files.value.some((f) => f.kind === kind)),
);
const canCreate = computed(() => name.value.trim() !== '' && filesComplete.value);

const trackName = computed(() => {
    const track = TRACKS.find((item) => item.id === props.draft.trackId);
    if (!track) {
        throw new Error(`Unknown track "${props.draft.trackId}"`);
    }
    return track.name;
});

// Each file with the two facts under its name
const fileRows = computed(() =>
    files.value.map((file) => {
        if (file.kind === 'audio') {
            return {
                name: file.name,
                first: t('studio.createCard.file.audio', { count: file.wavFiles }),
                second: file.degradationClass,
            };
        }
        return {
            name: file.name,
            first: t('studio.createCard.file.metrics', { split: file.split }),
            second: t('studio.createCard.file.run', { id: file.runId }),
        };
    }),
);

function checkText(id: PreflightCheck): string {
    return t(`studio.createCard.check.${id}`, {
        track: trackName.value,
        degradation: props.draft.degradationClass,
        ...props.draft.testOutputs,
    });
}

function removeFile(fileName: string) {
    files.value = files.value.filter((f) => f.name !== fileName);
}

async function create() {
    showMissing.value = true;
    if (!canCreate.value) {
        return;
    }
    saving.value = true;
    try {
        await store.createModel({ name: name.value, version: version.value });
        emit('update:modelValue', false);
    } finally {
        saving.value = false;
    }
}
</script>

<style scoped lang="scss">
.create-card {
    &__fields {
        gap: var(--or-space-12);
    }

    &__version {
        flex-shrink: 0;
        width: 140px;
    }

    &__drop {
        gap: var(--or-space-4);
        padding: var(--or-space-20) var(--or-space-16);
        border: 1px dashed var(--or-border-strong);
        color: var(--or-text-primary);
        text-align: center;

        &:hover {
            background: var(--or-bg-surface);
        }
    }

    &__files {
        gap: var(--or-space-4);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__file {
        gap: var(--or-space-12);
        padding: var(--or-space-8) var(--or-space-12);
    }

    &__file-text {
        min-width: 0;
    }

    &__bullet {
        margin: 0 var(--or-space-4);
    }

    &__remove {
        flex-shrink: 0;
        height: 16px;
        color: var(--or-text-secondary);
    }

    &__checks {
        gap: var(--or-space-8);
        padding: var(--or-space-16);
    }

    &__check {
        gap: var(--or-space-8);
    }
}
</style>
