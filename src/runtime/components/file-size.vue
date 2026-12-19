<script setup lang='ts'>
import type { FormatBytesOptions } from '@nui/utils'

import { formatBytes } from '@nui/utils'
import { computed } from 'vue'


export interface FileSizeProps extends FormatBytesOptions {
	/** Value in bytes to format, or in bits when `unit="bit"` */
	value?: number
}

const { value, ...options } = defineProps<FileSizeProps>()

const parsed = computed(() => {
	if (typeof value !== 'number' || !Number.isFinite(value))
		return null

	return formatBytes(value, options)
})
</script>

<template>
	{{ parsed }}
</template>
