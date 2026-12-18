<template>
    <docs-article
        :overline="t('docs.protocol.overline')"
        :title="t('docs.protocol.title')"
        :lead="t('docs.protocol.lead')"
        :sections="sections"
    >
        <docs-section id="prepare-a-synthetic-submission" :title="t('docs.protocol.prepare.title')">
            <p class="text-body-md">{{ t('docs.protocol.prepare.install') }}</p>
            <code-block :code="INSTALL_COMMAND" />
            <p class="text-body-md">{{ t('docs.protocol.prepare.template') }}</p>
            <docs-rows :rows="fileRows" />
            <p class="text-body-md">{{ t('docs.protocol.prepare.exports') }}</p>
            <info-note :title="t('docs.protocol.prepare.pilotTitle')">
                {{ t('docs.protocol.prepare.pilotText') }}
            </info-note>
            <p class="text-body-md">{{ t('docs.protocol.prepare.validate') }}</p>
            <code-block :code="VALIDATE_COMMAND" />
        </docs-section>

        <docs-section id="api-and-cli" :title="t('docs.protocol.api.title')">
            <p class="text-body-md">{{ t('docs.protocol.api.intro') }}</p>
            <code-block :code="UPLOAD_COMMANDS" />
            <info-note :title="t('docs.protocol.api.manualTitle')">
                {{ t('docs.protocol.api.manualText') }}
            </info-note>
            <arrow-link
                :label="t('docs.protocol.api.manageKeys')"
                :to="{ name: 'studio-api-keys' }"
            />
        </docs-section>

        <docs-section id="scorer-source-and-protocol" :title="t('docs.protocol.source.title')">
            <p class="text-body-md">{{ t('docs.protocol.source.text') }}</p>
            <div class="docs-protocol__links row items-start">
                <app-button
                    icon="code"
                    :label="t('docs.protocol.source.github')"
                    :href="OPENRESTOR_REPOSITORY_URL"
                    target="_blank"
                    rel="noopener"
                />
                <app-button
                    icon="external"
                    :label="t('docs.protocol.source.template')"
                    :href="RESTORATION_TEMPLATE_URL"
                    target="_blank"
                    rel="noopener"
                />
                <app-button
                    icon="file"
                    :label="t('docs.protocol.source.protocol')"
                    :href="LOCAL_PROTOCOL_URL"
                    target="_blank"
                    rel="noopener"
                />
            </div>
        </docs-section>
    </docs-article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import CodeBlock from 'components/CodeBlock.vue';
import InfoNote from 'components/InfoNote.vue';
import ArrowLink from 'components/docs/ArrowLink.vue';
import DocsArticle from 'components/docs/DocsArticle.vue';
import DocsRows, { type DocsRow } from 'components/docs/DocsRows.vue';
import DocsSection from 'components/docs/DocsSection.vue';
import {
    LOCAL_PROTOCOL_URL,
    OPENRESTOR_REPOSITORY_URL,
    RESTORATION_TEMPLATE_URL,
} from 'components/docs/links';

// Terminal commands and file names are code: the same in every language
const INSTALL_COMMAND =
    'python -m pip install "openrestor @ git+https://github.com/vita-epfl/OpenRestor.git@ff9eecabdb07cde2d307364ed830c0eab6d74edb"';
const VALIDATE_COMMAND = 'openrestor-score validate-submission';
const UPLOAD_COMMANDS = [
    'openrestor check ./outputs --track synthetic-simple-blind',
    'openrestor upload --card harmonia --version v2.1',
].join('\n');
const RESTORED_FILE = 'restored_test.zip';
const METRICS_FILE = 'evaluation_metrics.json';

const { t } = useI18n();

const sections = computed(() => [
    { id: 'prepare-a-synthetic-submission', label: t('docs.protocol.prepare.title') },
    { id: 'api-and-cli', label: t('docs.protocol.api.title') },
    { id: 'scorer-source-and-protocol', label: t('docs.protocol.source.title') },
]);

const fileRows = computed<DocsRow[]>(() => [
    { term: RESTORED_FILE, text: t('docs.protocol.prepare.restoredFile') },
    { term: METRICS_FILE, text: t('docs.protocol.prepare.metricsFile') },
]);
</script>

<style scoped lang="scss">
.docs-protocol__links {
    gap: var(--or-space-8);
}
</style>
