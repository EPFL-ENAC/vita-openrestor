<template>
    <q-layout view="hHh lpR fFf">
        <q-header class="bg-canvas">
            <top-nav />
        </q-header>

        <q-page-container>
            <div class="main-layout__body column no-wrap" :style="bodyStyle">
                <router-view class="col-grow" />
                <site-footer v-if="showFooter" />
            </div>
        </q-page-container>

        <q-footer v-if="showPlayer" class="bg-transparent">
            <player-bar />
        </q-footer>
    </q-layout>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import PlayerBar from 'components/layout/PlayerBar.vue';
import SiteFooter from 'components/layout/SiteFooter.vue';
import TopNav from 'components/layout/TopNav.vue';
import { usePlayerStore } from 'src/stores/player';

// Heights of the fixed bars, to let the page fill the rest of the window
const TOP_NAV_HEIGHT = 64;
const PLAYER_BAR_HEIGHT = 72;

const route = useRoute();
const player = usePlayerStore();

const showFooter = computed(() => route.meta.hideFooter !== true);
// The player bar appears once a docked clip is loaded (it stays while paused)
const showPlayer = computed(() => route.meta.hidePlayer !== true && player.track?.docked === true);

// The page takes at least the window height, so the footer sits at the bottom of short pages
const bodyStyle = computed(() => {
    const bars = TOP_NAV_HEIGHT + (showPlayer.value ? PLAYER_BAR_HEIGHT : 0);
    return { minHeight: `calc(100vh - ${bars}px)` };
});

// A page without the player bar has no way to stop a docked clip, so leaving for one pauses it
watch(
    () => route.meta.hidePlayer === true,
    (hidden) => {
        if (hidden && player.track?.docked) {
            player.pause();
        }
    },
);
</script>
