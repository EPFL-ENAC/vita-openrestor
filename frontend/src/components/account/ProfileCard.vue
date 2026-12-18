<template>
    <account-card id="profile-and-access" :title="t('account.profile.title')">
        <div class="profile-card__names row no-wrap items-start">
            <app-input v-model="name" class="col" :label="t('account.profile.name')" />
            <app-input
                v-model="affiliation"
                class="col"
                :label="t('account.profile.affiliation')"
            />
        </div>
        <app-input v-model="email" type="email" :label="t('account.profile.email')" />
        <div class="profile-card__actions row items-start">
            <app-button
                variant="neutral"
                :label="t('account.profile.save')"
                @click="emit('preview')"
            />
            <app-button :label="t('account.profile.password')" @click="emit('preview')" />
            <app-button
                variant="ghost"
                icon="key"
                :label="t('account.profile.keys')"
                :to="{ name: 'studio-api-keys' }"
            />
        </div>
    </account-card>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppInput from 'components/AppInput.vue';
import type { SessionUser } from 'src/types/session';
import AccountCard from './AccountCard.vue';

// Name, affiliation and email of the account. The fields start from the session.
// Saving and the change of password have no effect in the preview: the card asks its
// parent for the preview notice.
const props = defineProps<{
    user: SessionUser;
}>();

const emit = defineEmits<{ preview: [] }>();

const { t } = useI18n();

const name = ref(props.user.name);
const affiliation = ref(props.user.affiliation);
const email = ref(props.user.email);
</script>

<style scoped lang="scss">
.profile-card {
    &__names {
        gap: var(--or-space-16);
    }

    &__actions {
        gap: var(--or-space-8);
    }
}
</style>
