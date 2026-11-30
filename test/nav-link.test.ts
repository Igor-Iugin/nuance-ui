import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it, vi } from 'vitest'

import NavLink from '../src/runtime/components/nav-link/nav-link.vue'


it('tracks the route unless active is explicitly set', async () => {
	const wrapper = await mountSuspended(NavLink, {
		route: '/button',
		props: { to: '/button', label: 'Buttons' },
	})
	const link = wrapper.get('a')
	expect(link.attributes('aria-current')).toBe('page')
	await wrapper.setProps({ active: false })
	expect(link.attributes('aria-current')).toBeUndefined()
	expect(link.attributes('data-variant')).toBe('subtle')
	await wrapper.setProps({ active: null, to: '/menu' })
	expect(link.attributes('href')).toBe('/menu')
	expect(link.attributes('aria-current')).toBeUndefined()
	await wrapper.setProps({ active: true, variant: 'light' })
	expect(link.attributes('data-variant')).toBe('light')
})

it('toggles nested links by click and Space, and ignores both when disabled', async () => {
	const onClick = vi.fn()
	const wrapper = await mountSuspended(NavLink, {
		props: { to: '/menu', onClick },
		slots: { children: 'Nested link' },
	})
	const link = wrapper.get('a')
	const click = new MouseEvent('click', { cancelable: true })
	link.element.dispatchEvent(click)
	expect(click.defaultPrevented).toBe(true)
	await wrapper.vm.$nextTick()
	expect(link.attributes('aria-expanded')).toBe('true')
	await link.trigger('keydown', { key: ' ' })
	expect(link.attributes('aria-expanded')).toBe('false')
	await wrapper.setProps({ disabled: true })
	await link.trigger('click')
	await link.trigger('keydown', { key: ' ' })
	expect(link.attributes('aria-expanded')).toBe('false')
	expect(onClick).toHaveBeenCalledTimes(1)
})
