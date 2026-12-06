<script lang="ts">
	import type { Snippet } from "svelte"
	import type { HTMLAttributes } from "svelte/elements"

	import { cn } from "#lib/components/ui/utils.js"

	import SiteContainer from "./site-container.svelte"

	type Variant = "default" | "muted" | "brand"
	type Pad = "section" | "hero"

	let {
		variant = "default",
		pad = "section",
		class: className,
		children,
		...rest
	}: HTMLAttributes<HTMLElement> & {
		variant?: Variant
		pad?: Pad
		children: Snippet
	} = $props()

	const surface: Record<Variant, string> = {
		default: "",
		muted: "bg-surface-muted",
		brand: "bg-surface-brand",
	}

	const padding: Record<Pad, string> = {
		section: "py-16 md:py-20 lg:py-24",
		hero: "pt-8 pb-16 md:pt-12 md:pb-20",
	}
</script>

<section class={cn(surface[variant], padding[pad], className)} {...rest}>
	<SiteContainer>
		{@render children()}
	</SiteContainer>
</section>
