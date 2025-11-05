"use client"

import { Badge, Table, Avatar, Row, Col } from "antd"
import DashboardCard from "@/components/dashboard/card"
import type { RebelRanking } from "@/types/dashboard"
import { cn } from "@/lib/utils"
import { TrophyOutlined } from "@ant-design/icons"

interface RebelsRankingProps {
  rebels: RebelRanking[]
}

export default function RebelsRanking({ rebels }: RebelsRankingProps) {
  const columns = [
    {
      title: "Rank",
      dataIndex: "id",
      key: "id",
      width: 60,
      render: (id: number, record: RebelRanking) => (
        <div
          className={cn(
            "flex items-center justify-center rounded font-bold",
            record.featured ? "bg-purple-500 text-white h-8 w-8" : "bg-gray-700 text-gray-200 h-6 w-6",
          )}
        >
          {record.featured && <TrophyOutlined />}
          {id}
        </div>
      ),
    },
    {
      title: "Cultivator",
      key: "name",
      render: (_, record: RebelRanking) => (
        <Row align="middle" gutter={12}>
          <Col>
            <Avatar src={record.avatar} size={record.featured ? 48 : 32} icon={<span>{record.name[0]}</span>} />
          </Col>
          <Col>
            <div className="flex flex-col">
              <span className="font-bold text-foreground">{record.name}</span>
              <span className="text-xs text-muted-foreground">{record.handle}</span>
              {record.subtitle && <span className="text-xs italic text-purple-400">{record.subtitle}</span>}
            </div>
          </Col>
        </Row>
      ),
    },
    {
      title: "Power Points",
      dataIndex: "points",
      key: "points",
      render: (points: number) => <Badge color="purple" text={`${points} pts`} />,
    },
  ]

  return (
    <DashboardCard title="IMMORTAL CULTIVATION RANKINGS" addon={<Badge color="gold" text="2 NEW" />}>
      <Table
        dataSource={rebels}
        columns={columns}
        pagination={false}
        rowKey="id"
        size="small"
        style={{ background: "transparent" }}
      />
    </DashboardCard>
  )
}
