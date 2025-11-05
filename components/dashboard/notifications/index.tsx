"use client"

import { useState } from "react"
import { Card as AntCard, Badge, Button, Empty, Space } from "antd"
import { ClearOutlined } from "@ant-design/icons"
import NotificationItem from "./notification-item"
import type { Notification } from "@/types/dashboard"
import { AnimatePresence, motion } from "framer-motion"

interface NotificationsProps {
  initialNotifications: Notification[]
}

export default function Notifications({ initialNotifications }: NotificationsProps) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [showAll, setShowAll] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length
  const displayedNotifications = showAll ? notifications : notifications.slice(0, 3)

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  return (
    <AntCard
      title={
        <Space>
          {unreadCount > 0 && <Badge count={unreadCount} color="#9333ea" />}
          <span className="uppercase font-bold text-sm">Sect Messages</span>
        </Space>
      }
      extra={
        notifications.length > 0 && (
          <Button type="text" size="small" icon={<ClearOutlined />} onClick={clearAll} className="uppercase text-xs">
            Clear
          </Button>
        )
      }
    >
      <div className="space-y-2 max-h-96 overflow-y-auto">
        <AnimatePresence initial={false} mode="popLayout">
          {displayedNotifications.length === 0 && !showAll ? (
            <Empty description="No messages" style={{ marginTop: "2rem" }} />
          ) : (
            displayedNotifications.map((notification) => (
              <motion.div
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                key={notification.id}
              >
                <NotificationItem notification={notification} onMarkAsRead={markAsRead} onDelete={deleteNotification} />
              </motion.div>
            ))
          )}

          {notifications.length > 3 && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="w-full pt-2"
            >
              <Button type="text" block onClick={() => setShowAll(!showAll)} className="uppercase text-xs">
                {showAll ? "Show Less" : `Show All (${notifications.length})`}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AntCard>
  )
}
