'use client'

import * as React from 'react'
import { Divider } from 'antd'
import type { DividerProps } from 'antd'

import { cn } from '@/lib/utils'

type SeparatorOrientation = 'horizontal' | 'vertical'

type SeparatorProps = Omit<DividerProps, 'type' | 'orientation'> & {
  orientation?: SeparatorOrientation
  decorative?: boolean
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  (
    { className, orientation = 'horizontal', decorative = true, ...props },
    ref,
  ) => {
    const dividerType: DividerProps['type'] =
      orientation === 'vertical' ? 'vertical' : 'horizontal'

    return (
      <Divider
        data-slot="separator"
        ref={ref}
        type={dividerType}
        role={decorative ? 'presentation' : 'separator'}
        className={cn(
          'shrink-0 !my-0',
          orientation === 'vertical'
            ? 'mx-0 inline-flex h-full self-stretch'
            : 'w-full',
          className,
        )}
        {...props}
      />
    )
  },
)
Separator.displayName = 'Separator'

export { Separator }
