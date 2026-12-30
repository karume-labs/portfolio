"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--success-bg": "color-mix(in oklab, var(--brand) 12%, var(--popover))",
          "--success-border": "color-mix(in oklab, var(--brand) 45%, var(--border))",
          "--success-text": "var(--brand)",
          "--info-bg": "color-mix(in oklab, var(--brand) 12%, var(--popover))",
          "--info-border": "color-mix(in oklab, var(--brand) 45%, var(--border))",
          "--info-text": "var(--brand)",
          "--warning-bg": "color-mix(in oklab, var(--chart-4) 16%, var(--popover))",
          "--warning-border": "color-mix(in oklab, var(--chart-4) 55%, var(--border))",
          "--warning-text": "var(--foreground)",
          "--error-bg": "color-mix(in oklab, var(--destructive) 12%, var(--popover))",
          "--error-border": "color-mix(in oklab, var(--destructive) 55%, var(--border))",
          "--error-text": "var(--destructive)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
