import React from "react"

// Notification UI disabled: provide minimal no-op primitives to satisfy imports without rendering anything
export type ToastProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  variant?: string
  className?: string
  children?: React.ReactNode
}

export type ToastActionElement = React.ReactElement | null

export const ToastProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => <>{children}</>
export const ToastViewport: React.FC = () => null
export const Toast: React.FC<ToastProps> = ({ children }) => <>{children}</>
export const ToastTitle: React.FC<{ children?: React.ReactNode }> = ({ children }) => <>{children}</>
export const ToastDescription: React.FC<{ children?: React.ReactNode }> = ({ children }) => <>{children}</>
export const ToastClose: React.FC = () => null
export const ToastAction: React.FC<{ children?: React.ReactNode }> = ({ children }) => <>{children}</>
