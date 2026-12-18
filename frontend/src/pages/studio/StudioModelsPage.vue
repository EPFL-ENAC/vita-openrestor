<template>
    <main class="studio-models page-column column no-wrap">
        <studio-page-header
            :title="t('studio.models.title')"
            :intro="t('studio.models.intro')"
            wide
        >
            <app-button
                variant="neutral"
                icon="plus"
                :label="t('studio.models.new')"
                :disable="!studio"
                @click="open('create')"
            />
        </studio-page-header>

        <studio-load-state v-if="!studio" />
        <template v-else>
            <section
                class="studio-models__numbers row items-start justify-between border-top-default border-bottom-default"
            >
                <stat-block
                    v-for="stat in stats"
                    :key="stat.label"
                    :label="stat.label"
                    :value="stat.value"
                    :note="stat.note"
                />
                <!-- Keeps the four numbers in the left part of the line, as in the design -->
                <div class="studio-models__numbers-end" aria-hidden="true" />
            </section>

            <div class="studio-models__filters row items-center">
                <div
                    class="studio-models__chips row items-center"
                    role="group"
                    :aria-label="t('studio.models.filter.label')"
                >
                    <app-chip
                        v-for="option in FILTERS"
                        :key="option"
                        :label="t(`studio.models.filter.${option}`)"
                        :selected="filter === option"
                        @click="filter = option"
                    />
                </div>
                <app-input
                    v-model="query"
                    class="studio-models__search"
                    type="search"
                    icon="search"
                    :placeholder="t('studio.models.search')"
                    :aria-label="t('studio.models.search')"
                />
                <q-space />
                <span class="text-body-sm text-secondary">
                    {{ t('studio.models.count', shown.length) }}
                </span>
            </div>

            <p v-if="shown.length === 0" class="text-body-md text-secondary">{{ emptyText }}</p>
            <div v-else class="studio-models__list column no-wrap">
                <studio-model-card
                    v-for="model in shown"
                    :key="model.id"
                    :model="model"
                    :today="studio.today"
                    :playing="isPlaying(model)"
                    @play="play(model)"
                    @share="open('share', model)"
                    @study="open('study', model)"
                    @publish="open('publish', model)"
                    @unpublish="unpublish(model)"
                    @delete="open('delete', model)"
                />
            </div>

            <create-model-card-dialog v-model="dialogs.create" :draft="studio.cardDraft" />
            <create-study-dialog
                v-model="dialogs.study"
                :model-id="selected?.id"
                @created="showStudyLink"
            />
            <study-link-dialog
                v-if="createdStudy"
                v-model="dialogs.studyLink"
                :study="createdStudy"
                created
            />
            <template v-if="selected">
                <share-result-dialog
                    v-model="dialogs.share"
                    :version-id="selected.id"
                    :version-label="selectedLabel"
                />
                <publish-model-dialog
                    v-model="dialogs.publish"
                    :model="selected"
                    @published="openLeaderboard"
                />
                <delete-model-dialog v-model="dialogs.delete" :model="selected" />
            </template>
        </template>
    </main>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppChip from 'components/AppChip.vue';
import AppInput from 'components/AppInput.vue';
import StatBlock from 'components/StatBlock.vue';
import ShareResultDialog from 'components/model/ShareResultDialog.vue';
import CreateModelCardDialog from 'components/studio/CreateModelCardDialog.vue';
import CreateStudyDialog from 'components/studio/CreateStudyDialog.vue';
import DeleteModelDialog from 'components/studio/DeleteModelDialog.vue';
import PublishModelDialog from 'components/studio/PublishModelDialog.vue';
import StudioLoadState from 'components/studio/StudioLoadState.vue';
import StudioModelCard from 'components/studio/StudioModelCard.vue';
import StudioPageHeader from 'components/studio/StudioPageHeader.vue';
import StudyLinkDialog from 'components/studio/StudyLinkDialog.vue';
import { usePlayerStore } from 'src/stores/player';
import { useStudioStore } from 'src/stores/studio';
import type { StudioModel } from 'src/types/studio';
import { formatNumber } from 'src/utils/format';
import { peaksFor } from 'src/utils/waveform';

// Studio · Models: the owner's model versions, private until published. Each card shows how
// far the results are and holds the actions: open, share, study, publish, delete.
const FILTERS = ['all', 'private', 'published'] as const;
type DialogName = 'create' | 'share' | 'study' | 'studyLink' | 'publish' | 'delete';

