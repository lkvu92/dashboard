"use client"

import { Popover as AntPopover } from "antd"
import type { PopoverProps as AntPopoverProps } from "antd"
import type React from "react"
import { createContext, useContext, useState } from "react"

interface PopoverContextType {
  open: boolean
  setOpen: (open: boolean) => void
}

const PopoverContext = createContext<PopoverContextType | undefined>(undefined)

interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function Popover({ children }: PopoverProps) {
  const [open, setOpen] = useState(false)
  return <PopoverContext.Provider value={{ open, setOpen }}>{children}</PopoverContext.Provider>
}

interface PopoverTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean
}

export function PopoverTrigger({ onClick, children, ...props }: PopoverTriggerProps) {
  const context = useContext(PopoverContext)
  if (!context) throw new Error("PopoverTrigger must be used within Popover")

  return (
    <div onClick={() => context.setOpen(!context.open)} {...props}>
      {children}
    </div>
  )
}

interface PopoverContentProps extends AntPopoverProps {
  children: React.ReactNode
}

export function PopoverContent({ children, ...props }: PopoverContentProps) {
  const context = useContext(PopoverContext)
  if (!context) throw new Error("PopoverContent must be used within Popover")

  return <AntPopover content={children} open={context.open} onOpenChange={context.setOpen} {...props} />
}
