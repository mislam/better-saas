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
		display: "text-3xl leading-[1.1] font-semibold tracking-tight md:text-4xl lg:text-5xl",
		heading: "text-2xl font-semibold tracking-tight",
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
