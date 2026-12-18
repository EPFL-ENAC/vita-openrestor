<template>
    <app-dialog
        :model-value="modelValue"
        :title="t('studio.studyDialog.title')"
        :subtitle="t('studio.studyDialog.subtitle')"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <p v-if="modelOptions.length === 0" class="text-body-md text-secondary">
            {{ t('studio.studyDialog.noModel') }}
        </p>
        <template v-else>
            <app-input v-model="name" :label="t('studio.studyDialog.name')" />

            <div class="create-study__versions row no-wrap items-start">
                <app-select
                    v-model="chosenModelId"
                    class="col"
                    :label="t('studio.studyDialog.model')"
                    :options="modelOptions"
                />
                <app-select
                    v-model="opponentId"
                    class="col"
                    :label="t('studio.studyDialog.opponent')"
                    :options="opponentOptions"
                />
            </div>

            <div class="column no-wrap">
                <div
                    v-for="option in OPTIONS"
                    :key="option.key"
                    class="create-study__option row no-wrap items-center border-top-subtle"
                >
                    <div class="col column no-wrap create-study__option-text">
                        <span class="text-label-md">{{ t(`${option.text}.title`) }}</span>
                        <span class="text-body-sm text-secondary">{{
                            t(`${option.text}.text`)
                        }}</span>
                    </div>
                    <app-toggle
                        v-model="options[option.key]"
                        :label="t(`${option.text}.title`)"
                        hide-label
                    />
                </div>
            </div>

            <p class="text-body-sm text-tertiary">{{ t('studio.studyDialog.note') }}</p>
        </template>

        <template #actions>
            <app-button v-close-popup variant="ghost" :label="t('studio.cancel')" />
            <app-button
                variant="neutral"
                :label="t('studio.studyDialog.submit')"
                :loading="saving"
                :disable="!canCreate"
                @click="create"
            />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';
import AppInput from 'components/AppInput.vue';
import AppSelect from 'components/AppSelect.vue';
import AppToggle from 'components/AppToggle.vue';
import { useStudioStore } from 'src/stores/studio';
import type { StudyOptions } from 'src/types/studio';

// "Create a listening study": a blind A/B comparison of one of the owner's versions with a
// public version. The three switches set what listeners can hear and how they can answer.
const props = withDefaults(
    defineProps<{
        modelValue: boolean;
        // The version the study starts with (the card whose button opened the dialog).
        // Without it, the first version that has results.
        modelId?: string | undefined;
    }>(),
    { modelId: undefined },
);

const emit = defineEmits<{
    'update:modelValue': [value: boolean];
    // The study exists: the parent shows its link
    created: [studyId: string];
}>();

const OPTIONS = [
    { key: 'degradedInput', text: 'studio.studyDialog.input' },
    { key: 'allowTie', text: 'studio.studyDialog.tie' },
    { key: 'shortListen', text: 'studio.studyDialog.listen' },
] as const satisfies readonly { key: keyof StudyOptions; text: string }[];

const { t } = useI18n();
const store = useStudioStore();

const name = ref('');
const chosenModelId = ref('');
const opponentId = ref('');
const options = reactive<StudyOptions>({ degradedInput: true, allowTie: true, shortListen: true });
const saving = ref(false);

// A study needs restored audio: only the versions with results
const modelOptions = computed(() =>
    (store.studio?.models ?? [])
        .filter((model) => model.audioUploaded && model.metricsIn)
        .map((model) => ({ value: model.id, label: `${model.name} ${model.version}` })),
);
const opponentOptions = computed(() =>
    (store.studio?.opponents ?? []).map((model) => ({ value: model.id, label: model.label })),
);

const modelLabel = computed(
    () => modelOptions.value.find((option) => option.value === chosenModelId.value)?.label,
);
const canCreate = computed(
    () => name.value.trim() !== '' && chosenModelId.value !== '' && opponentId.value !== '',
);

function defaultName(): string {
    return modelLabel.value ? t('studio.studyDialog.defaultName', { model: modelLabel.value }) : '';
}

// Each opening starts again: every switch on, the first public version as the opponent
watch(
    () => props.modelValue,
    (open) => {
        if (!open) {
            return;
        }
        chosenModelId.value = props.modelId ?? modelOptions.value[0]?.value ?? '';
        opponentId.value = opponentOptions.value[0]?.value ?? '';
        Object.assign(options, { degradedInput: true, allowTie: true, shortListen: true });
        name.value = defaultName();
    },
    { immediate: true },
);

// The suggested name follows the chosen version until the owner types another name
watch(modelLabel, (label, previous) => {
    const suggested = previous ? t('studio.studyDialog.defaultName', { model: previous }) : '';
    if (label && name.value === suggested) {
        name.value = defaultName();
    }
});

async function create() {
    saving.value = true;
    try {
        const studyId = await store.createStudy({
            name: name.value,
            modelId: chosenModelId.value,
            opponentId: opponentId.value,
            options: { ...options },
        });
        emit('created', studyId);
    } finally {
        saving.value = false;
    }
}
</script>

<style scoped lang="scss">
.create-study {
    &__versions {
        gap: var(--or-space-12);
    }

    &__option {
        gap: var(--or-space-16);
        padding: var(--or-space-12) 0;
    }

    &__option-text {
        gap: var(--or-space-2);
        min-width: 0;
    }
}
</style>
