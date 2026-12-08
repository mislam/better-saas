export type ToastVariant = "success" | "error" | "info"

export type ToastRecord = {
	id: string
	message: string
	variant: ToastVariant
}

let toasts = $state<ToastRecord[]>([])

export const toastList = {
	get current(): readonly ToastRecord[] {
		return toasts
	},
}

export function pushToast(input: { message: string; variant?: ToastVariant }): string {
	const id = crypto.randomUUID()
	toasts = [...toasts, { id, message: input.message, variant: input.variant ?? "success" }]
	return id
}

export function dismissToast(id: string): void {
	toasts = toasts.filter((toast) => toast.id !== id)
}
