<template>
    <section class="home-take-part column no-wrap">
        <div class="column no-wrap home-take-part__title">
            <h2 class="text-h2">{{ t('home.takePart.title') }}</h2>
            <p class="text-body-md text-secondary">{{ t('home.takePart.lead') }}</p>
        </div>
        <div class="row no-wrap home-take-part__cards">
            <take-part-card
                class="col"
                number="1"
                :audience="t('home.takePart.listen.audience')"
                :badge="t('home.takePart.listen.badge')"
                badge-tone="success"
                :title="t('home.takePart.listen.title')"
                :text="t('home.takePart.listen.text')"
                :steps="listenSteps"
            >
                <app-button
                    variant="primary"
                    icon="play"
                    :label="t('home.startListening')"
                    :to="{ name: 'arena' }"
                />
            </take-part-card>

            <div class="home-take-part__or column no-wrap items-center" aria-hidden="true">
                <span class="home-take-part__line col" />
                <span class="text-overline text-secondary">{{ t('home.takePart.or') }}</span>
                <span class="home-take-part__line col" />
            </div>

            <take-part-card
                class="col"
                number="2"
                :audience="t('home.takePart.submit.audience')"
                :badge="t('home.takePart.submit.badge')"
                badge-tone="neutral"
                :title="t('home.takePart.submit.title')"
                :text="t('home.takePart.submit.text')"
                :steps="submitSteps"
            >
                <app-button
                    variant="neutral"
                    :label="t('home.takePart.submit.protocol')"
                    :to="{ name: 'docs-protocol' }"
                />
                <app-button :label="t('home.takePart.submit.account')" :to="{ name: 'signin' }" />
            </take-part-card>
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import TakePartCard from 'components/home/TakePartCard.vue';

// "Two ways to take part": the listener card and the researcher card, with "or" between them
const { t } = useI18n();

function steps(prefix: string) {
    return [1, 2, 3, 4].map((n) => ({
        title: t(`${prefix}.step${n}.title`),
        text: t(`${prefix}.step${n}.text`),
    }));
}

const listenSteps = computed(() => steps('home.takePart.listen'));
const submitSteps = computed(() => steps('home.takePart.submit'));
</script>

<style scoped lang="scss">
.home-take-part {
    gap: var(--or-space-32);

    &__title {
        gap: var(--or-space-8);
    }

    &__cards {
        gap: var(--or-space-24);
    }

    &__or {
        flex: 0 0 32px;
        gap: var(--or-space-12);
    }

    &__line {
        width: 1px;
        background: var(--or-border-default);
    }
}
</style>
