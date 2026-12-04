import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"

import { WppsiManualesMocks } from "@/features/wppsi-iii/manuales.mocks"

import { Card, CardContent, CardMeta, CardPanel } from "@/components/Card"
import { RoundArrowRightIcon, ClockCircleIcon, AccessibilityIcon } from "@solar-icons/react/bold-duotone"

export function WppsiManuales() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-3">
      {WppsiManualesMocks.map((manual, index) => (
        <Card key={manual.nombre} defaultOpen={index == 0 && true}>
          <CardContent className="flex flex-row items-start gap-3">
            <img
              inert={true}
              src={manual.imagen ?? undefined}
              className="h-33 w-22 object-cover rounded-sm"
            />

            <section className="flex flex-col gap-3">
              {/* Titulo y descripción */}
              <CardMeta title={manual.nombre} description={manual.descripcion} />

              {/* Grid de información metadata */}
              <dl className="grid grid-cols-1 sm:grid-cols-2">
                <div className="space-y-2">
                  <dt className="text-xs text-muted-foreground">Edades de aplicación</dt>
                  {manual.edades.map((edad) => (
                    <dd key={edad} className="flex items-center gap-2 text-xs font-medium">
                      <AccessibilityIcon className="size-4" /> {edad}
                    </dd>
                  ))}
                </div>
                <div className="space-y-2">
                  <dt className="text-xs text-muted-foreground">Duración aproximada</dt>
                  <dd className="inline-flex gap-2 items-center text-xs font-medium">
                    <ClockCircleIcon className="size-4" />
                    {manual.duracion}
                  </dd>
                </div>
              </dl>
            </section>
          </CardContent>

          <CardPanel>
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
            <Link to="/wppsi-iii/prueba" className="ml-auto">
              <Button variant={'default'}>
                <RoundArrowRightIcon />
                Aplicar
              </Button>
            </Link>
          </CardPanel>
        </Card>
      ))}
    </section>
  )
}
