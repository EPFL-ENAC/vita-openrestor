<template>
    <div class="arena-transport row items-center" data-arena-keys>
        <play-button size="lg" :playing="arena.isPlaying" @click="arena.togglePlay()" />
        <span class="text-numeric-lg">
            {{
                t('arena.transport.time', {
                    current: formatClock(arena.position),
                    total: formatClock(arena.duration),
                })
            }}
        </span>
        <q-space />
        <span class="arena-transport__hint row no-wrap items-center">
            <kbd-key label="↑" />
            <kbd-key label="↓" />
            <span class="text-body-sm text-secondary">{{ t('arena.transport.switch') }}</span>
        </span>
        <span class="arena-transport__hint row no-wrap items-center">
            <kbd-key :label="t('arena.keys.space')" />
            <span class="text-body-sm text-secondary">{{ t('arena.transport.playPause') }}</span>
        </span>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import KbdKey from 'components/KbdKey.vue';
import PlayButton from 'components/PlayButton.vue';
import { useArenaStore } from 'src/stores/arena';
import { formatClock } from 'src/utils/time';

// Play or pause, the position in the clip, and the keys that drive the comparison
const { t } = useI18n();
const arena = useArenaStore();
</script>

<style scoped lang="scss">
.arena-transport {
    gap: var(--or-space-20);

    &__hint {
        gap: var(--or-space-4);
    }
}
</style>
