<template>
    <div class="arena-page column no-wrap">
        <study-banner v-if="arena.mode === 'study'" />

        <div class="arena-page__body col-grow">
            <main class="arena-page__main column no-wrap">
                <template v-if="arena.round">
                    <arena-header @setup="setupOpen = true" />
                    <arena-stage />
                    <arena-transport />
                    <arena-result
                        v-if="arena.reveal"
                        :reveal="arena.reveal"
                        :round-number="arena.round.number"
                        @next="run(arena.nextPair)"
                    />
                    <arena-ballot v-else @confirm="run(arena.confirm)" />
                </template>

                <div
                    v-else
                    class="arena-page__state column items-center justify-center text-center"
                >
                    <template v-if="loading">
                        <q-spinner size="32px" color="primary" />
                        <p class="text-body-md text-secondary">{{ t('arena.state.loading') }}</p>
                    </template>
                    <template v-else-if="loadError">
                        <app-icon name="alert" :size="32" class="text-status-danger" />
                        <p class="text-h3">{{ t('arena.state.error') }}</p>
                        <p class="text-mono-sm text-tertiary">{{ loadError.message }}</p>
                        <app-button :label="t('arena.state.retry')" @click="load" />
                    </template>
                    <p v-else class="text-body-lg text-secondary">{{ emptyText }}</p>
                </div>
            </main>

            <session-rail
                v-if="arena.session"
                class="arena-page__rail"
                :session="arena.session"
                :confirmed-points="arena.reveal?.sessionPoints ?? null"
            />
            <study-rail v-else-if="arena.study" class="arena-page__rail" :study="arena.study" />
            <aside v-else class="arena-page__rail" />
        </div>

        <comparison-setup-dialog v-model="setupOpen" />
        <study-finished-dialog
            v-if="arena.study"
            v-model="finishedOpen"
            :total="arena.study.total"
        />
    </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import ArenaBallot from 'components/arena/ArenaBallot.vue';
import ArenaHeader from 'components/arena/ArenaHeader.vue';
import ArenaResult from 'components/arena/ArenaResult.vue';
import ArenaStage from 'components/arena/ArenaStage.vue';
import ArenaTransport from 'components/arena/ArenaTransport.vue';
import ComparisonSetupDialog from 'components/arena/ComparisonSetupDialog.vue';
import SessionRail from 'components/arena/SessionRail.vue';
import StudyBanner from 'components/arena/StudyBanner.vue';
import StudyFinishedDialog from 'components/arena/StudyFinishedDialog.vue';
import StudyRail from 'components/arena/StudyRail.vue';
import { useArenaKeys } from 'components/arena/useArenaKeys';
import { useArenaStore } from 'src/stores/arena';

// The Arena: one blind comparison at a time. /arena is the public Arena (vote, reveal, next
// pair). /arena?study=<id> is the listener view of a listening study.
const { t } = useI18n();
const route = useRoute();
const arena = useArenaStore();

const loading = ref(false);
const loadError = ref<Error | null>(null);
const setupOpen = ref(false);
const finishedOpen = ref(false);

const studyId = computed(() => {
    const value = route.query.study;
    return (Array.isArray(value) ? value[0] : value) ?? null;
});

const emptyText = computed(() =>
    arena.studyFinished ? t('arena.state.studyDone') : t('arena.state.empty'),
);

function toError(e: unknown): Error {
    return e instanceof Error ? e : new Error(String(e));
}

// Counts the loads: when ?study changes during a load, only the newest load shows its result
let loadCount = 0;

async function load() {
    const request = ++loadCount;
    loading.value = true;
    loadError.value = null;
    try {
        if (studyId.value === null) {
            await arena.openPublic();
        } else {
            await arena.openStudy(studyId.value);
        }
    } catch (e: unknown) {
        if (request === loadCount) {
            loadError.value = toError(e);
        }
    } finally {
        if (request === loadCount) {
            loading.value = false;
        }
    }
}

// Confirm and "next pair" talk to the server: a failure shows in place of the comparison
async function run(action: () => Promise<void>) {
    try {
        await action();
    } catch (e: unknown) {
        arena.leave();
        arena.round = null;
        loadError.value = toError(e);
    }
}

watch(studyId, load, { immediate: true });

// The last answer of a study opens the closing dialog
watch(
    () => arena.studyFinished,
    (finished) => (finishedOpen.value = finished),
    { immediate: true },
);

const keysActive = computed(() => arena.round !== null && !setupOpen.value && !finishedOpen.value);
const { onKeydown } = useArenaKeys(keysActive, {
    confirm: () => run(arena.confirm),
    next: () => run(arena.nextPair),
});

onMounted(() => window.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeydown);
    arena.leave();
});
</script>

<style scoped lang="scss">
.arena-page {
    // The comparison beside the side panel; the panel reaches the bottom of the window
    &__body {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 340px;
    }

    &__main {
        gap: var(--or-space-24);
        padding: var(--or-space-32) var(--or-space-40) var(--or-space-48);
    }

    &__state {
        flex-grow: 1;
        gap: var(--or-space-16);
    }

    // As high as the window under the top navigation, and in view while the comparison
    // scrolls. A long list of rounds scrolls inside the panel. On a very short window the
    // whole panel scrolls.
    &__rail {
        position: sticky;
        top: var(--or-top-nav-height);
        align-self: start;
        height: calc(100vh - var(--or-top-nav-height));
        overflow-y: auto;
        gap: var(--or-space-24);
        padding: var(--or-space-32) var(--or-space-24);
        border-left: 1px solid var(--or-border-subtle);
        background: var(--or-bg-surface);
    }
}

// Below the desktop width the side panel moves under the comparison
@media (max-width: $breakpoint-sm-max) {
    .arena-page {
        &__body {
            grid-template-columns: minmax(0, 1fr);
        }

        &__main {
            padding: var(--or-space-24) var(--or-space-16) var(--or-space-32);
        }

        // Under the comparison, the panel takes the height of its content
        &__rail {
            position: static;
            height: auto;
            overflow-y: visible;
            border-top: 1px solid var(--or-border-subtle);
            border-left: 0;
        }
    }
}
</style>
