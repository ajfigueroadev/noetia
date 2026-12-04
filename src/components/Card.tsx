import * as React from "react"

import { cn } from "cn"
import { Button } from "./ui/button"
import { RoundArrowDownIcon, RoundArrowUpIcon } from "@solar-icons/react/bold-duotone"

type CardContextValue = {
  open: boolean
  toggle: () => void
  panelId: string
}

const CardContext = React.createContext<CardContextValue | null>(null)

export function useCard() {
  const context = React.useContext(CardContext)
  if (!context) {
    throw new Error("CardMeta y CardPanel deben usarse dentro de <Card>")
  }
  return context
}

type CardProps = React.ComponentProps<"div"> & {
  defaultOpen?: boolean
}

export function Card({ className, defaultOpen = true, ...props }: CardProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const panelId = React.useId()
  const toggle = () => setOpen((value) => !value)

  return (
    <CardContext.Provider value={{ open, toggle, panelId }}>
      <div
        data-slot="card"
        className={cn("flex flex-col rounded-md border border-muted bg-secondary", className)}
        {...props}
      />
    </CardContext.Provider>
  )
}

export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("flex flex-col w-full gap-3 p-3", className)}
      {...props}
    />
  )
}

type CardMetaProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
}

export function CardMeta({ className, title, description, ...props }: CardMetaProps) {
  const { open, toggle, panelId } = useCard()

  return (
    <div
      data-slot="card-meta"
      className={cn("flex min-w-0 justify-between items-start", className)}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h3 data-slot="card-title" className="text-sm font-medium">{title}</h3>
        {description && (
          <p data-slot="card-description" className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>

      <Button
        variant="muted"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
      >
        {open ? "Ocultar" : "Mostrar"}
        {open ? <RoundArrowUpIcon/> : <RoundArrowDownIcon/>}
      </Button>
    </div>
  )
}

export function CardPanel({ className, ...props }: React.ComponentProps<"div">) {
  const { open, panelId } = useCard()

  return (
    <div
      id={panelId}
      data-slot="card-collapsible"
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,margin-top,opacity] duration-300 ease-in-out motion-reduce:transition-none",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}
    >
      <div className="min-h-0 shadow-xs overflow-hidden">
        <div
          data-slot="card-panel"
          className={cn("bg-white border border-muted rounded-md flex flex-col gap-3 p-3", className)}
          {...props}
        />
      </div>
    </div>
  )
}
