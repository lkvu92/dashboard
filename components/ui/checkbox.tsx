'use client'

import * as React from 'react'
import { Checkbox as AntCheckbox } from 'antd'
import type { CheckboxProps as AntCheckboxProps } from 'antd'
import type { CheckboxRef } from 'antd/es/checkbox'

import { cn } from '@/lib/utils'

type CheckboxProps = AntCheckboxProps

const Checkbox = React.forwardRef<CheckboxRef, CheckboxProps>(
  ({ className, ...props }, ref) => {
    return (
      <AntCheckbox
        data-slot="checkbox"
        ref={ref}
        className={cn('shrink-0', className)}
        {...props}
      />
    )
  },
)

Checkbox.displayName = 'Checkbox'

export { Checkbox }
