<template>
    <div class="model-actions row items-center">
        <app-button
            variant="neutral"
            size="sm"
            icon="arrow-right"
            :label="t('studio.action.open')"
            :to="{ name: 'model', params: { versionId: model.id } }"
        />
        <template v-if="hasResults">
            <app-button
                size="sm"
                icon="link"
                :label="t('studio.action.share')"
                @click="emit('share')"
            />
            <app-button
                size="sm"
                icon="headphones"
                :label="t('studio.action.createStudy')"
                @click="emit('study')"
            />
        </template>
        <app-button
            v-else
            size="sm"
            icon="upload"
            :label="t('studio.action.uploadResults')"
            @click="notice.preview()"
        />

        <!-- Secondary actions: they have no effect in the design preview, except the link -->
        <div class="model-actions__more row items-center">
            <app-button
                v-for="action in moreActions"
                :key="action"
                variant="ghost"
                size="sm"
                :label="t(`studio.action.${action}`)"
                @click="notice.preview()"
            />
            <app-button
                v-if="!hasResults"
                variant="ghost"
                size="sm"
                :label="t('studio.action.getDataset')"
                :to="{ name: 'datasets' }"
            />
            <app-button
                variant="ghost"
                size="sm"
                :label="t('studio.action.cardDetails')"
                @click="notice.preview()"
            />
        </div>

        <q-space />

        <app-button
            v-if="isPublished"
            size="sm"
            icon="eye-off"
            :label="t('studio.action.unpublish')"
            @click="emit('unpublish')"
        />
        <app-button
            v-else-if="hasResults"
            size="sm"
            icon="globe"
            :label="t('studio.action.publish')"
            @click="emit('publish')"
        />
        <app-button
            variant="danger"
            size="sm"
            icon="trash"
            :label="t('studio.action.delete')"
            @click="emit('delete')"
        />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import { useNotice } from 'src/composables/useNotice';
import type { StudioModel } from 'src/types/studio';

// The row of buttons at the bottom of a model card. Which ones show depends on the version:
// without results it can only take an upload, with results it can be shared and published.
const props = defineProps<{
    model: StudioModel;
}>();

const emit = defineEmits<{
    share: [];
    study: [];
    publish: [];
    unpublish: [];
    delete: [];
}>();

const { t } = useI18n();
const notice = useNotice();

const isPublished = computed(() => props.model.visibility === 'published');
const hasResults = computed(() => props.model.audioUploaded && props.model.metricsIn);

// In the order of the design, which differs between a private and a published version
const moreActions = computed(() => {
    if (!hasResults.value) {
        return [];
    }
    return isPublished.value
        ? (['newVersion', 'addResults', 'downloadFiles'] as const)
        : (['updateResults', 'downloadFiles', 'newVersion'] as const);
});
</script>

<style scoped lang="scss">
.model-actions {
    gap: var(--or-space-8);

    &__more {
        margin-left: var(--or-space-12);
    }
}
</style>
