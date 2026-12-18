<template>
    <article class="study-card column no-wrap bg-canvas border-default rounded-xl">
        <div class="study-card__head row items-center">
            <div class="column no-wrap study-card__identity">
                <div class="study-card__name row items-center">
                    <h2 class="text-h3">{{ study.name }}</h2>
                    <app-badge
                        :label="t(`studio.studies.status.${study.status}`)"
                        :tone="isActive ? 'success' : 'neutral'"
                    />
                </div>
                <span class="text-body-sm text-secondary">
                    <template v-for="(fact, index) in facts" :key="fact">
                        <span v-if="index > 0" class="study-card__bullet" aria-hidden="true"
                            >•</span
                        >
                        {{ fact }}
                    </template>
                </span>
            </div>
            <q-space />
            <template v-if="isActive">
                <app-button
                    size="sm"
                    icon="headphones"
                    :label="t('studio.studies.openListener')"
                    :to="{ name: 'arena', query: { study: study.id } }"
                />
                <app-button
                    variant="neutral"
                    size="sm"
                    icon="link"
                    :label="t('studio.studies.share')"
                    @click="emit('share')"
                />
                <app-button
                    size="sm"
                    :label="t('studio.studies.close')"
                    :loading="busy"
                    @click="emit('close')"
                />
            </template>
            <app-button
                v-else
                variant="danger"
                size="sm"
                icon="trash"
                :label="t('studio.studies.remove')"
                :loading="busy"
                @click="emit('remove')"
            />
        </div>

        <div class="study-card__body row items-start border-top-subtle">
            <div class="study-card__comparison column no-wrap">
                <span class="text-overline text-tertiary">{{
                    t('studio.studies.comparison')
                }}</span>
                <span class="study-card__pair row items-center">
                    <span class="text-label-lg">{{ study.model.label }}</span>
                    <span class="text-body-sm text-tertiary">{{ t('studio.studies.vs') }}</span>
                    <span class="text-label-lg">{{ study.opponent.label }}</span>
                </span>
                <span class="text-body-sm text-secondary">{{ t('studio.studies.anonymous') }}</span>
            </div>

            <div class="study-card__responses column no-wrap">
                <span class="text-overline text-tertiary">{{ t('studio.studies.responses') }}</span>
                <span class="text-numeric-lg">{{ t('studio.votes', study.votes) }}</span>
                <span class="text-body-sm text-secondary">
                    {{ t('studio.studies.listeners', study.listeners) }}
                </span>
            </div>

            <div class="study-card__score col column no-wrap">
                <span class="text-overline text-tertiary">{{ t('studio.studies.score') }}</span>
                <template v-if="study.score !== null">
                    <div class="study-card__meter row no-wrap items-center">
                        <span class="text-numeric-xl">
                            {{ t('studio.studies.percent', { value: study.score }) }}
                        </span>
                        <span class="study-card__bar" aria-hidden="true">
                            <span
                                class="study-card__bar-fill"
                                :style="{ width: `${study.score}%` }"
                            />
                        </span>
                    </div>
                    <span class="text-body-sm text-secondary">{{ scoreNote }}</span>
                </template>
                <template v-else>
                    <span class="text-numeric-lg text-tertiary">{{
                        t('studio.studies.pending')
                    }}</span>
                    <span class="text-body-sm text-secondary">
                        {{ t('studio.studies.pendingNote', study.choices) }}
                    </span>
                </template>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppBadge from 'components/AppBadge.vue';
import AppButton from 'components/AppButton.vue';
import { dayText } from 'components/studio/dates';
import type { ListeningStudy } from 'src/types/studio';

// One listening study: its settings, the two versions it compares, the votes so far and
// the preference score once there are enough choices.
const props = defineProps<{
    study: ListeningStudy;
    // The server's date, to write "Created today"
    today: string;
    // A change of this study is on its way to the server
    busy: boolean;
}>();

const emit = defineEmits<{
    share: [];
    close: [];
    remove: [];
}>();

const { t, locale } = useI18n();

const isActive = computed(() => props.study.status === 'active');

// The line under the name: when it was created, what listeners hear, how they answer
const facts = computed(() => [
    dayText(props.study.createdAt, props.today, locale.value, {
        today: t('studio.studies.createdToday'),
        on: (date) => t('studio.studies.created', { date }),
    }),
    t(props.study.options.degradedInput ? 'studio.studies.input.on' : 'studio.studies.input.off'),
    t(props.study.options.allowTie ? 'studio.studies.tie.on' : 'studio.studies.tie.off'),
]);

const scoreNote = computed(() =>
    t(isActive.value ? 'studio.studies.scoreActive' : 'studio.studies.scoreClosed', {
        model: props.study.model.label,
    }),
);
</script>

<style scoped lang="scss">
.study-card {
    gap: var(--or-space-20);
    padding: var(--or-space-24);

    &__head {
        gap: var(--or-space-12);
    }

    &__identity {
        gap: var(--or-space-2);
        min-width: 0;
    }

    &__name {
        gap: var(--or-space-8);
    }

    &__bullet {
        margin: 0 var(--or-space-4);
    }

    &__body {
        gap: var(--or-space-32);
        padding-top: var(--or-space-16);
    }

    &__comparison,
    &__responses,
    &__score {
        gap: var(--or-space-4);
    }

    &__comparison {
        width: 420px;
        max-width: 100%;
    }

    &__pair {
        gap: var(--or-space-8);
    }

    &__responses {
        width: 160px;
        white-space: nowrap;
    }

    &__score {
        min-width: 0;
    }

    &__meter {
        gap: var(--or-space-12);
    }

    &__bar {
        flex: 0 1 190px;
        height: 8px;
        border-radius: var(--or-radius-full);
        background: var(--or-bg-muted);
        overflow: hidden;
    }

    &__bar-fill {
        display: block;
        height: 8px;
        border-radius: var(--or-radius-full);
        background: var(--or-bg-inverse);
    }
}
</style>
