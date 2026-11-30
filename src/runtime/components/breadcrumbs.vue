<script setup lang='ts'>
import type { NuanceColor, NuanceSpacing } from '@nui/types'
import type { MaybeRef } from 'vue'

import { useConfig } from '@nui/composables'
import { getSpacing } from '@nui/utils'
import { computed, unref } from 'vue'

import type { BoxProps } from './box/box.vue'
import type { ButtonProps, ButtonVariant } from './button/button.vue'
import type { LinkProps } from './link'

import Box from './box/box.vue'
import Button from './button/button.vue'


export interface BreadcrumbsItem extends Omit<LinkProps, 'mod'> {
	/** Marks item as active */
	active?: boolean
	/** Item label */
	label: string
	/** Icon displayed before the label */
	icon?: string
	/** Additional class applied to the item */
	class?: string
	/** Named slot used to render the item */
	slot?: string
}

export interface BreadcrumbsProps extends BoxProps {
	/** Items array */
	items?: MaybeRef<BreadcrumbsItem[]>

	/** Separator icon between items. Defaults to the configured `chevronRight` icon. */
	separator?: string

	/** Spacing token  @default `'2xs'` */
	spacing?: NuanceSpacing

	/**
	 * Visual variant
	 * @default `'subtle'`
	 */
	variant?: ButtonVariant

	/**
	 * Color from theme
	 * @default `'primary'`
	 */
	color?: NuanceColor

	/**
	 * Component size
	 * @default `'sm'`
	 */
	size?: ButtonProps['size']
}

const {
	is = 'ol',
	mod,
	spacing,
	separator: _separator,
	color = 'primary',
	variant = 'subtle',
	size = 'sm',
	items,
	...rest
} = defineProps<BreadcrumbsProps>()

defineEmits<{
	click: [item: BreadcrumbsItem]
}>()

const { icons } = useConfig()
const separator = computed(() => _separator ?? icons.chevronRight)

const style = computed(() => ({
	'--bc-spacing': getSpacing(spacing),
}))

const breadcrumbs = computed(() => unref(items) ?? [])
</script>

<template>
	<Box
		:is
		v-bind='rest'
		:mod
		:style
		:class='$style.root'
		aria-label='breadcrumb'
	>
		<template v-for='(item, ix) in breadcrumbs' :key='item.to?.toString()'>
			<li :class='$style.breadcrumb' role='presentation' aria-hidden='true'>
				<slot
					:name='item.slot ?? "item"'
					:item='item'
					:ix='ix'
					:active='item.active ?? (ix === breadcrumbs!.length - 1)'
				>
					<Button
						:size
						:variant
						:class='$style.item'
						:icon='item?.icon'
						:active='item.active ?? (ix === breadcrumbs!.length - 1)'
						:mod='{
							active: item.active ?? (ix === breadcrumbs!.length - 1),
						}'
						:color='
							item.active ?? (ix === breadcrumbs!.length - 1)
								? color
								: "gray"'
						icon-size='1.2em'
						@click.stop.prevent='$emit("click", item)'
					>
						{{ item.label }}
					</Button>
				</slot>
			</li>
			<li
				v-if='ix < breadcrumbs.length - 1'
				role='presentation'
				aria-hidden='true'
				:class='$style.separator'
			>
				<slot name='separator'>
					<Icon :name='separator' />
				</slot>
			</li>
		</template>
	</Box>
</template>

<style module>
.root {
	--bc-spacing: var(--spacing-2xs);

	display: flex;
	flex-wrap: wrap;
	gap: var(--bc-spacing);
	align-items: center;
}

.breadcrumb {
	line-height: 1;

	color: var(--color-text);
	white-space: nowrap;
	-webkit-tap-highlight-color: transparent;

}

.item {
	display: flex;
	gap: .25rem;
	align-items: center;

	font-weight: 600;
	text-transform: capitalize;
}

.separator {
	display: flex;
	align-items: center;
	justify-content: center;

	line-height: 1;

	@mixin where-light {
		color: var(--color-gray-7);
	}

	@mixin where-dark {
		color: var(--color-dark-2);
	}
}
</style>
