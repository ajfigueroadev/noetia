import { Fragment } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type WppsiInformacionItem = {
  reactivo: string
  opciones?: string[]
  adicional: boolean;
  puntuacion: number;
}

export const ITEMS_INFORMACION: WppsiInformacionItem[] = [
  { reactivo: "Comer", opciones: ["1", "2", "3", "4", "NS"], adicional: false, puntuacion: 0 },
  { reactivo: "Bañarse", opciones: ["1", "2", "3", "4", "NS"], adicional: false, puntuacion: 0 },
  { reactivo: "Miau", opciones: ["1", "2", "3", "4", "NS"], adicional: false, puntuacion: 0 },
  { reactivo: "Cortar", opciones: ["1", "2", "3", "4", "NS"], adicional: false, puntuacion: 0 },
  { reactivo: "Agua", opciones: ["1", "2", "3", "4", "NS"], adicional: false, puntuacion: 0 },
  { reactivo: "Beber", opciones: ["1", "2", "3", "4", "NS"], adicional: false, puntuacion: 0 },
  { reactivo: "Nariz", adicional: false, puntuacion: 0 },
  { reactivo: "Rodillas", adicional: false, puntuacion: 0 },
  { reactivo: "Orejas", adicional: true, puntuacion: 0 },
  { reactivo: "Edad", adicional: false, puntuacion: 0 },
  { reactivo: "Papel", adicional: false, puntuacion: 0 },
  { reactivo: "Botella", adicional: false, puntuacion: 0 },
  { reactivo: "Escribir", adicional: false, puntuacion: 0 },
  { reactivo: "Pasto", adicional: true, puntuacion: 0 },
  { reactivo: "Animales", adicional: true, puntuacion: 0 },
  { reactivo: "Lluvia", adicional: false, puntuacion: 0 },
  { reactivo: "Brillar", adicional: false, puntuacion: 0 },
  { reactivo: "Da leche", adicional: false, puntuacion: 0 },
  { reactivo: "Patas", adicional: false, puntuacion: 0 },
  { reactivo: "Arcoiris", adicional: false, puntuacion: 0 },
  { reactivo: "Masticar", adicional: false, puntuacion: 0 },
  { reactivo: "Ruedas", adicional: true, puntuacion: 0 },
  { reactivo: "Dedo", adicional: false, puntuacion: 0 },
  { reactivo: "Vegetal", adicional: false, puntuacion: 0 },
  { reactivo: "Sábado", adicional: false, puntuacion: 0 },
  { reactivo: "Zapatos", adicional: false, puntuacion: 0 },
  { reactivo: "Carta", adicional: true, puntuacion: 0 },
  { reactivo: "Pan", adicional: true, puntuacion: 0 },
  { reactivo: "Semana", adicional: true, puntuacion: 0 },
  { reactivo: "Leche", adicional: true, puntuacion: 0 },
  { reactivo: "Estaciones", adicional: true, puntuacion: 0 },
  { reactivo: "Sur", adicional: false, puntuacion: 0 },
  { reactivo: "Sol", adicional: true, puntuacion: 0 },
  { reactivo: "Océano", adicional: false, puntuacion: 0 },
]

export function WppsiInformacion() {
  return (
    <form className="space-y-3 p-3">
      <div className={"grid grid-cols-3 border-b border-muted pb-3 items-center"}>
        <p className="text-xs font-medium text-muted-foreground">Reactivo</p>
        <p className="text-xs font-medium text-muted-foreground">Respuesta</p>
        <p className="text-xs font-medium text-muted-foreground">Puntuación</p>
      </div>

      <div className="grid grid-cols-3 items-center gap-2">
        {ITEMS_INFORMACION.map((item, index) => (
          <Fragment key={index + 1}>
            <p className="text-sm">
              {item.adicional && <span className="text-destructive">*</span>}
              {index}. {item.reactivo}
            </p>

            {item.opciones ? (
              <ToggleGroup className="bg-secondary rounded-md" spacing={1}>
                {item.opciones.map((opcion) => (
                  <ToggleGroupItem key={opcion} value={opcion}>{opcion}</ToggleGroupItem>)
                )}
              </ToggleGroup>
            ) : (
              <span className="text-xs text-muted-foreground">Respuesta verbal</span>
            )}

            <ToggleGroup className="bg-secondary rounded-md" spacing={1}>
              {["0", "1"].map((puntuacion) => (
                <ToggleGroupItem key={puntuacion} value={puntuacion}>{puntuacion}</ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Fragment>
        ))}
      </div>
    </form>
  )
}
