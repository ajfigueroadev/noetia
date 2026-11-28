import * as React from "react"

import { cn } from "cn"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn("flex flex-col rounded-md border border-muted bg-secondary", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col w-full gap-3 p-3", className)}
      {...props}
    />
  )
}

type CardMetaProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
}

function CardMeta({ className, title, description, ...props }: CardMetaProps) {
  return (
    <div
      data-slot="card-meta"
      className={cn("flex min-w-0 flex-col gap-1", className)}
      {...props}
    >
      <h3 data-slot="card-title" className="text-sm font-semibold">{title}</h3>
      {description && (
        <p data-slot="card-description" className="text-sm text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}

function CardPanel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-panel"
      className={cn("bg-white rounded-md flex flex-col gap-3 p-3", className)}
      {...props}
    />
  )
}

export { Card, CardContent, CardMeta, CardPanel }