const { t, locale } = useI18n();
const router = useRouter();
const store = useStudioStore();
const player = usePlayerStore();

const studio = computed(() => store.studio);

onMounted(() => store.ensureLoaded());

// The four numbers above the list
const stats = computed(() => {
    const summary = studio.value?.summary;
    if (!summary) {
        return [];
    }
    return [
        {
            label: t('studio.models.stat.versions'),
            value: formatNumber(summary.versions, locale.value),
            note: t('studio.models.stat.versionsNote', {
                published: summary.published,
                private: summary.private,
            }),
        },
        {
            label: t('studio.models.stat.complete'),
            value: formatNumber(summary.completeResults, locale.value),
            note: t('studio.models.stat.completeNote'),
        },
        {
            label: t('studio.models.stat.votes'),
            value: formatNumber(summary.publicVotes + summary.studyVotes, locale.value),
            note: t('studio.models.stat.votesNote', {
                public: summary.publicVotes,
                studies: summary.studyVotes,
            }),
        },
        {
            label: t('studio.models.stat.best'),
            value: summary.best ? String(summary.best.rating) : t('studio.models.stat.none'),
            note: summary.best
                ? t('studio.models.stat.bestNote', {
                      model: summary.best.label,
                      rank: summary.best.rank,
                  })
                : t('studio.models.stat.bestNone'),
        },
    ];
});

// Filter chips and search
const filter = ref<(typeof FILTERS)[number]>('all');
const query = ref('');

const shown = computed(() => {
    const words = query.value.trim().toLowerCase();
    return (studio.value?.models ?? []).filter(
        (model) =>
            (filter.value === 'all' || model.visibility === filter.value) &&
            `${model.name} ${model.version}`.toLowerCase().includes(words),
    );
});

const emptyText = computed(() =>
    studio.value?.models.length === 0 ? t('studio.models.empty') : t('studio.models.noMatch'),
);

// Dialogs. `selected` is the version whose card opened one; it stays while the dialog closes.
const dialogs = reactive<Record<DialogName, boolean>>({
    create: false,
    share: false,
    study: false,
    studyLink: false,
    publish: false,
    delete: false,
});
const selected = ref<StudioModel | null>(null);
const selectedLabel = computed(() =>
    selected.value ? `${selected.value.name} ${selected.value.version}` : '',
);

function open(name: DialogName, model: StudioModel | null = null) {
    selected.value = model;
    dialogs[name] = true;
}

function unpublish(model: StudioModel) {
    void store.unpublishModel(model.id);
}

// A version that was published just now shows on the public leaderboard
function openLeaderboard() {
    void router.push({ name: 'leaderboard' });
}

// "Create study" swaps the form for the link of the new study
const createdStudyId = ref<string | null>(null);
const createdStudy = computed(
    () => studio.value?.studies.find((study) => study.id === createdStudyId.value) ?? null,
);

function showStudyLink(studyId: string) {
    createdStudyId.value = studyId;
    dialogs.study = false;
    dialogs.studyLink = true;
}

// The play button of a card: its preview clip, in the player bar
function trackId(model: StudioModel): string {
    return `studio/${model.id}`;
}

function isPlaying(model: StudioModel): boolean {
    return player.isPlaying && player.track?.id === trackId(model);
}

async function play(model: StudioModel) {
    if (!model.preview) {
        throw new Error(`"${model.id}" has no preview clip`);
    }
    if (player.track?.id === trackId(model)) {
        await player.toggle();
        return;
    }
    await player.load({
        id: trackId(model),
        title: `${model.name} ${model.version} • ${model.preview.title}`,
        subtitle: model.preview.credit,
        sources: [
            { key: 'input', url: model.preview.audio.input },
            { key: 'restored', url: model.preview.audio.restored },
        ],
        peaks: peaksFor(trackId(model)),
        docked: true,
    });
}
</script>

<style scoped lang="scss">
.studio-models {
    gap: var(--or-space-32);
    padding-top: var(--or-space-40);
    padding-bottom: var(--or-space-64);

    &__numbers {
        gap: var(--or-space-24);
        padding: var(--or-space-24) 0;
    }

    &__numbers-end {
        width: 160px;
    }

    &__filters {
        gap: var(--or-space-12);
    }

    &__chips {
        gap: var(--or-space-4);
    }

    &__search {
        width: 280px;
    }

    &__list {
        gap: var(--or-space-16);
    }
}
</style>
