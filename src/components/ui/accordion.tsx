import * as React from 'react'
import { PlusIcon } from '@phosphor-icons/react'
import { Accordion as AccordionPrimitive } from 'radix-ui'

import { cn } from '#/lib/utils'

function Accordion(props: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item data-slot="accordion-item" className={cn('rounded-2xl border border-line bg-surface', className)} {...props} />
  )
}

function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'flex flex-1 items-center justify-between gap-4 rounded-2xl p-4 text-left title-3 transition-colors hover:bg-raised [&[data-state=open]>svg]:rotate-45',
          className,
        )}
        {...props}
      >
        {children}
        <PlusIcon aria-hidden className="size-4 shrink-0 text-forest transition-transform duration-500" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

// forceMount keeps every answer in the server rendered HTML for search engines.
function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      forceMount
      className="body-3 text-muted data-[state=closed]:hidden data-[state=open]:animate-in data-[state=open]:fade-in-0"
      {...props}
    >
      <div className={cn('px-4 pb-4', className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
