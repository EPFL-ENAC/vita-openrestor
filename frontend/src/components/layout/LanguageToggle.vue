<template>
    <app-button
        variant="ghost"
        size="sm"
        :label="next.short"
        :lang="next.lang"
        :aria-label="t(next.labelKey)"
        @click="select(next.locale)"
    />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import type { MessageLanguages } from 'boot/i18n';

// Switches between English and French. Like the theme toggle, the button shows what a click
// gives: "FR" in English, "EN" in French. boot/i18n.ts reads the choice back at start.
const LANGUAGES = {
    'en-US': { locale: 'en-US', short: 'EN', lang: 'en', labelKey: 'language.toEnglish' },
    fr: { locale: 'fr', short: 'FR', lang: 'fr', labelKey: 'language.toFrench' },
} as const;

const { locale, t } = useI18n();

const next = computed(() => (locale.value === 'fr' ? LANGUAGES['en-US'] : LANGUAGES.fr));

function select(value: MessageLanguages) {
    locale.value = value;
    localStorage.setItem('app-locale', value);
}
</script>
