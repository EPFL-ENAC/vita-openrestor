<template>
    <div v-if="items.length > 0" class="model-links row items-center">
        <app-button
            v-for="item in items"
            :key="item.key"
            size="sm"
            :icon="item.icon"
            :label="t(`model.link.${item.key}`)"
            :href="item.href"
            target="_blank"
            rel="noopener"
        />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import type { IconName } from 'src/constants/icons';
import type { ModelLinks } from 'src/types/models';

// Links to the public code, weights and paper of a model version. A link that the owner did
// not give has no button.
const props = defineProps<{
    links: ModelLinks;
}>();

const { t } = useI18n();

const ICONS: Record<keyof ModelLinks, IconName> = {
    code: 'code',
    weights: 'external',
    paper: 'file',
};

const items = computed(() =>
    (['code', 'weights', 'paper'] as const).flatMap((key) => {
        const href = props.links[key];
        return href === null ? [] : [{ key, href, icon: ICONS[key] }];
    }),
);
</script>

<style scoped lang="scss">
.model-links {
    gap: var(--or-space-8);
}
</style>
