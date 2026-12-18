<template>
    <section
        class="arena-ballot row items-center bg-surface border-default rounded-xl"
        data-arena-keys
    >
        <div class="arena-ballot__question column no-wrap">
            <h2 class="text-h3">{{ t('arena.ballot.question') }}</h2>
            <div
                v-if="arena.setup.shortListen"
                class="arena-ballot__heard row no-wrap items-center"
            >
                <span
                    v-for="item in heardItems"
                    :key="item.lane"
                    class="arena-ballot__heard-item row no-wrap items-center text-body-sm"
                    :class="item.heard ? 'text-status-success' : 'text-tertiary'"
                >
                    <app-icon :name="item.heard ? 'check' : 'clock'" :size="14" />
                    <span>{{ item.label }}</span>
                </span>
            </div>
        </div>

        <q-space />

        <vote-button
            choice="a"
            shortcut="1"
            :label="t('arena.ballot.a')"
            :selected="arena.choice === 'a'"
            @click="arena.pick('a')"
        />
        <vote-button
            v-if="arena.setup.allowTie"
            choice="tie"
            shortcut="3"
            :label="t('arena.ballot.tie')"
            :selected="arena.choice === 'tie'"
            @click="arena.pick('tie')"
        />
        <vote-button
            choice="b"
            shortcut="2"
            :label="t('arena.ballot.b')"
            :selected="arena.choice === 'b'"
            @click="arena.pick('b')"
        />

        <app-button
            variant="neutral"
            icon="check"
            class="arena-ballot__confirm"
            :label="confirmLabel"
            :shortcut="t('arena.keys.enter')"
            :disable="!arena.canConfirm"
            :loading="arena.sending"
            @click="emit('confirm')"
        />
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import VoteButton from 'components/VoteButton.vue';
import { useArenaStore } from 'src/stores/arena';

// The question, what the listener heard so far, the three answers and the confirm button
const emit = defineEmits<{ confirm: [] }>();

const { t } = useI18n();
const arena = useArenaStore();

const heardItems = computed(() =>
    (['a', 'b'] as const).map((lane) => {
        const heard = arena.hasHeard(lane);
        const name = t(`source.tag.${lane}`);
        return {
            lane,
            heard,
            label: heard
                ? t('arena.ballot.heard', { lane: name })
                : t('arena.ballot.notHeard', { lane: name }),
        };
    }),
);

const CONFIRM_KEYS = {
    a: 'arena.ballot.confirmA',
    b: 'arena.ballot.confirmB',
    tie: 'arena.ballot.confirmTie',
} as const;
const confirmLabel = computed(() =>
    arena.choice ? t(CONFIRM_KEYS[arena.choice]) : t('arena.ballot.confirm'),
);
</script>

<style scoped lang="scss">
.arena-ballot {
    gap: var(--or-space-12);
    padding: var(--or-space-20) var(--or-space-24);

    &__question {
        gap: var(--or-space-4);
    }

    &__heard {
        gap: var(--or-space-12);
    }

    &__heard-item {
        gap: var(--or-space-4);
    }

    // A little more room before the confirm button than between the answers
    &__confirm {
        margin-left: var(--or-space-4);
    }
}
</style>
