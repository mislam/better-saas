<script lang="ts">
	import type { Snippet } from "svelte"
	import type { HTMLAttributes } from "svelte/elements"

	import { cn } from "#lib/components/ui/utils.js"

	type Variant = "display" | "heading" | "lead" | "body" | "small" | "footnote" | "eyebrow"

	let {
		variant = "body",
		class: className,
		children,
		...rest
	}: HTMLAttributes<HTMLElement> & {
		variant?: Variant
		children: Snippet
	} = $props()

	const styles: Record<Variant, string> = {
		display: "text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl lg:text-6xl",
		heading: "text-3xl font-semibold tracking-tight md:text-4xl",
		lead: "text-lg leading-relaxed text-muted-foreground",
		body: "text-base leading-normal",
		small: "text-sm text-muted-foreground",
		footnote: "text-[0.6875rem] leading-snug text-muted-foreground",
		eyebrow: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
	}

	const tag = $derived(variant === "display" ? "h1" : variant === "heading" ? "h2" : "p")
</script>

<svelte:element this={tag} class={cn(styles[variant], className)} {...rest}>
	{@render children()}
</svelte:element>
