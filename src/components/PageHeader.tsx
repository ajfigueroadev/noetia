import * as React from "react"

import { cn } from "cn"

type PageHeaderProps = Omit<React.ComponentProps<"header">, "title"> & {
  title: React.ReactNode[]
  description?: React.ReactNode
}

function PageHeader({ className, title, description, ...props }: PageHeaderProps) {
  return (
    <header
      data-slot="page-header"
      className={cn("space-y-1", className)}
      {...props}
    >
      <h1
        data-slot="page-title"
        className="flex items-center gap-1 text-base font-bold"
      >
        {title.map((segment, index) => (
          <span key={index}>
            {segment}
            {index < title.length - 1 && ":"}
          </span>
        ))}
      </h1>
      {description && (
        <p data-slot="page-description" className="text-sm line-clamp-2 text-muted-foreground">
          {description}
        </p>
      )}
    </header>
  )
}

export { PageHeader }
