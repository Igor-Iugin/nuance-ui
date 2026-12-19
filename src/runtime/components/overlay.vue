<script setup lang='ts'>
import type { CSSProperties } from 'vue'

import { computed } from 'vue'

import type { AnyString, Classes, NuanceRadius } from '../types'
import type { BoxProps } from './box/box.vue'

import { getRadius, rem } from '../utils/css'
import Box from './box/box.vue'


export interface OverlayProps extends BoxProps {
	/** Background opacity from 0 to 1. @default 0.6 */
	backgroundOpacity?: number

	/** CSS background color. @default '#000' */
	color?: CSSProperties['backgroundColor']

	/** Background blur in pixels or a CSS length. */
	blur?: number | string

	/** CSS gradient that replaces the solid background color. */
	gradient?: string

	/** Stacking order of the overlay. @default 200 */
	zIndex?: number | string

	/** Theme radius token or CSS length. @default 0 */
	radius?: NuanceRadius | AnyString

	/** Centers the default slot content horizontally and vertically. */
	center?: boolean

	/** Uses fixed positioning to cover the viewport. */
	fixed?: boolean

	classes?: Classes<'root'>
}

const {
	backgroundOpacity = 0.6,
	color = '#000',
	blur,
	gradient,
	zIndex = 200,
	radius,
	center,
	fixed,
	classes,
	mod,
	...boxProps
} = defineProps<OverlayProps>()

const style = computed(() => ({
	'--overlay-bg': gradient || `color-mix(in srgb, ${color} clamp(0%, ${backgroundOpacity * 100}%, 100%), transparent)`,
	'--overlay-filter': blur ? `blur(${rem(blur)})` : undefined,
	'--overlay-radius': radius === undefined ? undefined : getRadius(radius),
	'--overlay-z-index': zIndex,
}))
</script>

<template>
	<Box
		v-bind='boxProps'
		:class='[$style.root, classes?.root]'
		:mod='[{ fixed, center }, mod]'
		:style
	>
		<slot />
	</Box>
</template>

<style module>
.root {
	position: absolute;
	z-index: var(--overlay-z-index);
	inset: 0;

	border-radius: var(--overlay-radius, 0);

	background: var(--overlay-bg);
	backdrop-filter: var(--overlay-filter);

	&:where([data-fixed]) {
		position: fixed;
	}

	&:where([data-center]) {
		display: flex;
		align-items: center;
		justify-content: center;
	}
}
</style>
