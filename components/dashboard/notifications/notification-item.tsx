"use client"

import type React from "react"
import { Badge, Button } from "antd"
import { DeleteOutlined } from "@ant-design/icons"
import { cn } from "@/lib/utils"
import type { Notification } from "@/types/dashboard"

interface NotificationItemProps {
  notification: Notification
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
}

export default function NotificationItem({ notification, onMarkAsRead, onDelete }: NotificationItemProps) {
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)

    if (minutes < 60) {
      return `${minutes}m ago`
    } else if (hours < 24) {
      return `${hours}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  const getTypeColor = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return "green"
      case "warning":
        return "gold"
      case "error":
        return "red"
      default:
        return "blue"
    }
  }

  const getPriorityBadge = (priority: Notification["priority"]) => {
    const colorMap = {
      high: "red",
      medium: "orange",
      low: "blue",
    }
    return <Badge color={colorMap[priority]} text={priority.toUpperCase()} />
  }

  const handleNotificationClick = () => {
    if (!notification.read) {
      onMarkAsRead(notification.id)
    }
  }

  const handleClearClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(notification.id)
  }

  return (
    <div
      className={cn(
        "group p-3 rounded-lg border transition-all duration-200 cursor-pointer hover:bg-opacity-80",
        notification.read ? "bg-background/50 border-border/30" : "bg-purple-500/10 border-purple-500/30",
      )}
      onClick={handleNotificationClick}
    >
      <div className="flex items-start gap-3">
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            marginTop: "8px",
            backgroundColor: notification.read ? "#666" : "#9333ea",
            flexShrink: 0,
          }}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <h4 className={cn("text-sm font-medium truncate", !notification.read && "font-semibold")}>
                    {notification.title}
                  </h4>
                  {getPriorityBadge(notification.priority)}
                </div>
                <Button
                  type="text"
                  size="small"
                  icon={<DeleteOutlined />}
                  onClick={handleClearClick}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                />
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">{notification.message}</p>
              <div className="mt-2">
                <span className="text-xs text-muted-foreground">{formatTimestamp(notification.timestamp)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
