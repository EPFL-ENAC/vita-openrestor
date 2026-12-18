<template>
    <div class="model-owner-bar bg-surface border-bottom-subtle">
        <div class="model-owner-bar__content page-column row items-center">
            <app-icon name="lock" :size="16" class="text-secondary" />
            <span class="text-body-sm text-secondary">{{ t(`model.owner.${visibility}`) }}</span>
            <q-space />
            <app-button
                size="sm"
                icon="upload"
                :label="t('model.owner.update')"
                @click="emit('update')"
            />
            <app-button
                size="sm"
                icon="link"
                :label="t('model.owner.share')"
                @click="emit('share')"
            />
            <app-button
                size="sm"
                icon="more"
                :label="t('model.owner.more')"
                @click="emit('more')"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import type { ModelVisibility } from 'src/types/models';

// Bar above the model card that only the owner of the version sees
defineProps<{
    visibility: ModelVisibility;
}>();

const emit = defineEmits<{ update: []; share: []; more: [] }>();

const { t } = useI18n();
</script>

<style scoped lang="scss">
.model-owner-bar {
    &__content {
        gap: var(--or-space-8);
        padding-top: var(--or-space-12);
        padding-bottom: var(--or-space-12);
    }
}
</style>
