"use client"

import type React from "react"
import { cloneElement, createContext, isValidElement, useContext, useState } from "react"
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons"

import { cn } from "@/lib/utils"

interface SidebarContextType {
  open: boolean
  setOpen: (open: boolean) => void
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) throw new Error("useSidebar must be used within Sidebar")
  return context
}

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function Sidebar({ children, className, ...props }: SidebarProps) {
  const [open, setOpen] = useState(true)

  return (
    <SidebarContext.Provider value={{ open, setOpen }}>
      <div className={cn("sidebar-wrapper", className)} {...props}>
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

export function SidebarHeader({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("sidebar-header", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarContent({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("sidebar-content", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarFooter({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("sidebar-footer", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarGroup({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("sidebar-group", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarGroupLabel({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("sidebar-group-label", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarGroupContent({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("sidebar-group-content", className)} {...props}>
      {children}
    </div>
  )
}

export function SidebarMenu({ children, className, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul className={cn("sidebar-menu", className)} {...props}>
      {children}
    </ul>
  )
}

export function SidebarMenuItem({ children, className, ...props }: React.HTMLAttributes<HTMLLIElement>) {
  return (
    <li className={cn("sidebar-menu-item", className)} {...props}>
      {children}
    </li>
  )
}

interface SidebarMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean
  asChild?: boolean
}

export function SidebarMenuButton({
  isActive,
  asChild,
  children,
  className,
  type,
  ...rest
}: SidebarMenuButtonProps) {
  const classes = cn(
    "sidebar-menu-button inline-flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-sidebar-foreground/80 transition-all duration-200 hover:-translate-y-[1px] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/10 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    isActive && "bg-sidebar-primary text-sidebar-primary-foreground shadow-[0_12px_30px_-15px_rgba(99,102,241,0.75)]",
    className
  )

  if (asChild && isValidElement(children)) {
    return cloneElement(children, {
      ...rest,
      className: cn(classes, (children.props as { className?: string }).className),
    })
  }

  return (
    <button type={type ?? "button"} className={classes} {...rest}>
      {children}
    </button>
  )
}

export function SidebarMenuBadge({ children, className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn("sidebar-menu-badge", className)} {...props}>
      {children}
    </span>
  )
}

export function SidebarRail({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("sidebar-rail", className)} {...props} />
}

export function SidebarTrigger({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen } = useSidebar()

  return (
    <button className={cn("sidebar-trigger", className)} onClick={() => setOpen(!open)} {...props}>
      {open ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
    </button>
  )
}

export { Sidebar as SidebarProvider }
