<template>
    <span class="app-icon" :style="style" aria-hidden="true" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ICONS, type IconName } from 'src/constants/icons';

// Renders a design icon as a mask, so it takes the current text color in both themes.
const props = withDefaults(
    defineProps<{
        name: IconName;
        // Width and height in px
        size?: number;
    }>(),
    { size: 20 },
);

const style = computed(() => {
    // Quoted: Vite inlines small SVGs as data URLs that contain quotes
    const image = `url("${ICONS[props.name]}")`;
    return {
        width: `${props.size}px`,
        height: `${props.size}px`,
        maskImage: image,
        WebkitMaskImage: image,
    };
});
</script>

<style scoped lang="scss">
.app-icon {
    display: inline-block;
    flex-shrink: 0;
    background-color: currentColor;
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: contain;
}
</style>
