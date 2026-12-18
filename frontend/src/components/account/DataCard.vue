<template>
    <account-card
        id="data-and-account"
        danger
        :title="t('account.data.title')"
        :subtitle="t('account.data.subtitle')"
    >
        <account-row
            :title="t('account.data.download.title')"
            :description="t('account.data.download.description')"
        >
            <app-button
                size="sm"
                icon="download"
                :label="t('account.data.download.action')"
                @click="emit('preview')"
            />
        </account-row>
        <account-row
            :title="t('account.data.unpublish.title')"
            :description="t('account.data.unpublish.description')"
        >
            <app-button
                size="sm"
                :label="t('account.data.unpublish.action')"
                :disable="!published"
                @click="onUnpublish"
            />
        </account-row>
        <account-row
            :title="t('account.data.deleteData.title')"
            :description="t('account.data.deleteData.description')"
        >
            <app-button
                variant="danger"
                size="sm"
                :label="t('account.data.deleteData.action')"
                @click="emit('preview')"
            />
        </account-row>
        <account-row
            :title="t('account.data.deleteAccount.title')"
            :description="t('account.data.deleteAccount.description')"
        >
            <app-button
                variant="danger"
                size="sm"
                icon="trash"
                :label="t('account.data.deleteAccount.action')"
                @click="emit('preview')"
            />
        </account-row>
    </account-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import type { PublishedModel } from 'src/types/account';
import AccountCard from './AccountCard.vue';
import AccountRow from './AccountRow.vue';

// Download, unpublish and delete. Unpublish takes the published model version off the
// leaderboard. The three other actions have no effect in the preview: the card asks its
// parent for the preview notice.
const props = defineProps<{
    // The published versions of the account. null until loaded.
    publishedModels: PublishedModel[] | null;
}>();

const emit = defineEmits<{ preview: []; unpublish: [model: PublishedModel] }>();

const { t } = useI18n();

// The version that "Unpublish" acts on: the first published one
const published = computed(() => props.publishedModels?.[0] ?? null);

function onUnpublish() {
    if (published.value) {
        emit('unpublish', published.value);
    }
}
</script>
