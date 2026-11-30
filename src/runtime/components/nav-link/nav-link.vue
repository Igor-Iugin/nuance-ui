<script lang='ts'>
import type {
	AnyString,
	Classes,
	NuanceColor,
	NuanceRadius,
	NuanceSpacing,
} from '@nui/types'
import type { NuxtLinkProps } from 'nuxt/app'

import type { BoxProps } from '../box/box.vue'


export type NavLinkClasses = 'root' | 'section' | 'body' | 'label' | 'description' | 'collapse' | 'children'

export type NavLinkVariant = 'filled' | 'light' | 'subtle'

export interface NavLinkProps
	extends BoxProps, Omit<NuxtLinkProps, 'href' | 'custom'>,
	Pick<ButtonProps, 'activeColor' | 'activeVariant'> {
	/** Icon displayed before the label */
	icon?: string

	/** Icon displayed before the label */
	trailingIcon?: string

	/** Main link label */
	label?: string

	/** Link description displayed below the label */
	description?: string

	/** Active state, overrides route matching */
	active?: boolean | null

	/** Color from theme @default 'primary' */
	color?: NuanceColor

	/** Visual variant applied when active @default 'filled' */
	variant?: NavLinkVariant

	/** Border radius */
	radius?: NuanceRadius | AnyString

	/** Truncates label and description with ellipsis instead of wrapping */
	noWrap?: boolean

	/** Disables the component */
	disabled?: boolean

	/** Indentation of nested links @default 'lg' */
	childrenOffset?: NuanceSpacing | AnyString

	/** Prevents the right section from rotating when expanded */
	disableRightSectionRotation?: boolean

	/** Keeps nested links mounted when collapsed @default true */
	keepMounted?: boolean

	/** Styles API */
	classes?: Classes<NavLinkClasses>

	onClick?: ((event: MouseEvent) => void) | Array<((event: MouseEvent) => void)>
}

export interface NavLinkSlots {
	/** Link label, replaces the `label` prop */
	default: []
	/** Description below the label, replaces the `description` prop */
	description: []
	/** Content before the label */
	leftSection: []
	/** Content after the label, replaces the chevron */
	rightSection: [props: { opened: boolean }]
	/** Nested links, rendered inside a collapsible area */
	children: [props: { opened: boolean }]
}
</script>

<script setup lang='ts'>
import { computed } from 'vue'

import type { ButtonProps } from '../button/button.vue'

import { useConfig } from '../../composables'
import { getSpacing } from '../../utils'
import Button from '../button/button.vue'
import Collapse from '../collapse.vue'


defineOptions({ inheritAttrs: false })

const {
	label,
	description,
	active = null,
	activeColor = 'primary',
	activeVariant,
	color = 'gray',
	variant = 'default',
	radius,
	noWrap,
	disabled,
	childrenOffset = 'lg',
	disableRightSectionRotation,
	keepMounted = true,
	classes,
	mod,
	onClick,
	icon,
	trailingIcon,
	...props
} = defineProps<NavLinkProps>()

const slots = defineSlots<NavLinkSlots>()

const opened = defineModel<boolean>('opened', { default: false })

const { icons } = useConfig()

const clickHandlers = computed(() => {
	const handlers = Array.isArray(onClick) ? onClick : onClick ? [onClick] : []
	return [...handlers, toggleChildren]
})

function toggleChildren(event: MouseEvent | KeyboardEvent) {
	if (slots.children && !disabled) {
		event.preventDefault()
		opened.value = !opened.value
	}
}
</script>

<template>
	<Button
		v-bind='{ ...props, ...$attrs }'
		:is='props.to ? "a" : "button"'
		block
		justify='start'
		:variant
		active-mode='current'
		:active='active ?? undefined'
		:active-variant
		:active-color
		:radius
		:disabled
		:icon
		left-section-p-e='auto'
		right-section-p-e='none'
		:color
		:trailing-icon='trailingIcon ?? (slots.children ? icons.chevronRight : undefined)'
		:right-section-props='{
			class: {
				[$style.rotated]: slots.children && opened && !disableRightSectionRotation,
			},
		}'
		:classes='{
			root: [$style.root, classes?.root],
			label: [$style.body, classes?.body],
			section: [$style.section, classes?.section],
		}'
		:mod='[{ "expanded": !!slots.children && opened, "no-wrap": noWrap }, mod]'
		:aria-expanded='slots.children ? opened : undefined'
		:on-click='clickHandlers'
		@keydown.space='props.to && toggleChildren($event)'
	>
		<template v-if='slots.leftSection' #leftSection>
			<slot name='leftSection' />
		</template>

		<span :class='[$style.label, classes?.label]'>
			<slot>{{ label }}</slot>
		</span>
		<span
			v-if='slots.description || description'
			:class='[$style.description, classes?.description]'
		>
			<slot name='description'>{{ description }}</slot>
		</span>

		<template v-if='slots.rightSection' #rightSection>
			<slot name='rightSection' :opened />
		</template>
	</Button>

	<Collapse
		v-if='slots.children'
		v-model:open='opened'
		:keep-mounted
		:class='classes?.collapse'
		:classes='{ content: [$style.children, classes?.children] }'
		:style='{ "--nl-offset": getSpacing(childrenOffset) }'
	>
		<slot name='children' :opened='opened' />
	</Collapse>
</template>

<style module>
.root[data-block] {
	height: auto;
	min-height: var(--button-height);
	padding-block: 8px;

	line-height: inherit;
	text-align: start;
}

.root .body {
	display: block;

	white-space: normal;
}

.root[data-no-wrap] .body {
	white-space: nowrap;
}

.label,
.description {
	overflow: hidden;
	display: block;

	text-overflow: ellipsis;
}

.label {
	font-weight: 600;
}

.description {
	font-size: var(--font-size-2sm);
	font-weight: 500;
	color: var(--color-dimmed);

	.root[data-active] & {
		color: inherit;

		opacity: .8;
	}
}

.section {
	transition: transform 150ms ease;

	&.rotated {
		transform: rotate(90deg);
	}
}

.children {
	padding-inline-start: var(--nl-offset, var(--spacing-lg));
}
</style>
