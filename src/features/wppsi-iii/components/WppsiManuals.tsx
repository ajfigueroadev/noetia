import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"

import { manuales } from "@/features/wppsi-iii/manuales.mocks"

import { ArrowRightIcon } from "@solar-icons/react/linear"
import { ClockCircleIcon, AccessibilityIcon } from "@solar-icons/react/bold-duotone"
import { Card, CardContent, CardMeta, CardPanel } from "@/components/Card"

export function WppsiManuals() {
  return (
    <section className="grid grid-cols-1 gap-3">
      {manuales.map((manual) => (
        <Card key={manual.nombre}>
          {/* Contenido de la parte superior */}
          <CardPanel>
            {/* Titulo y descripción */}
            <CardMeta title={manual.nombre} description={manual.descripcion}></CardMeta>

            {/* Grid de información metadata */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-muted pt-3">
              <div className="space-y-2">
                <dt className="text-xs text-muted-foreground">Edad de aplicación</dt>
                <dd className="inline-flex gap-2 items-center text-xs font-medium">
                  <AccessibilityIcon className="size-4" /> {manual.edad}
                </dd>
              </div>
              <div className="space-y-2">
                <dt className="text-xs text-muted-foreground">Duración aproximada</dt>
                <dd className="inline-flex gap-2 items-center text-xs font-medium">
                  <ClockCircleIcon className="size-4" /> {manual.duracion}
                </dd>
              </div>
            </dl>
          </CardPanel>

          {/* Grid de subpruebas principales */}
          <CardContent>
            {manual.subpruebas.filter((grupo) => grupo.tipo === 'Principales').map((grupo) => (
              <section className="flex flex-col gap-2">
                <h4 className="text-xs font-semibold">{grupo.tipo}:</h4>

                <p className="text-xs text-muted-foreground">{grupo.items.map((item) => item).join(", ")}</p>
              </section>
            ))}

            {/* Grid de subpruebas suplementarias */}
            {manual.subpruebas.filter((grupo) => grupo.tipo === 'Suplementarias').map((grupo) => (
              <section className="flex flex-col gap-2">
                <h4 className="text-xs font-semibold">{grupo.tipo}:</h4>

                <p className="text-xs text-muted-foreground">{grupo.items.map((item) => item).join(", ")}</p>
              </section>
            ))}

            {/* Grid de subpruebas opcionales */}
            {manual.subpruebas.filter((grupo) => grupo.tipo === 'Opcionales').map((grupo) => (
              <section className="flex flex-col gap-2">
                <h4 className="text-xs font-semibold">{grupo.tipo}:</h4>

                <p className="text-xs text-muted-foreground">{grupo.items.map((item) => item).join(", ")}</p>
              </section>
            ))}

            {/* Acciones establecidas para la prueba */}
            <Link to="/wpsii-iii/prueba" className="ml-auto">
              <Button variant={'default'}> Aplicar prueba <ArrowRightIcon/> </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
