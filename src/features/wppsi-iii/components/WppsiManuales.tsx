import { Link } from "@tanstack/react-router"
import { buttonVariants } from "@/components/ui/button"

import { WppsiManualesMocks } from "@/features/wppsi-iii/manuales.mocks"

import { Card, CardContent, CardMeta, CardPanel } from "@/components/Card"
import { RoundArrowRightIcon, ClockCircleIcon, AccessibilityIcon } from "@solar-icons/react/bold-duotone"

const TIPOS = ["Principales", "Suplementarias", "Opcionales"] as const

// Jerarquía visual: sólido > relleno suave > borde punteado
const CHIP_STYLES: Record<(typeof TIPOS)[number], string> = {
  Principales: "border-transparent bg-foreground text-background",
  Suplementarias: "border-transparent bg-muted text-foreground",
  Opcionales: "border-dashed border-border text-muted-foreground",
}

export function WppsiManuales() {
  return (
    <section className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
      {WppsiManualesMocks.map((manual, index) => (
        <Card key={manual.nombre} defaultOpen={index === 0}>
          <CardContent>
            <CardMeta title={manual.nombre} description={manual.descripcion} />

            {/* Metadata */}
            <dl className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="rounded-lg bg-muted/50 p-3">
                <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                  <AccessibilityIcon className="size-4" aria-hidden />
                  Edades de aplicación
                </dt>

                {manual.edades.map((edad) => (
                  <dd key={edad} className="mt-2 text-xs font-medium">{edad}</dd>
                ))}
              </div>

              <div className="rounded-lg bg-muted/50 p-3">
                <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ClockCircleIcon className="size-4"  />
                  Duración aproximada
                </dt>

                <dd className="mt-2 text-xs font-medium">{manual.duracion}</dd>
              </div>
            </dl>
          </CardContent>

          <CardPanel>
            <div className="flex flex-col divide-y divide-muted">
              {TIPOS.map((tipo) => {
                const items = manual.subpruebas
                  .filter((grupo) => grupo.tipo === tipo)
                  .flatMap((grupo) => grupo.items)

                if (items.length === 0) return null

                return (
                  <section key={tipo} className="space-y-2 py-3 first:pt-0">
                    <header className="flex items-center justify-between">
                      <h4 className="text-xs font-medium">{tipo}</h4>
                      <span className="text-xs text-muted-foreground">{items.length}</span>
                    </header>

                    <ul className="flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <li key={item} className={`rounded-md border px-2 py-1 text-xs ${CHIP_STYLES[tipo]}`}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                )
              })}
            </div>

            <footer className="flex justify-end border-t border-muted pt-3">
              <Link to="/wppsi-iii/prueba" className={buttonVariants()}>
                Aplicar prueba
                <RoundArrowRightIcon className="size-4" />
              </Link>
            </footer>
          </CardPanel>
        </Card>
      ))}
    </section>
  )
}
