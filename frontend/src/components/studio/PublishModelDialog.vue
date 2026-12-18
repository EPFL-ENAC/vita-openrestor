<template>
    <app-dialog
        :model-value="modelValue"
        :title="t('studio.publish.title', { model: label })"
        :subtitle="t('studio.publish.subtitle')"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <div class="publish-model__complete row no-wrap items-center border-top-subtle">
            <span class="col text-label-md">{{ t('studio.publish.complete') }}</span>
            <span
                class="publish-model__coverage row no-wrap items-center text-label-md"
                :class="coverageClass"
            >
                <app-icon v-if="complete" name="check" :size="16" />
                {{ coverageText }}
            </span>
        </div>

        <app-input v-model="links.code" type="url" :label="t('studio.publish.code')" />
        <app-input
            v-model="links.weights"
            type="url"
            :label="t('studio.publish.weights')"
            :placeholder="WEIGHTS_EXAMPLE"
        />
        <app-input
            v-model="links.paper"
            type="url"
            :label="t('studio.publish.paper')"
            :placeholder="PAPER_EXAMPLE"
        />

        <p v-if="showCodeError && !codeValid" class="text-body-sm text-status-danger" role="alert">
            {{ t('studio.publish.codeRequired') }}
        </p>
        <p class="text-body-sm text-tertiary">{{ t('studio.publish.note') }}</p>

        <template #actions>
            <app-button v-close-popup variant="ghost" :label="t('studio.publish.cancel')" />
            <app-button
                variant="primary"
                icon="globe"
                :label="t('studio.publish.submit')"
                :loading="saving"
                @click="publish"
            />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';
import AppIcon from 'components/AppIcon.vue';
import AppInput from 'components/AppInput.vue';
import { useStudioStore } from 'src/stores/studio';
import type { PublishLinks, StudioModel } from 'src/types/studio';

// "Publish": the complete results of a version join the public leaderboard. Publishing
// needs a link to public code; the links to weights and to a paper are optional.
const props = defineProps<{
    modelValue: boolean;
    model: StudioModel;
}>();

const emit = defineEmits<{
    'update:modelValue': [value: boolean];
    // The version is on the leaderboard
    published: [];
}>();

// Example addresses, not texts: the same in every language
const CODE_HOST = 'https://github.com/your-lab/';
const WEIGHTS_EXAMPLE = 'https://huggingface.co/…';
const PAPER_EXAMPLE = 'https://arxiv.org/abs/…';

const { t } = useI18n();
const store = useStudioStore();

const links = reactive<PublishLinks>({ code: '', weights: '', paper: '' });
const saving = ref(false);
// The error shows only after a first try to publish
const showCodeError = ref(false);

const label = computed(() => `${props.model.name} ${props.model.version}`);
const complete = computed(() => props.model.coverage.done === props.model.coverage.total);
const coverageText = computed(() =>
    t(`studio.publish.${props.model.coverage.unit}`, {
        done: props.model.coverage.done,
        total: props.model.coverage.total,
    }),
);
const coverageClass = computed(() =>
    complete.value ? 'text-status-success' : 'text-status-warning',
);
const codeValid = computed(() => /^https:\/\/\S+$/.test(links.code.trim()));

// Each opening starts with the code address that the design suggests for the model
watch(
    () => props.modelValue,
    (open) => {
        if (open) {
            links.code = `${CODE_HOST}${props.model.name.toLowerCase()}`;
            links.weights = '';
            links.paper = '';
            showCodeError.value = false;
        }
    },
    { immediate: true },
);

async function publish() {
    showCodeError.value = true;
    if (!codeValid.value) {
        return;
    }
    saving.value = true;
    try {
        await store.publishModel(props.model.id, { ...links });
        emit('update:modelValue', false);
        emit('published');
    } finally {
        saving.value = false;
    }
}
</script>

<style scoped lang="scss">
.publish-model {
    &__complete {
        gap: var(--or-space-16);
        padding: var(--or-space-12) 0;
    }

    &__coverage {
        gap: var(--or-space-4);
    }
}
</style>
