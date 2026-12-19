<script lang='ts' setup>
import { NModalsProvider } from '@nui/modals'
import { NNotificationsProvider } from '@nui/notifications'


useHead({
	title: 'Компоненты',
})
</script>

<template>
	<NAppShell
		:class='$style.root'
		hide-aside
		hide-footer
		with-border
		:date-config='{ locale: "ru-RU" }'
	>
		<NAppShellNavbar :class='$style.navbar'>
			<NScrollArea auto-size>
				<NNavLink to='/button' description='test' icon='lucide:house' trailing-icon='lucide:accessibility'>
					Button
				</NNavLink>
				<NNavLink to='/menu'>
					Menu
				</NNavLink>
				<NNavLink to='/badge'>
					Badge
				</NNavLink>
				<NNavLink to='/file'>
					Files
				</NNavLink>
				<NNavLink to='/inputs'>
					Inputs
				</NNavLink>
				<NNavLink to='/alert'>
					Alert
				</NNavLink>
				<NNavLink to='/dates'>
					Dates
				</NNavLink>
				<NNavLink to='/avatar'>
					Avatar
				</NNavLink>
				<NNavLink to='/breadcrumbs'>
					Breadcrumbs
				</NNavLink>
				<NNavLink to='/tree'>
					Tree
				</NNavLink>
				<NNavLink to='/table'>
					Table
				</NNavLink>
				<NNavLink to='/progress'>
					Progress
				</NNavLink>
				<NNavLink to='/loading-overlay'>
					LoadingOverlay
				</NNavLink>
				<NNavLink to='/checkbox'>
					Checkbox
				</NNavLink>
				<NNavLink to='/radio'>
					Radio
				</NNavLink>
				<NNavLink to='/form'>
					Form
				</NNavLink>
				<NNavLink to='/modals'>
					Modals
				</NNavLink>
				<NNavLink to='/segmented-control'>
					Segmented control
				</NNavLink>
				<NNavLink to='/tabs'>
					Tabs
				</NNavLink>
				<NNavLink to='/scroll-area'>
					ScrollArea
				</NNavLink>
				<NNavLink to='/accordion'>
					Accordion
				</NNavLink>
				<NNavLink to='/collapsible'>
					Collapsible
				</NNavLink>
				<NNavLink to='/data-list'>
					Data List
				</NNavLink>
				<NNavLink to='/timeline'>
					Timeline
				</NNavLink>
				<NNavLink to='/notifications'>
					Notifications
				</NNavLink>
			</NScrollArea>
		</NAppShellNavbar>

		<NAppShellHeader :class='$style.header'>
			<NThemeToggle />
		</NAppShellHeader>

		<NAppShellAside>aside</NAppShellAside>
		<NAppShellFooter>footer</NAppShellFooter>

		<NAppShellMain>
			<slot />
		</NAppShellMain>
		<NModalsProvider />
		<NNotificationsProvider />
	</NAppShell>
</template>

<style module>
.root {
	--app-shell-navbar-width: rem(250px);
}

.header {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.navbar {
	gap: var(--spacing-2xs);

	padding: var(--spacing-sm) var(--spacing-xs);
}
</style>
