<script setup lang='ts'>
import { useMutationObserver, usePreferredReducedMotion } from '@vueuse/core'
import { computed, useTemplateRef } from 'vue'

import type { Classes } from '../types'
import type { BoxProps } from './box/box.vue'
import type { LoaderProps } from './loader/loader.vue'
import type { OverlayProps } from './overlay.vue'
import type { TransitionProps } from './transition/transition.vue'

import Box from './box/box.vue'
import Loader from './loader/loader.vue'
import Overlay from './overlay.vue'
import NTransition from './transition/transition.vue'


export interface LoadingOverlayProps extends BoxProps {
	/** Shows the loading overlay inside a positioned parent. */
	visible?: boolean

	/** Stacking order of the loading overlay. @default 3 */
	zIndex?: string | number

	/** Options for the transition. Defaults to a fade with no duration. */
	transitionProps?: TransitionProps

	/** Options for the default loader. */
	loaderProps?: LoaderProps

	/** Text below the loader. Can be replaced with the description slot. */
	description?: string

	/** Hint below the description. Can be replaced with the tips slot. */
	tips?: string

	/** Options for the backdrop. The default background opacity is 0.75. */
	overlayProps?: OverlayProps

	classes?: Classes<'root' | 'loader' | 'description' | 'tips' | 'overlay'>
}

defineOptions({ inheritAttrs: false })

const {
	visible,
	zIndex = 3,
	transitionProps,
	loaderProps,
	description,
	tips,
	overlayProps,
	classes,
	...boxProps
} = defineProps<LoadingOverlayProps>()

const emit = defineEmits<{
	beforeEnter: []
	afterEnter: []
	beforeLeave: []
	afterLeave: []
}>()

defineSlots<{
	/** Replaces the default loader. */
	loader?: () => unknown
	/** Replaces the description text. */
	description?: () => unknown
	/** Replaces the hint text. */
	tips?: () => unknown
}>()

const style = computed(() => ({
	'--lo-z-index': zIndex,
}))

const content = useTemplateRef<HTMLDivElement>('content')
const reducedMotion = usePreferredReducedMotion()
const animations = new WeakMap<Element, Animation>()

// Slotted components can update their DOM independently of LoadingOverlay.
useMutationObserver(content, mutations => {
	if (!content.value || reducedMotion.value === 'reduce')
		return

	for (const section of content.value.children) {
		if (!mutations.some(({ target }) => section.contains(target)))
			continue

		animations.get(section)?.cancel()
		if (!section.childElementCount && !section.textContent)
			continue

		animations.set(section, section.animate(
			[{ opacity: 0.45 }, { opacity: 1 }],
			{ duration: 180, easing: 'ease-out' },
		))
	}
}, {
	childList: true,
	characterData: true,
	subtree: true,
})
</script>

<template>
	<NTransition
		name='fade'
		:duration='0'
		v-bind='transitionProps'
		@before-enter='emit("beforeEnter")'
		@after-enter='emit("afterEnter")'
		@before-leave='emit("beforeLeave")'
		@after-leave='emit("afterLeave")'
	>
		<Box
			v-if='visible'
			:class='[$style.root, classes?.root]'
			:style
			v-bind='{ ...boxProps, ...$attrs }'
		>
			<Overlay
				v-bind='overlayProps'
				:class='classes?.overlay'
				:background-opacity='overlayProps?.backgroundOpacity ?? 0.75'
				:color='overlayProps?.color ?? "var(--lo-color)"'
				:z-index='overlayProps?.zIndex ?? "var(--lo-z-index)"'
			/>
			<div ref='content' :class='$style.content'>
				<div :class='classes?.loader'>
					<slot name='loader'>
						<Loader v-bind='loaderProps' />
					</slot>
				</div>
				<div :class='[$style.description, classes?.description]'>
					<slot name='description'>
						{{ description }}
					</slot>
				</div>
				<div :class='[$style.tips, classes?.tips]'>
					<slot name='tips'>
						{{ tips }}
					</slot>
				</div>
			</div>
		</Box>
	</NTransition>
</template>

<style module>
.root {
	--lo-color: var(--color-white);

	position: absolute;
	z-index: var(--lo-z-index);
	inset: 0;

	overflow: hidden;
	display: flex;
	align-items: center;
	justify-content: center;

	@mixin dark {
		--lo-color: var(--color-dark-5);
	}
}

.content {
	position: relative;
	z-index: calc(var(--lo-z-index) + 1);

	display: flex;
	flex-direction: column;
	gap: var(--spacing-2xs);
	align-items: center;

	max-width: calc(100% - var(--spacing-md) * 2);

	text-align: center;
	overflow-wrap: anywhere;

	> :empty {
		display: none;
	}
}

.description {
	font-size: var(--font-size-md);
}

.tips {
	font-size: var(--font-size-sm);
	color: var(--color-dimmed);
}
</style>
