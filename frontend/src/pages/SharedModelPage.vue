<template>
    <div class="shared-model page-column column items-center justify-center text-center">
        <template v-if="invalid">
            <h1 class="text-h2">{{ t('share.page.invalid.title') }}</h1>
            <p class="text-body-md text-secondary">{{ t('share.page.invalid.text') }}</p>
            <app-button
                variant="neutral"
                :label="t('share.page.leaderboard')"
                :to="{ name: 'leaderboard' }"
            />
        </template>
        <p v-else class="text-body-md text-secondary">{{ t('share.page.loading') }}</p>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import { resolveShareLink } from 'src/api/share';

// Where a shared link lands (/model?shared=<token>). It finds the model version of the token
// and opens its card. The read-only and anonymized views have no design yet, so the visitor
// sees the normal model card.
const { t } = useI18n();
const route = useRoute();
const router = useRouter();

const invalid = ref(false);

onMounted(async () => {
    const token = route.query.shared;
    const link = typeof token === 'string' ? await resolveShareLink(token) : null;
    if (!link) {
        invalid.value = true;
        return;
    }
    await router.replace({ name: 'model', params: { versionId: link.versionId } });
});
</script>

<style scoped lang="scss">
.shared-model {
    gap: var(--or-space-16);
    padding-top: var(--or-space-96);
    padding-bottom: var(--or-space-96);
}
</style>
