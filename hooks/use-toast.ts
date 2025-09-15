// Notifications disabled: provide no-op implementations to keep imports working
export type NoopToastOptions = {
  title?: unknown
  description?: unknown
}

type NoopToastHandle = { id: string; dismiss: () => void; update: () => void }

export function useToast() {
  const handle: NoopToastHandle = { id: "noop", dismiss: () => {}, update: () => {} }
  return {
    toasts: [] as any[],
    toast: (_opts?: NoopToastOptions) => handle,
    dismiss: (_id?: string) => {},
  }
}

export function toast(_opts?: NoopToastOptions): NoopToastHandle {
  return { id: "noop", dismiss: () => {}, update: () => {} }
}
