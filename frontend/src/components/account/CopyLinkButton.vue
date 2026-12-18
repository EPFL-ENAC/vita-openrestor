<template>
    <app-button size="sm" :icon="copied ? 'check' : 'copy'" :label="label" @click="copy(url)" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import { useCopy } from 'src/composables/useCopy';

// Copies the address of a shared link. For two seconds the button says that it did.
defineProps<{
    // Full address, with the origin of the site
    url: string;
}>();

const { t } = useI18n();
const { copied, copy } = useCopy();

const label = computed(() => (copied.value ? t('copy.done') : t('account.links.copy')));
</script>
