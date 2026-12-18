<template>
    <app-dialog
        :model-value="modelValue"
        :title="created ? t('studio.studyLink.createdTitle') : t('studio.studyLink.shareTitle')"
        :subtitle="t('studio.studyLink.text', { opponent: study.opponent.label })"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <div class="study-link__field column no-wrap">
            <span class="text-label-md text-secondary">{{ t('studio.studyLink.label') }}</span>
            <div
                class="study-link__box row no-wrap items-center bg-surface border-default rounded-md"
            >
                <span class="col text-mono-md ellipsis">{{ shortLink }}</span>
                <app-button
                    variant="neutral"
                    size="sm"
                    :icon="copied ? 'check' : 'copy'"
                    :label="copied ? t('studio.studyLink.copied') : t('studio.studyLink.copy')"
                    @click="copyLink"
                />
            </div>
        </div>

        <p class="text-body-sm text-tertiary">{{ t('studio.studyLink.note') }}</p>

        <template #actions>
            <app-button :label="t('studio.studyLink.open')" :to="arenaRoute" />
            <app-button v-close-popup :label="t('studio.studyLink.done')" />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';
import { useCopy } from 'src/composables/useCopy';
import type { ListeningStudy } from 'src/types/studio';

// The link of a listening study, to send to listeners. It opens right after a study is
// created ("Study created") and from "Share study" on a study card.
const props = withDefaults(
    defineProps<{
        modelValue: boolean;
        study: ListeningStudy;
        // The study was created just now
        created?: boolean;
    }>(),
    { created: false },
);

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();
const router = useRouter();
const { copied, copy } = useCopy();

const arenaRoute = computed(() => ({ name: 'arena', query: { study: props.study.id } }));
// The path with its query, as the router writes it: /arena?study=7c41-e2
const path = computed(() => router.resolve(arenaRoute.value).href);
// Shown without the site address, which the ellipsis stands for
const shortLink = computed(() => `…${path.value}`);
const fullLink = computed(() => new URL(path.value, window.location.origin).href);

function copyLink() {
    void copy(fullLink.value);
}
</script>

<style scoped lang="scss">
.study-link {
    &__field {
        gap: var(--or-space-4);
    }

    &__box {
        gap: var(--or-space-8);
        height: 44px;
        padding: 0 var(--or-space-4) 0 var(--or-space-12);
    }
}
</style>
