import { onBeforeUnmount, ref } from 'vue';

// How long the "copied" state stays on after a copy
const COPIED_MS = 2000;

// Copies text to the clipboard and reports it for two seconds, so a button can show a check
export function useCopy() {
    const copied = ref(false);
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function copy(text: string) {
        await navigator.clipboard.writeText(text);
        copied.value = true;
        clearTimeout(timer);
        timer = setTimeout(() => (copied.value = false), COPIED_MS);
    }

    onBeforeUnmount(() => clearTimeout(timer));

    return { copied, copy };
}
