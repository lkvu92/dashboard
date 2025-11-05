"use client"

import type React from "react"
import NumberFlow from "@number-flow/react"
import { Card, Space, Badge } from "antd"
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons"

interface DashboardStatProps {
  label: string
  value: string
  description?: string
  tag?: string
  icon: React.ElementType
  intent?: "positive" | "negative" | "neutral"
  direction?: "up" | "down"
}

export default function DashboardStat({ label, value, description, icon, tag, intent, direction }: DashboardStatProps) {
  const Icon = icon

  // Extract prefix, numeric value, and suffix from the value string
  const parseValue = (val: string) => {
    // Match pattern: optional prefix + number + optional suffix
    const match = val.match(/^([^\d.-]*)([+-]?\d*\.?\d+)([^\d]*)$/)

    if (match) {
      const [, prefix, numStr, suffix] = match
      return {
        prefix: prefix || "",
        numericValue: Number.parseFloat(numStr),
        suffix: suffix || "",
        isNumeric: !isNaN(Number.parseFloat(numStr)),
      }
    }

    return {
      prefix: "",
      numericValue: 0,
      suffix: val,
      isNumeric: false,
    }
  }

  const getIntentColor = () => {
    if (intent === "positive") return "#22c55e"
    if (intent === "negative") return "#ef4444"
    return "#9ca3af"
  }

  const { prefix, numericValue, suffix, isNumeric } = parseValue(value)

  return (
    <Card className="relative overflow-hidden" style={{ borderColor: getIntentColor() + "40" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase text-foreground">{label}</h3>
        <Icon className="size-4 text-muted-foreground" />
      </div>

      <div className="bg-accent rounded-lg p-4 relative">
        <Space direction="vertical" size="small" style={{ width: "100%" }}>
          <div className="flex items-center gap-2">
            <span className="text-3xl md:text-4xl font-display font-bold">
              {isNumeric ? <NumberFlow value={numericValue} prefix={prefix} suffix={suffix} /> : value}
            </span>
            {tag && <Badge color={getIntentColor()} text={tag} style={{ fontSize: "0.75rem" }} />}
          </div>

          {description && (
            <p className="text-xs md:text-sm font-medium text-muted-foreground tracking-wide">{description}</p>
          )}
        </Space>

        {direction && (
          <div className="absolute top-0 right-0 w-14 h-full pointer-events-none overflow-hidden group flex items-center justify-center">
            <div className="transition-all duration-500 group-hover:scale-105 group-hover:brightness-110">
              {direction === "up" ? (
                <ArrowUpOutlined
                  style={{
                    fontSize: "2rem",
                    color: getIntentColor(),
                    opacity: 0.4,
                  }}
                />
              ) : (
                <ArrowDownOutlined
                  style={{
                    fontSize: "2rem",
                    color: getIntentColor(),
                    opacity: 0.4,
                  }}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
