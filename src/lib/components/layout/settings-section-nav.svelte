<script lang="ts">
	import { tick } from "svelte"

	import { cn } from "#lib/components/ui/utils.ts"
	import { resolve } from "$app/paths"
	import { page } from "$app/state"

	import { settingsSectionLinks, type SettingsSectionSegment } from "./settings-section-nav.ts"

	let { showBilling = false }: { showBilling?: boolean } = $props()

	const links = $derived(settingsSectionLinks(showBilling))

	const profilePath = resolve("/(app)/settings/profile")
	const securityPath = resolve("/(app)/settings/security")
	const billingPath = resolve("/(app)/settings/billing")

	let nav = $state<HTMLElement | null>(null)
	const linkRefs: Partial<Record<SettingsSectionSegment, HTMLElement>> = {}
	let underline = $state({ left: 0, width: 0 })

	const activeSegment = $derived.by((): SettingsSectionSegment | null => {
		const pathname = page.url.pathname
		if (pathname === profilePath || pathname.endsWith("/settings/profile")) return "profile"
		if (pathname === securityPath || pathname.endsWith("/settings/security")) return "security"
		if (pathname === billingPath || pathname.endsWith("/settings/billing")) return "billing"
		return null
	})

	async function syncUnderline(segment: SettingsSectionSegment | null = activeSegment) {
		await tick()
		if (!segment || !nav) return
		const link = linkRefs[segment]
		if (!link) return
		underline = { left: link.offsetLeft, width: link.offsetWidth }
	}

	$effect(() => {
		void syncUnderline(activeSegment)
	})

	$effect(() => {
		const navEl = nav
		if (!navEl) return
		const observer = new ResizeObserver(() => {
			syncUnderline()
		})
		observer.observe(navEl)
		return () => observer.disconnect()
	})

	function registerTab(node: HTMLElement, segment: SettingsSectionSegment) {
		linkRefs[segment] = node
		syncUnderline()
		return {
			destroy() {
				delete linkRefs[segment]
			},
		}
	}
</script>

<nav
	bind:this={nav}
	class="relative mb-6 flex gap-6 border-b border-border"
	aria-label="Settings sections"
>
	<span
		aria-hidden="true"
		data-settings-tab-indicator=""
		class="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-foreground transition-[transform,width] duration-200 ease-out motion-reduce:transition-none"
		style:width="{underline.width}px"
		style:transform="translateX({underline.left}px)"
	></span>
	{#each links as link (link.href)}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- href is resolve() above -->
		<a
			href={link.href}
			use:registerTab={link.segment}
			class={cn(
				"pb-3 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
				activeSegment === link.segment
					? "font-semibold text-foreground"
					: "text-muted-foreground hover:text-foreground",
			)}
			aria-current={activeSegment === link.segment ? "page" : undefined}
		>
			{link.label}
		</a>
	{/each}
</nav>
