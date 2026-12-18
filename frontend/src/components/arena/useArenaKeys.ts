import type { Ref } from 'vue';
import { useArenaStore } from 'src/stores/arena';

// Elements that keep Enter and Space for themselves, unless they are Arena controls
const INTERACTIVE = 'a, button, [role="slider"], [role="switch"]';
const TYPING = 'input, textarea, select, [contenteditable="true"]';
// Marks the parts of the page whose buttons leave Enter and Space to the comparison
const ARENA_SCOPE = '[data-arena-keys]';

// Keyboard of the comparison, as the key caps show it: the arrows and I, A, B switch the
// lane, Space plays or pauses, 1, 2, 3 pick an answer, Enter confirms it or asks for the
// next pair. `active` is false while a dialog is open or nothing is loaded.
export function useArenaKeys(
    active: Ref<boolean>,
    actions: { confirm: () => Promise<void>; next: () => Promise<void> },
) {
    const arena = useArenaStore();

    const handlers: Record<string, () => unknown> = {
        ArrowUp: () => arena.stepLane(-1),
        ArrowDown: () => arena.stepLane(1),
        ArrowLeft: () => arena.selectLane('a'),
        ArrowRight: () => arena.selectLane('b'),
        i: () => arena.selectLane('input'),
        a: () => arena.selectLane('a'),
        b: () => arena.selectLane('b'),
        ' ': () => arena.togglePlay(),
        '1': () => arena.pick('a'),
        '2': () => arena.pick('b'),
        '3': () => arena.pick('tie'),
        Enter: () => (arena.reveal ? actions.next() : actions.confirm()),
    };

    function onKeydown(event: KeyboardEvent) {
        if (!active.value || event.metaKey || event.ctrlKey || event.altKey) {
            return;
        }
        const handler = handlers[event.key.length === 1 ? event.key.toLowerCase() : event.key];
        const target = event.target instanceof Element ? event.target : null;
        if (!handler || target?.closest(TYPING)) {
            return;
        }
        // A link or a button outside the comparison keeps its own Enter and Space
        const control = target?.closest(INTERACTIVE);
        const activates = event.key === 'Enter' || event.key === ' ';
        if (activates && control && !control.closest(ARENA_SCOPE)) {
            return;
        }
        // On a focused waveform, the left and right arrows move the position
        const seeks = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
        if (seeks && target?.closest('[role="slider"]')) {
            return;
        }
        event.preventDefault();
        void handler();
    }

    return { onKeydown };
}
