<template>
    <account-card
        id="shared-links"
        :title="t('account.links.title')"
        :subtitle="t('account.links.subtitle')"
    >
        <slot v-if="!links" />
        <card-state v-else-if="links.length === 0" :message="t('account.links.empty')" />
        <template v-else>
            <account-row
                v-for="link in rows"
                :key="link.id"
                :title="link.title"
                :description="link.description"
            >
                <app-badge :label="link.badge" :tone="link.tone" />
                <copy-link-button :url="link.url" />
                <app-button
                    size="sm"
                    :label="t('account.revoke')"
                    @click="emit('revoke', link.id)"
                />
            </account-row>
        </template>
    </account-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppBadge, { type BadgeTone } from 'components/AppBadge.vue';
import AppButton from 'components/AppButton.vue';
import type { SharedLink, SharedLinkKind } from 'src/types/account';
import AccountCard from './AccountCard.vue';
import AccountRow from './AccountRow.vue';
import CardState from './CardState.vue';
import CopyLinkButton from './CopyLinkButton.vue';

// The links that give access to private results and studies. Revoking one stops it working.
// While there is no list (loading, or a failed load), the default slot shows in its place.
const props = defineProps<{
    links: SharedLink[] | null;
}>();

const emit = defineEmits<{ revoke: [id: string] }>();

const { t } = useI18n();

const TONES: Record<SharedLinkKind, BadgeTone> = {
    named: 'neutral',
    anonymized: 'info',
    study: 'success',
};

const rows = computed(() =>
    (props.links ?? []).map((link) => ({
        id: link.id,
        title: t(`account.links.kind.${link.kind}.title`, { name: link.name }),
        description: t(`account.links.kind.${link.kind}.description`),
        badge: t(`account.links.kind.${link.kind}.badge`),
        tone: TONES[link.kind],
        // The mock gives a path: the copied address needs the origin of the site
        url: new URL(link.url, window.location.origin).href,
    })),
);
</script>
