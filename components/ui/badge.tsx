import { Tag } from "antd"
import type { TagProps } from "antd"
import React from "react"

export const Badge = React.forwardRef<HTMLSpanElement, TagProps>((props, ref) => <Tag ref={ref} {...props} />)
Badge.displayName = "Badge"
