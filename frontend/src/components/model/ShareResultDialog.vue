<template>
    <app-dialog
        :model-value="modelValue"
        :title="t('share.title')"
        :subtitle="t('share.subtitle')"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <div class="share-result__option row no-wrap items-center border-top-subtle">
            <div class="col column no-wrap share-result__option-text">
                <span class="text-label-md">{{ t('share.anonymize.title') }}</span>
                <span class="text-body-sm text-secondary">{{ t('share.anonymize.text') }}</span>
            </div>
            <app-toggle v-model="anonymized" :label="t('share.anonymize.title')" hide-label />
        </div>

        <div class="share-result__field column no-wrap">
            <span class="text-label-md text-secondary">{{ t('share.link.label') }}</span>
            <div
                class="share-result__link row no-wrap items-center bg-surface border-default rounded-md"
            >
                <span class="col text-mono-md share-result__url">{{ linkText }}</span>
                <app-button
                    variant="neutral"
                    size="sm"
                    :icon="copied ? 'check' : 'copy'"
                    :label="copied ? t('share.copied') : t('share.copy')"
                    :disable="!link"
                    @click="copyLink"
                />
            </div>
        </div>

        <p class="text-body-sm text-tertiary">{{ t('share.revokeHint') }}</p>

        <template #actions>
            <app-button v-close-popup :label="t('share.done')" />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';
import AppToggle from 'components/AppToggle.vue';
import { createShareLink } from 'src/api/share';
import { useCopy } from 'src/composables/useCopy';
import type { ShareLink } from 'src/types/share';

// "Share result": creates a read-only preview link of one model version.
// Opened from the model card and from the Studio.
const props = defineProps<{
    modelValue: boolean;
    // Route parameter of the model version, e.g. harmonia-v2.1
    versionId: string;
    // Name and version as shown, e.g. "Harmonia v2.1". Not shown yet: the dialog of the
    // design names no model. Kept so that both callers already give it.
    versionLabel: string;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();
const { copied, copy } = useCopy();

const anonymized = ref(true);
const link = ref<ShareLink | null>(null);
const failed = ref(false);
let requestId = 0;

// The dialog asks for the link when it opens, and again when the option changes
async function loadLink() {
    const id = ++requestId;
    link.value = null;
    failed.value = false;
    try {
        const created = await createShareLink(props.versionId, anonymized.value);
        // Ignore an answer that arrives after a newer request
        if (id === requestId) {
            link.value = created;
        }
    } catch (e: unknown) {
        if (id === requestId) {
            failed.value = true;
        }
        throw e;
    }
}

watch(
    () => [props.modelValue, props.versionId, anonymized.value] as const,
    ([open]) => {
        if (open) {
            void loadLink();
        }
    },
    { immediate: true },
);

// The site address is left out of the visible text, as in the design: …/model?shared=…
const linkText = computed(() => {
    if (failed.value) {
        return t('share.link.error');
    }
    if (!link.value) {
        return t('share.link.loading');
    }
    return `…${link.value.path}`;
});

function copyLink() {
    if (link.value) {
        void copy(new URL(link.value.path, window.location.origin).href);
    }
}
</script>

<style scoped lang="scss">
.share-result {
    &__option {
        gap: var(--or-space-16);
        padding: var(--or-space-12) 0;
    }

    &__option-text {
        gap: var(--or-space-2);
        min-width: 0;
    }

    &__field {
        gap: var(--or-space-4);
    }

    &__link {
        gap: var(--or-space-8);
        min-height: 44px;
        padding: var(--or-space-4) var(--or-space-4) var(--or-space-4) var(--or-space-12);
    }

    &__url {
        min-width: 0;
        overflow-wrap: anywhere;
    }
}
</style>
