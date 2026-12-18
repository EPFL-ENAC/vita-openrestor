<template>
    <section
        v-if="player.track"
        class="player-bar row no-wrap items-center bg-raised border-top-default elevation-2"
        :aria-label="t('player.region')"
    >
        <div class="player-bar__transport row no-wrap items-center">
            <icon-button
                icon="skip-prev"
                :label="t('player.previous')"
                :disable="!player.hasPrevious"
                @click="player.skip(-1)"
            />
            <play-button :playing="player.isPlaying" @click="player.toggle()" />
            <icon-button
                icon="skip-next"
                :label="t('player.next')"
                :disable="!player.hasNext"
                @click="player.skip(1)"
            />
        </div>

        <div class="player-bar__scrubber col row no-wrap items-center">
            <span class="text-numeric-md">{{ formatClock(player.currentTime) }}</span>
            <div
                class="player-bar__progress col"
                role="slider"
                tabindex="0"
                :aria-label="t('player.seek')"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-valuenow="Math.round(player.progress * 100)"
                :aria-valuetext="positionText"
                @click="onSeekClick"
                @keydown="onSeekKeydown"
            >
                <div class="player-bar__track">
                    <div
                        class="player-bar__played"
                        :style="{ width: `${player.progress * 100}%` }"
                    />
                </div>
            </div>
            <span class="text-numeric-md text-tertiary">{{ formatClock(player.duration) }}</span>
        </div>

        <div v-if="isDesktop" class="player-bar__now column no-wrap">
            <span class="text-label-md ellipsis">{{ player.track.title }}</span>
            <span class="text-body-sm text-secondary ellipsis">{{ player.track.subtitle }}</span>
        </div>

        <segmented-switch
            v-if="sourceOptions.length > 1 && player.sourceKey"
            :model-value="player.sourceKey"
            :options="sourceOptions"
            @update:model-value="(key) => player.setSource(key)"
        />

        <div class="row no-wrap items-center">
            <icon-button
                icon="repeat"
                :label="t('player.repeat')"
                :class="{ 'player-bar__tool--on': player.loop }"
                :aria-pressed="player.loop"
                @click="player.toggleLoop()"
            />
            <icon-button
                icon="volume"
                :label="player.muted ? t('player.unmute') : t('player.mute')"
                :class="{ 'player-bar__tool--off': player.muted }"
                :aria-pressed="player.muted"
                @click="player.toggleMute()"
            />
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useQuasar } from 'quasar';
import IconButton from 'components/IconButton.vue';
import PlayButton from 'components/PlayButton.vue';
import SegmentedSwitch from 'components/SegmentedSwitch.vue';
import { usePlayerStore } from 'src/stores/player';
import { formatClock } from 'src/utils/time';

// Persistent bottom player (Figma "Player bar"). Whatever starts playing with `docked: true`
// lands here, so a listener can keep comparing while browsing. The source switch changes the
// version without restarting the clip.
const { t } = useI18n();
const $q = useQuasar();
const player = usePlayerStore();

const isDesktop = computed(() => $q.screen.gt.sm);

const sourceOptions = computed(() =>
    (player.track?.sources ?? []).map((source) => ({
        value: source.key,
        label: t(`source.name.${source.key}`),
    })),
);

const positionText = computed(() =>
    t('player.position', {
        current: formatClock(player.currentTime),
        total: formatClock(player.duration),
    }),
);

function onSeekClick(event: MouseEvent) {
    const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect();
    player.seek((event.clientX - bounds.left) / bounds.width);
}

// Arrows move by 5%, Home / End go to either end
function onSeekKeydown(event: KeyboardEvent) {
    const targets: Record<string, number> = {
        ArrowRight: player.progress + 0.05,
        ArrowLeft: player.progress - 0.05,
        Home: 0,
        End: 1,
    };
    const target = targets[event.key];
    if (target === undefined) {
        return;
    }
    event.preventDefault();
    player.seek(target);
}
</script>

<style scoped lang="scss">
.player-bar {
    gap: var(--or-space-24);
    height: 72px;
    padding: 0 var(--or-space-32);
    color: var(--or-text-primary);

    &__transport {
        gap: var(--or-space-4);
    }

    &__scrubber {
        gap: var(--or-space-12);
        min-width: 0;
    }

    // A taller target around the 4 px line
    &__progress {
        padding: var(--or-space-8) 0;
        cursor: pointer;
    }

    &__track {
        height: 4px;
        border-radius: var(--or-radius-full);
        background: var(--or-wave-muted);
        overflow: hidden;
    }

    &__played {
        height: 4px;
        background: var(--or-wave-played);
    }

    &__now {
        gap: var(--or-space-2);
        width: 240px;
        min-width: 0;
    }

    &__tool--on {
        color: var(--or-accent-text);
    }

    &__tool--off {
        color: var(--or-text-disabled);
    }
}

@media (max-width: $breakpoint-sm-max) {
    .player-bar {
        gap: var(--or-space-12);
        padding: 0 var(--or-space-16);
    }
}
</style>
