import type React from "react"

export function Bullet({ className = "", ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={`inline-block w-1.5 h-1.5 rounded-full bg-current ${className}`} {...props} />
}
