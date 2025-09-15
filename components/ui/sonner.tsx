"use client"

import React from "react"

// Sonner notifications disabled; export a no-op Toaster for compatibility
export type ToasterProps = {
  theme?: string
  position?: string
  richColors?: boolean
  closeButton?: boolean
  expand?: boolean
  duration?: number
}

export const Toaster: React.FC<ToasterProps> = () => null
