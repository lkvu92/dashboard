"use client"

import { useState, useEffect } from "react"
import { Card as AntCard, Badge, Space } from "antd"
import { CloudOutlined } from "@ant-design/icons"
import TVNoise from "@/components/ui/tv-noise"
import type { WidgetData } from "@/types/dashboard"
import Image from "next/image"

interface WidgetProps {
  widgetData: WidgetData
}

export default function Widget({ widgetData }: WidgetProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "numeric",
      minute: "2-digit",
    })
  }

  const formatDate = (date: Date) => {
    const dayOfWeek = date.toLocaleDateString("en-US", {
      weekday: "long",
    })
    const restOfDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    return { dayOfWeek, restOfDate }
  }

  const dateInfo = formatDate(currentTime)

  return (
    <AntCard
      className="w-full aspect-[2] relative overflow-hidden"
      style={{
        borderColor: "rgba(147, 51, 234, 0.2)",
        backgroundColor: "rgba(0, 0, 0, 0.2)",
      }}
    >
      <TVNoise opacity={0.3} intensity={0.2} speed={40} />
      <div className="flex-1 flex flex-col justify-between text-sm font-medium uppercase relative z-20 p-4">
        <div className="flex justify-between items-center">
          <span className="opacity-50">{dateInfo.dayOfWeek}</span>
          <span className="text-xs">{dateInfo.restOfDate}</span>
        </div>

        <div className="text-center">
          <div className="text-5xl font-display" suppressHydrationWarning>
            {formatTime(currentTime)}
          </div>
        </div>

        <div className="flex justify-between items-center gap-2">
          <Space size="small" className="opacity-50 text-xs">
            <CloudOutlined />
            <span>{widgetData.weather}</span>
          </Space>

          <Space size="small" className="text-xs">
            <span>{widgetData.location}</span>
            <Badge color="purple" text={widgetData.timezone} />
          </Space>
        </div>

        <div className="absolute inset-0 -z-[1]">
          <Image
            src="/assets/pc_blueprint.gif"
            alt="Heavenly realm"
            width={250}
            height={250}
            className="size-full object-contain"
          />
        </div>
      </div>
    </AntCard>
  )
}
