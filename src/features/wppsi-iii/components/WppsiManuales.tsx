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
              src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D1299198076831006&f=1&nofb=1&ipt=56835b72c67b1b6ada481cfb715d54b748f30e25d3245a61a4ecd4126d715e9e&ipo=images"
              className="h-33 object-cover saturate-110 rounded-sm"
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
