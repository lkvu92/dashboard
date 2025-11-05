"use client"

import { Drawer } from "antd"
import type { DrawerProps } from "antd"
import React, { createContext, useContext, useState } from "react"

interface SheetContextType {
  open: boolean
  setOpen: (open: boolean) => void
}

const SheetContext = createContext<SheetContextType | undefined>(undefined)

interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function Sheet({ children }: SheetProps) {
  const [open, setOpen] = useState(false)
  return <SheetContext.Provider value={{ open, setOpen }}>{children}</SheetContext.Provider>
}

interface SheetTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
}

export function SheetTrigger({ onClick, children, asChild, ...props }: SheetTriggerProps) {
  const context = useContext(SheetContext)
  if (!context) throw new Error("SheetTrigger must be used within Sheet")

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    context.setOpen(true)
    onClick?.(e)
  }

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      onClick: handleClick,
    })
  }

  return (
    <button onClick={handleClick} {...props}>
      {children}
    </button>
  )
}

interface SheetContentProps extends DrawerProps {}

export function SheetContent({ children, ...props }: SheetContentProps) {
  const context = useContext(SheetContext)
  if (!context) throw new Error("SheetContent must be used within Sheet")

  return (
    <Drawer onClose={() => context.setOpen(false)} open={context.open} {...props}>
      {children}
    </Drawer>
  )
}

export function SheetHeader({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`sheet-header ${className || ""}`} {...props}>
      {children}
    </div>
  )
}

export function SheetTitle({ children, className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={`sheet-title ${className || ""}`} {...props}>
      {children}
    </h2>
  )
}

export function SheetClose({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const context = useContext(SheetContext)
  return <button className={`sheet-close ${className || ""}`} onClick={() => context?.setOpen(false)} {...props} />
}
