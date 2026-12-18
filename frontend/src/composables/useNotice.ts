import { useQuasar } from 'quasar';
import { useI18n } from 'vue-i18n';

// Short message at the bottom of the window. `preview()` is for an action that has no effect
// in the design preview (an upload, a download, a change of password): the control stays
// active and says so, in place of doing nothing.
export function useNotice() {
    const $q = useQuasar();
    const { t } = useI18n();

    function show(message: string) {
        $q.notify({
            message,
            classes: 'app-notice text-label-md',
            position: 'bottom',
            timeout: 3000,
        });
    }

    function preview() {
        show(t('preview.notAvailable'));
    }

    return { show, preview };
}
