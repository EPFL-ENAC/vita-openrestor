<template>
    <icon-button :icon="icon" :label="label" @click="theme.toggle()" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import IconButton from 'components/IconButton.vue';
import { useThemeStore } from 'src/stores/theme';

// Switches between the light and the dark theme. The icon shows the theme a click gives:
// the moon in the light theme, the sun in the dark theme.
const { t } = useI18n();
const theme = useThemeStore();

const icon = computed(() => (theme.isDark ? 'sun' : 'moon'));
const label = computed(() => (theme.isDark ? t('theme.toLight') : t('theme.toDark')));
</script>
