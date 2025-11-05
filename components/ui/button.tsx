import { Button as AntButton } from "antd"
import type { ButtonProps as AntButtonProps } from "antd"
import React from "react"

interface ButtonProps extends AntButtonProps {
  variant?: "default" | "secondary" | "destructive" | "outline" | "ghost"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ variant = "default", ...props }, ref) => {
  const variantMap = {
    default: { type: "primary" as const },
    secondary: { type: "default" as const },
    destructive: { danger: true },
    outline: { variant: "outlined" as const },
    ghost: { type: "text" as const },
  }

  return <AntButton ref={ref} {...variantMap[variant]} {...props} />
})
Button.displayName = "Button"
