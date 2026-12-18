import { defineBoot } from '#q-app/wrappers';
import { useThemeStore } from 'src/stores/theme';

// Shows the theme the user picked on an earlier visit, before the first page renders
export default defineBoot(({ store }) => {
    useThemeStore(store).apply();
});
