<template>
    <studio-split>
        <studio-page-header :title="t('studio.keys.title')" :intro="t('studio.keys.intro')">
            <app-button
                variant="neutral"
                icon="plus"
                :label="t('studio.keys.generate')"
                :disable="!studio"
                :loading="generating"
                @click="generate"
            />
        </studio-page-header>

        <studio-load-state v-if="!studio" />
        <div v-else class="studio-keys__cards column no-wrap">
            <section class="studio-keys__card column no-wrap bg-canvas border-default rounded-xl">
                <div class="studio-keys__head row no-wrap items-center">
                    <h2 class="text-h4">{{ t('studio.keys.yours') }}</h2>
                    <q-space />
                    <span class="text-body-sm text-secondary">
                        {{ t('studio.keys.active', studio.apiKeys.length) }}
                    </span>
                </div>
                <div class="studio-keys__divider" aria-hidden="true" />

                <p v-if="studio.apiKeys.length === 0" class="text-body-md text-secondary">
                    {{ t('studio.keys.empty') }}
                </p>
                <template v-for="key in keyRows" :key="key.id">
                    <div class="studio-keys__key row no-wrap items-center">
                        <app-icon name="key" :size="20" />
                        <div class="col column no-wrap studio-keys__key-text">
                            <span class="text-mono-md ellipsis">{{ key.name }}</span>
                            <span class="text-body-sm text-secondary">
                                <template v-for="(fact, index) in key.facts" :key="fact">
                                    <span
                                        v-if="index > 0"
                                        class="studio-keys__bullet"
                                        aria-hidden="true"
                                    >
                                        •
                                    </span>
                                    {{ fact }}
                                </template>
                            </span>
                        </div>
                        <app-button
                            size="sm"
                            :label="t('studio.keys.revoke')"
                            :aria-label="t('studio.keys.revokeKey', { key: key.name })"
                            :loading="revokingId === key.id"
                            @click="revoke(key.id)"
                        />
                    </div>
                    <div class="studio-keys__divider" aria-hidden="true" />
                </template>

                <p class="text-body-sm text-tertiary">{{ t('studio.keys.note') }}</p>
            </section>

            <section class="studio-keys__card column no-wrap bg-canvas border-default rounded-xl">
                <h2 class="text-h4">{{ t('studio.keys.use.title') }}</h2>
                <p class="text-body-md text-secondary">{{ t('studio.keys.use.text') }}</p>
                <code-block :code="COMMANDS" :copyable="false" />
                <p class="text-body-sm text-tertiary">{{ t('studio.keys.use.note') }}</p>
            </section>
        </div>

        <template #aside>
            <studio-help
                :title="t('studio.keys.help.title')"
                :sections="helpSections"
                :link-label="t('studio.keys.help.prepare')"
                :link-to="{ name: 'docs-protocol' }"
            >
                <p class="text-body-sm text-secondary">{{ t('studio.keys.help.text') }}</p>
            </studio-help>
        </template>
    </studio-split>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import CodeBlock from 'components/CodeBlock.vue';
import StudioHelp from 'components/studio/StudioHelp.vue';
import StudioLoadState from 'components/studio/StudioLoadState.vue';
import StudioPageHeader from 'components/studio/StudioPageHeader.vue';
import StudioSplit from 'components/studio/StudioSplit.vue';
import { dayText } from 'components/studio/dates';
import { useStudioStore } from 'src/stores/studio';

// Studio · API keys: keys that let the owner's scripts create private model cards and upload
// results. The preview creates no real key.

// The two commands of the design. They are code, the same in every language.
const COMMANDS = [
    'openrestor check ./outputs --track synthetic-simple-blind',
    'openrestor upload --card harmonia --version v2.1',
].join('\n');

const { t, locale } = useI18n();
const store = useStudioStore();

const studio = computed(() => store.studio);

onMounted(() => store.ensureLoaded());

// Each key with the line under its name: what it can do, when it was created and last used
const keyRows = computed(() => {
    const current = studio.value;
    if (!current) {
        return [];
    }
    return current.apiKeys.map((key) => ({
        id: key.id,
        name: key.name,
        facts: [
            t('studio.keys.scope'),
            dayText(key.createdAt, current.today, locale.value, {
                today: t('studio.keys.createdToday'),
                on: (date) => t('studio.keys.created', { date }),
            }),
            key.lastUsedAt === null
                ? t('studio.keys.notUsed')
                : dayText(key.lastUsedAt, current.today, locale.value, {
                      today: t('studio.keys.lastUsedToday'),
                      on: (date) => t('studio.keys.lastUsed', { date }),
                  }),
        ],
    }));
});

const helpSections = computed(() =>
    (['manual', 'safe'] as const).map((id) => ({
        title: t(`studio.keys.help.${id}.title`),
        text: t(`studio.keys.help.${id}.text`),
    })),
);

const generating = ref(false);

async function generate() {
    generating.value = true;
    try {
        await store.generateApiKey();
    } finally {
        generating.value = false;
    }
}

const revokingId = ref<string | null>(null);

async function revoke(id: string) {
    revokingId.value = id;
    try {
        await store.revokeApiKey(id);
    } finally {
        revokingId.value = null;
    }
}
</script>

<style scoped lang="scss">
.studio-keys {
    &__cards {
        gap: var(--or-space-16);
    }

    &__card {
        gap: var(--or-space-16);
        padding: var(--or-space-24);
    }

    &__head {
        gap: var(--or-space-12);
    }

    &__divider {
        height: 1px;
        background: var(--or-border-subtle);
    }

    &__key {
        gap: var(--or-space-16);
    }

    &__key-text {
        gap: var(--or-space-2);
        min-width: 0;
    }

    &__bullet {
        margin: 0 var(--or-space-4);
    }
}
</style>
