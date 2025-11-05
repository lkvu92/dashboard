"use client"

import * as React from "react"
import { XAxis, YAxis, CartesianGrid, Area, AreaChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Tabs, Space } from "antd"
import mockDataJson from "@/mock.json"
import type { ChartDataPoint, MockData, TimePeriod } from "@/types/dashboard"
import { LineChartOutlined } from "@ant-design/icons"

const mockData = mockDataJson as MockData

const chartConfig = {
  cultivation: {
    label: "Spiritual Cultivation",
    color: "#9333ea",
  },
  demons: {
    label: "Demons Slain",
    color: "#ef4444",
  },
  treasures: {
    label: "Treasures Acquired",
    color: "#eab308",
  },
} satisfies ChartConfig

export default function DashboardChart() {
  const [activeTab, setActiveTab] = React.useState<TimePeriod>("week")

  const handleTabChange = (value: string) => {
    if (value === "week" || value === "month" || value === "year") {
      setActiveTab(value as TimePeriod)
    }
  }

  const formatYAxisValue = (value: number) => {
    if (value === 0) {
      return ""
    }
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(0)}M`
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}K`
    }
    return value.toString()
  }

  const renderChart = (data: ChartDataPoint[]) => {
    return (
      <div className="bg-accent rounded-lg p-3">
        <ChartContainer className="md:aspect-[3/1] w-full" config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{
              left: -12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <defs>
              <linearGradient id="fillCultivation" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartConfig.cultivation.color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={chartConfig.cultivation.color} stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillDemons" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartConfig.demons.color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={chartConfig.demons.color} stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillTreasures" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartConfig.treasures.color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={chartConfig.treasures.color} stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid
              horizontal={false}
              strokeDasharray="8 8"
              strokeWidth={2}
              stroke="var(--muted-foreground)"
              opacity={0.3}
            />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={12}
              strokeWidth={1.5}
              className="uppercase text-sm fill-muted-foreground"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={0}
              tickCount={6}
              className="text-sm fill-muted-foreground"
              tickFormatter={formatYAxisValue}
              domain={[0, "dataMax"]}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" className="min-w-[200px] px-4 py-3" />}
            />
            <Area
              dataKey="cultivation"
              type="linear"
              fill="url(#fillCultivation)"
              fillOpacity={0.4}
              stroke={chartConfig.cultivation.color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Area
              dataKey="demons"
              type="linear"
              fill="url(#fillDemons)"
              fillOpacity={0.4}
              stroke={chartConfig.demons.color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Area
              dataKey="treasures"
              type="linear"
              fill="url(#fillTreasures)"
              fillOpacity={0.4}
              stroke={chartConfig.treasures.color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ChartContainer>
      </div>
    )
  }

  const tabItems = [
    {
      key: "week",
      label: "WEEKLY",
      children: renderChart(mockData.chartData.week),
    },
    {
      key: "month",
      label: "MONTHLY",
      children: renderChart(mockData.chartData.month),
    },
    {
      key: "year",
      label: "YEARLY",
      children: renderChart(mockData.chartData.year),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <Space size="small">
          <LineChartOutlined className="text-purple-500" />
          <span className="text-sm font-bold">CULTIVATION PROGRESS</span>
        </Space>
        <Space size="small">
          {Object.entries(chartConfig).map(([key, value]) => (
            <ChartLegend key={key} label={value.label} color={value.color} />
          ))}
        </Space>
      </div>
      <Tabs activeKey={activeTab} onChange={handleTabChange} items={tabItems} tabBarStyle={{ marginBottom: 0 }} />
    </div>
  )
}

export const ChartLegend = ({
  label,
  color,
}: {
  label: string
  color: string
}) => {
  return (
    <div className="flex items-center gap-2 uppercase text-xs">
      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-muted-foreground">{label}</span>
    </div>
  )
}
