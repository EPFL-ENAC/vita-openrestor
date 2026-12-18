// Design icons (Figma "Icons": 24 px grid, 1.75 px round strokes), one SVG file each in
// src/assets/icons. AppIcon draws them in the current text color.
export const ICON_NAMES = [
    'alert',
    'arrow-down',
    'arrow-right',
    'arrow-up',
    'award',
    'chart',
    'check',
    'chevron-down',
    'chevron-right',
    'clock',
    'code',
    'copy',
    'database',
    'download',
    'external',
    'eye-off',
    'file',
    'globe',
    'headphones',
    'info',
    'key',
    'link',
    'lock',
    'menu',
    'moon',
    'more',
    'pause',
    'play',
    'plus',
    'repeat',
    'search',
    'skip-next',
    'skip-prev',
    'sliders',
    'sun',
    'trash',
    'upload',
    'user',
    'users',
    'volume',
    'wave',
    'x',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

const files = import.meta.glob<string>('../assets/icons/*.svg', {
    eager: true,
    query: '?url',
    import: 'default',
});

function iconUrl(name: IconName): string {
    const url = files[`../assets/icons/${name}.svg`];
    if (url === undefined) {
        throw new Error(`Icon file "${name}.svg" is missing from src/assets/icons`);
    }
    return url;
}

export const ICONS = Object.fromEntries(ICON_NAMES.map((name) => [name, iconUrl(name)])) as Record<
    IconName,
    string
>;
