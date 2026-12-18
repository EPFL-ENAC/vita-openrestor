<template>
    <studio-split>
        <studio-page-header :title="t('studio.studies.title')" :intro="t('studio.studies.intro')">
            <app-button
                variant="neutral"
                icon="plus"
                :label="t('studio.studies.create')"
                :disable="!studio"
                @click="createOpen = true"
            />
        </studio-page-header>

        <studio-load-state v-if="!studio" />
        <p v-else-if="studio.studies.length === 0" class="text-body-md text-secondary">
            {{ t('studio.studies.empty') }}
        </p>
        <div v-else class="studio-studies__list column no-wrap">
            <study-card
                v-for="study in studio.studies"
                :key="study.id"
                :study="study"
                :today="studio.today"
                :busy="busyId === study.id"
                @share="share(study.id, false)"
                @close="change(study.id, store.closeStudy)"
                @remove="change(study.id, store.removeStudy)"
            />
        </div>

        <create-study-dialog v-model="createOpen" @created="(id) => share(id, true)" />
        <study-link-dialog
            v-if="linkStudy"
            v-model="linkOpen"
            :study="linkStudy"
            :created="linkCreated"
        />

        <template #aside>
            <studio-help
                :title="t('studio.studies.help.title')"
                :sections="helpSections"
                :link-label="t('studio.studies.help.manage')"
                :link-to="{ name: 'account', hash: '#shared-links' }"
            >
                <ol class="studio-studies__steps column no-wrap">
                    <li
                        v-for="step in STEPS"
                        :key="step"
                        class="studio-studies__step row no-wrap items-start"
                    >
                        <span class="text-label-md">{{ step }}</span>
                        <span class="col text-body-sm text-secondary">
                            {{ t(`studio.studies.help.step${step}`) }}
                        </span>
                    </li>
                </ol>
            </studio-help>
        </template>
    </studio-split>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import CreateStudyDialog from 'components/studio/CreateStudyDialog.vue';
import StudioHelp from 'components/studio/StudioHelp.vue';
import StudioLoadState from 'components/studio/StudioLoadState.vue';
import StudioPageHeader from 'components/studio/StudioPageHeader.vue';
import StudioSplit from 'components/studio/StudioSplit.vue';
import StudyCard from 'components/studio/StudyCard.vue';
import StudyLinkDialog from 'components/studio/StudyLinkDialog.vue';
import { useStudioStore } from 'src/stores/studio';

// Studio · Listening studies: the owner's blind A/B comparisons, with their votes and their
// preference score. A help panel explains how a study runs.
const STEPS = [1, 2, 3, 4] as const;

const { t } = useI18n();
const store = useStudioStore();

const studio = computed(() => store.studio);

onMounted(() => store.ensureLoaded());

const helpSections = computed(() =>
    (['scores', 'separate', 'links'] as const).map((id) => ({
        title: t(`studio.studies.help.${id}.title`),
        text: t(`studio.studies.help.${id}.text`),
    })),
);

// "Create study" opens the form. Its link then shows in the same dialog as "Share study".
const createOpen = ref(false);
const linkOpen = ref(false);
const linkStudyId = ref<string | null>(null);
const linkCreated = ref(false);
const linkStudy = computed(
    () => studio.value?.studies.find((study) => study.id === linkStudyId.value) ?? null,
);

function share(studyId: string, created: boolean) {
    linkStudyId.value = studyId;
    linkCreated.value = created;
    createOpen.value = false;
    linkOpen.value = true;
}

// Close or remove one study. Its card shows the wait.
const busyId = ref<string | null>(null);

async function change(studyId: string, action: (id: string) => Promise<void>) {
    busyId.value = studyId;
    try {
        await action(studyId);
    } finally {
        busyId.value = null;
    }
}
</script>

<style scoped lang="scss">
.studio-studies {
    &__list {
        gap: var(--or-space-16);
    }

    &__steps {
        gap: var(--or-space-12);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__step {
        gap: var(--or-space-12);
    }
}
</style>
