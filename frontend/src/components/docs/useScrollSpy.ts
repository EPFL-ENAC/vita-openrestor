import { onBeforeUnmount, onMounted, ref } from 'vue';

// Where a link puts the top of a section, in px under the top of the window: below the
// fixed top navigation. The router uses the same value (src/router/index.ts).
const SECTION_TOP = 88;
// A section is the current one once its top passes this line, just below SECTION_TOP
const ACTIVE_LINE = SECTION_TOP + 9;

// Scrolls a section to its place under the fixed top navigation
export function scrollToSection(id: string) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`No section "${id}" on this page`);
    }
    const top = element.getBoundingClientRect().top + window.scrollY - SECTION_TOP;
    window.scrollTo({ top, behavior: 'smooth' });
}

// Follows the scroll: gives the id of the section the reader is in, so a navigation can mark
// it. `ids` are the section ids, in page order.
export function useScrollSpy(ids: () => string[]) {
    const activeId = ref<string | null>(null);

    function update() {
        const list = ids();
        let current = list[0] ?? null;
        for (const id of list) {
            const element = document.getElementById(id);
            if (element && element.getBoundingClientRect().top <= ACTIVE_LINE) {
                current = id;
            }
        }
        // At the end of the page, a short last section never reaches the line
        const atEnd =
            window.scrollY > 0 &&
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (atEnd) {
            current = list[list.length - 1] ?? current;
        }
        activeId.value = current;
    }

    onMounted(() => {
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
    });

    onBeforeUnmount(() => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
    });

    return { activeId, update };
}
