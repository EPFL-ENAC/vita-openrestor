import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { Dark } from 'quasar';

export type ThemeChoice = 'light' | 'dark';

// Light or dark theme. Quasar's Dark plugin puts body--light or body--dark on the page, and
// src/css/theme.scss gives each class its colors. Until the user picks a theme, the page
// follows the system setting. The choice is kept in the browser's local storage.
export const useThemeStore = defineStore(
    'theme',
    () => {
        // null: no choice yet, follow the system
        const choice = ref<ThemeChoice | null>(null);

        const isDark = computed(() => Dark.isActive);

        // Tells Quasar which theme to show. The boot file calls it once at start.
        function apply() {
            Dark.set(choice.value === null ? 'auto' : choice.value === 'dark');
        }

        function toggle() {
            choice.value = Dark.isActive ? 'light' : 'dark';
            apply();
        }

        return { choice, isDark, apply, toggle };
    },
    { persist: { pick: ['choice'] } },
);
