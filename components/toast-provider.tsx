"use client"

import { Toaster } from "@/components/ui/sonner"

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "rgba(255, 255, 255, 0.95)",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
        },
      }}
    />
  )
}
