<script lang="ts">
	import SiteContainer from "./site-container.svelte"

	type Link = { href: string; label: string }

	let {
		brand,
		columns,
	}: {
		brand: string
		columns: { title: string; links: Link[] }[]
	} = $props()
</script>

<footer class="border-t border-border bg-background">
	<SiteContainer>
		<div class="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
			<p class="text-sm text-muted-foreground">{brand}</p>
			{#each columns as column (column.title)}
				<div class="flex flex-col gap-3">
					<p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
						{column.title}
					</p>
					<ul class="flex flex-col gap-2">
						{#each column.links as link (`${link.label}-${link.href}`)}
							<li>
								<!-- eslint-disable svelte/no-navigation-without-resolve -- caller passes resolve() or a hash -->
								<a href={link.href} class="text-sm text-foreground hover:underline">{link.label}</a>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</SiteContainer>
</footer>
