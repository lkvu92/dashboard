"use client"

import { Badge, Card, Row, Col, Statistic } from "antd"
import DashboardCard from "@/components/dashboard/card"
import type { SecurityStatus as SecurityStatusType } from "@/types/dashboard"
import Image from "next/image"
import { SafetyOutlined, WarningOutlined, CheckCircleOutlined } from "@ant-design/icons"

interface SecurityStatusItemProps {
  title: string
  value: string
  status: string
  variant?: "success" | "warning" | "destructive"
}

function SecurityStatusItem({ title, value, status, variant = "success" }: SecurityStatusItemProps) {
  const getColor = () => {
    if (variant === "success") return "#22c55e"
    if (variant === "warning") return "#eab308"
    return "#ef4444"
  }

  const getIcon = () => {
    if (variant === "success") return <CheckCircleOutlined />
    if (variant === "warning") return <WarningOutlined />
    return <SafetyOutlined />
  }

  return (
    <Card
      style={{
        borderColor: getColor() + "40",
        backgroundColor: getColor() + "10",
        height: "100%"
      }}
      bodyStyle={{ padding: "12px", height: "100%" }}
      className="text-center flex flex-col justify-center"
    >
      <div style={{ color: getColor() }} className="mb-2">
        {getIcon()}
      </div>
      <Statistic
        title={title}
        value={value}
        suffix={status}
        valueStyle={{ color: getColor(), fontSize: "1.0rem", fontWeight: "bold" }}
      />
    </Card>
  )
}

interface SecurityStatusProps {
  statuses: SecurityStatusType[]
}

export default function SecurityStatus({ statuses }: SecurityStatusProps) {
  return (
    <DashboardCard title="HEAVENLY PROTECTIONS" addon={<Badge color="green" text="ONLINE" />}>
      <div className="flex flex-col overflow-hidden">
        <div className="w-full pointer-events-none flex items-center justify-center">
          <Image
            src="/assets/bot_greenprint.gif"
            alt="Heavenly Protection"
            width={200}
            height={200}
            quality={90}
            className="object-contain opacity-80 md:opacity-100"
          />
        </div>
        <Row gutter={[16, 16]} className="mb-4">
          {statuses.map((item, index) => (
            <Col key={index} xs={24} sm={12} lg={8}>
              <SecurityStatusItem
                title={item.title}
                value={item.value}
                status={item.status}
                variant={item.variant as "success" | "warning" | "destructive"}
              />
            </Col>
          ))}
        </Row>
      </div>
    </DashboardCard>
  )
}
