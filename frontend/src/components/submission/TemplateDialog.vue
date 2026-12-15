<template>
    <q-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)">
        <!-- A div: Quasar gives pointer events back only to a div child of the dialog -->
        <div
            class="template-dialog column no-wrap rounded-lg bg-raised"
            role="document"
            :aria-label="t('submission.template.title')"
        >
            <div class="row no-wrap items-start justify-between">
                <div class="template-dialog__heading column no-wrap">
                    <h2 class="text-h5 q-ma-none">{{ t('submission.template.title') }}</h2>
                    <p class="text-body2 text-muted q-ma-none">
                        {{ t('submission.template.subtitle') }}
                    </p>
                </div>
                <q-btn
                    v-close-popup
                    flat
                    round
                    dense
                    :icon="matClose"
                    :aria-label="t('dialog.close')"
                />
            </div>

            <p class="text-body1 text-soft q-ma-none">{{ t('submission.template.intro') }}</p>

            <section class="template-dialog__section column no-wrap">
                <h3 class="text-subtitle2 text-weight-bolder q-ma-none">
                    {{ t('submission.template.filesTitle') }}
                </h3>
                <!-- Laid out like the file list of a GitHub repository -->
                <div class="template-dialog__files rounded-lg border-default">
                    <a
                        class="template-dialog__repo plain-link row no-wrap items-center text-body2 text-weight-bold bg-sunken"
                        :href="TEMPLATE_REPO_URL"
                        target="_blank"
                        rel="noopener"
                    >
                        {{ TEMPLATE_REPO_NAME }}
                    </a>
                    <table
                        class="template-dialog__table"
                        :class="{ 'template-dialog__table--stacked': $q.screen.lt.sm }"
                    >
                        <tbody>
                            <tr
                                v-for="file in TEMPLATE_FILES"
                                :key="file.key"
                                class="template-dialog__row"
                            >
                                <td class="template-dialog__cell template-dialog__cell--name">
                                    <a
                                        class="template-dialog__name plain-link row no-wrap items-center text-body2 text-weight-bold"
                                        :href="templateFileUrl(file.name)"
                                        target="_blank"
                                        rel="noopener"
                                    >
                                        <q-icon
                                            :name="outlinedInsertDriveFile"
                                            size="16px"
                                            class="text-muted"
                                        />
                                        {{ file.name }}
                                    </a>
                                </td>
                                <td class="template-dialog__cell text-body2 text-muted">
                                    {{ t(`submission.template.files.${file.key}`) }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section class="template-dialog__section column no-wrap">
                <h3 class="text-subtitle2 text-weight-bolder q-ma-none">
                    {{ t('submission.template.ioTitle') }}
                </h3>
                <p class="text-body2 text-muted q-ma-none">{{ t('submission.template.input') }}</p>
                <p class="text-body2 text-muted q-ma-none">{{ t('submission.template.output') }}</p>
                <p class="text-body2 text-muted q-ma-none">
                    {{ t('submission.template.sandbox') }}
                </p>
            </section>

            <section class="template-dialog__section column no-wrap">
                <h3 class="text-subtitle2 text-weight-bolder q-ma-none">
                    {{ t('submission.template.testTitle') }}
                </h3>
                <command-box :command="TEMPLATE_TEST_COMMAND" />
                <p class="text-body2 text-muted q-ma-none">
                    {{ t('submission.template.testHint') }}
                </p>
            </section>

            <div class="template-dialog__actions row justify-end">
                <action-button
                    :label="t('submission.template.viewRepo')"
                    :href="TEMPLATE_REPO_URL"
                    target="_blank"
                    rel="noopener"
                />
                <action-button
                    tone="accent"
                    :label="t('submission.template.downloadZip')"
                    :href="TEMPLATE_ZIP_URL"
                />
            </div>
        </div>
    </q-dialog>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { useI18n } from 'vue-i18n';
import { matClose } from '@quasar/extras/material-icons';
import { outlinedInsertDriveFile } from '@quasar/extras/material-icons-outlined';
import ActionButton from 'components/ActionButton.vue';
import CommandBox from 'components/CommandBox.vue';
import {
    TEMPLATE_FILES,
    TEMPLATE_REPO_NAME,
    TEMPLATE_REPO_URL,
    TEMPLATE_TEST_COMMAND,
    TEMPLATE_ZIP_URL,
    templateFileUrl,
} from 'src/constants/template';

// The model template: what each file does, the input and output of the container, how to
// test it, and the links to download it or open its repository.
defineProps<{ modelValue: boolean }>();

const emit = defineEmits<{
    'update:modelValue': [open: boolean];
}>();

const $q = useQuasar();
const { t } = useI18n();
</script>

<style scoped lang="scss">
.template-dialog {
    gap: var(--or-spacing-md-lg);
    width: 640px;
    max-width: 100%;
    padding: var(--or-spacing-md-lg);
    color: var(--or-text);

    &__heading {
        gap: var(--or-spacing-xs);
    }

    &__section {
        gap: var(--or-spacing-sm);
    }

    // Like a GitHub file list: a header with the repository, then one row per file
    &__files {
        overflow: hidden;
    }

    // The repository and file names are plain links (global class), underlined on hover
    // only, as on GitHub
    &__repo,
    &__name {
        color: var(--or-text);

        &:hover {
            text-decoration: underline;
        }
    }

    &__repo {
        padding: var(--or-spacing-sm-md) var(--or-spacing-md);
    }

    &__table {
        width: 100%;
        border-collapse: collapse;
    }

    &__row {
        border-top: 1px solid var(--or-border);
    }

    &__cell {
        padding: var(--or-spacing-sm) var(--or-spacing-md);
        vertical-align: top;

        &--name {
            width: 1%;
            padding-right: var(--or-spacing-sm);
            white-space: nowrap;
        }
    }

    // Phones: the description goes under the file name, in line with the name after the icon
    &__table--stacked &__cell {
        display: block;

        &--name {
            width: auto;
            padding-bottom: var(--or-spacing-xxs);
        }

        // Cell padding (md), then the 16px icon and its 8px gap (lg): the text starts under
        // the file name, not under the icon
        &:not(&--name) {
            padding-top: 0;
            padding-left: calc(var(--or-spacing-md) + var(--or-spacing-lg));
        }
    }

    &__name {
        gap: var(--or-spacing-sm);
    }

    &__actions {
        gap: var(--or-spacing-sm);
    }
}
</style>
