"use client"

import type React from "react"
import { ConfigProvider, theme } from "antd"

export function AntProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: "#9333ea",
          colorSuccess: "#22c55e",
          colorWarning: "#eab308",
          colorError: "#ef4444",
          colorInfo: "#3b82f6",
          borderRadius: 10,
          fontFamily: `'Roboto Mono', monospace`,
        },
        components: {
          Card: {
            boxShadowSecondary: "0 2px 8px rgba(147, 51, 234, 0.1)",
          },
          Table: {
            headerBg: "rgba(147, 51, 234, 0.1)",
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
