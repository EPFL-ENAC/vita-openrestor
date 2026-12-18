<template>
    <form class="signin-form column no-wrap" novalidate @submit.prevent="emit('submit')">
        <segmented-switch
            class="signin-form__mode"
            size="md"
            :model-value="mode"
            :options="modeOptions"
            @update:model-value="(value) => emit('update:mode', value)"
        />

        <div class="signin-form__heading column no-wrap">
            <h2 class="text-h2">{{ t(`signin.${mode}.title`) }}</h2>
            <p class="text-body-md text-secondary">{{ t(`signin.${mode}.subtitle`) }}</p>
        </div>

        <div v-if="isCreate" class="signin-form__names row no-wrap items-start">
            <app-input v-model="name" class="col" :label="t('signin.field.name')" />
            <app-input
                v-model="affiliation"
                class="col"
                :label="t('signin.field.affiliation')"
                :placeholder="t('signin.field.affiliationHint')"
            />
        </div>
        <app-input v-model="email" type="email" :label="t('signin.field.email')" />
        <app-input v-model="password" type="password" :label="t(`signin.${mode}.password`)" />

        <app-checkbox v-if="isCreate" v-model="consent" class="signin-form__consent" size="sm">
            <i18n-t keypath="signin.consent.text" tag="span" scope="global">
                <template #notice>
                    <router-link :to="{ name: 'docs-privacy' }" class="signin-form__notice">
                        {{ t('signin.consent.notice') }}
                    </router-link>
                </template>
            </i18n-t>
        </app-checkbox>

        <app-button
            type="submit"
            variant="neutral"
            block
            :label="t(`signin.${mode}.submit`)"
            :loading="busy"
        />

        <div class="signin-form__or row no-wrap items-center">
            <span class="col signin-form__line" aria-hidden="true" />
            <span class="text-body-sm text-tertiary">{{ t('signin.or') }}</span>
            <span class="col signin-form__line" aria-hidden="true" />
        </div>

        <app-button block :label="t('signin.demo')" :disable="busy" @click="emit('submit')" />

        <div class="signin-form__footer row items-center justify-center">
            <span class="text-body-sm text-secondary">{{
                t(`signin.${mode}.switchQuestion`)
            }}</span>
            <button type="button" class="plain-button text-label-md text-link" @click="switchMode">
                {{ t(`signin.${mode}.switchAction`) }}
            </button>
            <span class="text-body-sm text-tertiary" aria-hidden="true">•</span>
            <button
                type="button"
                class="plain-button text-label-md text-link"
                @click="emit('forgot')"
            >
                {{ t('signin.forgot') }}
            </button>
        </div>
    </form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppCheckbox from 'components/AppCheckbox.vue';
import AppInput from 'components/AppInput.vue';
import SegmentedSwitch from 'components/SegmentedSwitch.vue';

// The form of the sign-in page, in its two modes: create an account, or sign in.
// The preview has no accounts, so the form sends nothing: the fields start with the values
// of the demo account, and both buttons ask the parent to open the demo session.
export type SigninMode = 'create' | 'signin';

const props = defineProps<{
    mode: SigninMode;
    // A sign-in is under way: the submit button shows it
    busy: boolean;
}>();

const emit = defineEmits<{
    'update:mode': [mode: SigninMode];
    submit: [];
    forgot: [];
}>();

const { t } = useI18n();

const isCreate = computed(() => props.mode === 'create');

const modeOptions = computed<{ value: SigninMode; label: string }[]>(() => [
    { value: 'signin', label: t('auth.signIn') },
    { value: 'create', label: t('auth.createAccount') },
]);

// Demo values, as in the design. The secret field holds ten placeholder characters so that
// it shows its ten dots. Nothing typed here is sent anywhere.
const name = ref('Demo researcher');
const affiliation = ref('');
const email = ref('demo@example.org');
const password = ref('x'.repeat(10));
const consent = ref(true);

function switchMode() {
    emit('update:mode', isCreate.value ? 'signin' : 'create');
}
</script>

<style scoped lang="scss">
.signin-form {
    gap: var(--or-space-20);
    width: 420px;
    max-width: 100%;

    // The design draws 32 px segments here, between the two sizes of the shared switch
    &__mode {
        align-self: flex-start;

        :deep(.segmented-switch__option) {
            height: 32px;
            padding: 0 var(--or-space-12);
        }
    }

    &__heading {
        gap: var(--or-space-4);
    }

    &__names {
        gap: var(--or-space-12);
    }

    // The box sits on the first line of the text
    &__consent {
        :deep(.app-checkbox__box),
        :deep(.app-checkbox__input) {
            margin-top: var(--or-space-2);
        }
    }

    &__notice {
        color: inherit;
    }

    &__or {
        gap: var(--or-space-12);
    }

    &__line {
        height: 1px;
        background: var(--or-border-subtle);
    }

    &__footer {
        gap: var(--or-space-4);
        white-space: nowrap;
    }
}
</style>
