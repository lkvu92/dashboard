"use client"

import type React from "react"
import { Card as AntCard } from "antd"
import { Space } from "antd"

interface DashboardCardProps {
  title: string
  addon?: React.ReactNode
  intent?: "default" | "success"
  children: React.ReactNode
  className?: string
}

export default function DashboardCard({ title, addon, intent = "default", children, className }: DashboardCardProps) {
  const borderColor = intent === "success" ? "rgba(34, 197, 94, 0.3)" : "rgba(147, 51, 234, 0.2)"

  return (
    <AntCard
      className={className}
      style={{
        borderColor: borderColor,
        backgroundColor: "rgba(0, 0, 0, 0.2)",
      }}
      title={
        <Space>
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: intent === "success" ? "#22c55e" : "#9333ea",
            }}
          />
          <span className="uppercase font-bold text-sm">{title}</span>
        </Space>
      }
      extra={addon}
    >
      {children}
    </AntCard>
  )
}
