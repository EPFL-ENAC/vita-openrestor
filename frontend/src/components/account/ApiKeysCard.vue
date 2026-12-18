<template>
    <account-card
        id="api-keys"
        :title="t('account.keys.title')"
        :subtitle="t('account.keys.subtitle')"
    >
        <slot v-if="!keys" />
        <card-state v-else-if="keys.length === 0" :message="t('account.keys.empty')" />
        <template v-else>
            <account-row
                v-for="key in rows"
                :key="key.id"
                class="api-keys-card__row"
                :title="key.name"
                :description="key.description"
            >
                <app-button
                    size="sm"
                    :label="t('account.revoke')"
                    @click="emit('revoke', key.id)"
                />
            </account-row>
        </template>
        <div class="api-keys-card__actions row items-start">
            <app-button
                variant="neutral"
                icon="key"
                :label="t('account.keys.generate')"
                :disable="!keys"
                @click="emit('generate')"
            />
            <app-button
                :label="t('account.keys.guide')"
                :to="{ name: 'docs-protocol', hash: '#api-and-cli' }"
            />
        </div>
    </account-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import type { ApiKey } from 'src/types/account';
import { formatDate } from 'src/utils/format';
import AccountCard from './AccountCard.vue';
import AccountRow from './AccountRow.vue';
import CardState from './CardState.vue';

// The API keys of the account. A key can create cards and upload results, nothing else.
// While there is no list (loading, or a failed load), the default slot shows in its place.
const props = defineProps<{
    keys: ApiKey[] | null;
}>();

const emit = defineEmits<{ revoke: [id: string]; generate: [] }>();

const { t, locale } = useI18n();

function isToday(iso: string): boolean {
    return new Date(iso).toDateString() === new Date().toDateString();
}

// "created today", or the date for an older key
function createdLabel(iso: string): string {
    if (isToday(iso)) {
        return t('account.keys.createdToday');
    }
    return t('account.keys.createdOn', { date: formatDate(iso, locale.value) });
}

const rows = computed(() =>
    (props.keys ?? []).map((key) => ({
        id: key.id,
        name: key.name,
        description: t('account.keys.description', { created: createdLabel(key.createdAt) }),
    })),
);
</script>

<style scoped lang="scss">
.api-keys-card {
    // The two spaces on each side of the bullet stay
    &__row {
        white-space: pre-wrap;
    }

    &__actions {
        gap: var(--or-space-8);
    }
}
</style>
