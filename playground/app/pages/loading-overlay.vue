<script setup lang='ts'>
const stages = [
	{
		description: 'Fetching activity',
		tips: 'Collecting data for the last 7 days',
		loader: 'dots',
		progress: 25,
	},
	{
		description: 'Calculating totals',
		tips: 'Grouping activity by day',
		loader: 'bars',
		progress: 60,
	},
	{
		description: 'Preparing report',
		tips: 'Formatting the summary',
		loader: 'oval',
		progress: 90,
	},
] as const

const examples = [
	{ title: 'Text props', slots: false },
	{ title: 'Named slots', slots: true },
]

const visible = ref(true)
const stageIndex = ref(0)
const stage = computed(() => stages[stageIndex.value]!)

function nextStage() {
	stageIndex.value = (stageIndex.value + 1) % stages.length
}
</script>

<template>
	<NStack gap='lg' p='lg'>
		<NTitle order='1'>
			LoadingOverlay
		</NTitle>

		<NGroup gap='xs' wrap='wrap'>
			<NButton @click='visible = !visible'>
				{{ visible ? 'Hide overlays' : 'Show overlays' }}
			</NButton>
			<NButton variant='default' :disabled='!visible' @click='nextStage'>
				Next loading stage
			</NButton>
		</NGroup>

		<div :class='$style.examples'>
			<NStack is='section' v-for='example in examples' :key='example.title' gap='xs'>
				<NTitle order='2' size='lg'>
					{{ example.title }}
				</NTitle>
				<NPaper :class='$style.preview' pos='relative' p='lg' with-border>
					<NStack gap='sm'>
						<NTitle order='3' size='md'>
							Weekly activity
						</NTitle>
						<NText size='sm' c='dimmed'>
							Last 7 days
						</NText>
						<NText>248 visits</NText>
						<NText>36 signups</NText>
					</NStack>

					<NLoadingOverlay
						:visible
						:description='stage.description'
						:tips='stage.tips'
						:loader-props='{ type: stage.loader }'
						:overlay-props='{ blur: 2, radius: "md" }'
						:transition-props='{ duration: 180 }'
					>
						<template v-if='example.slots' #loader>
							<NBadge variant='light' size='lg'>
								{{ stage.progress }}%
							</NBadge>
						</template>
						<template v-if='example.slots' #description>
							<strong>{{ stage.description }}</strong>
						</template>
						<template v-if='example.slots' #tips>
							<em>{{ stage.tips }}</em>
						</template>
					</NLoadingOverlay>
				</NPaper>
			</NStack>
		</div>
	</NStack>
</template>

<style module>
.examples {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
	gap: var(--spacing-md);

	max-width: 46rem;
}

.preview {
	min-height: 11rem;
}
</style>
