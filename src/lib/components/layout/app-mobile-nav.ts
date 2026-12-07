import { getContext, setContext } from "svelte"

const key = Symbol("app-mobile-nav")

export function setOpenMobileNav(open: () => void): void {
	setContext(key, open)
}

export function getOpenMobileNav(): () => void {
	return getContext(key)
}
