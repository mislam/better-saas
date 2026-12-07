import { cn } from "#lib/components/ui/utils.js"

const row =
	"flex h-8 w-full cursor-pointer items-center gap-2 rounded-lg px-2 text-base text-sidebar-foreground transition-colors outline-none hover:bg-sidebar-accent focus-visible:ring-3 focus-visible:ring-sidebar-ring/50 aria-expanded:bg-sidebar-accent"

/** Classes for every 32px sidebar row: nav links and the user menu trigger. */
export function appSidebarRowClasses({
	active = false,
	class: className,
}: { active?: boolean; class?: string } = {}): string {
	return cn(row, active && "bg-sidebar-accent", className)
}
