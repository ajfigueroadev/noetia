import { Input } from "@/components/ui/input"

export type WppsiDenominacionesItem = {
  reactivo: string;
  respuesta: string;
  puntuacion: number;
  adicional: boolean;
}

export const ITEMS_DENOMINACIONES: WppsiDenominacionesItem[] = [
  { reactivo: "Carro/Auto/Coche", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Plátano/Banana", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Estrella", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Oso", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Reloj", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Tenedor", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Tijeras", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Tortuga", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Cepillo de dientes", respuesta: "", puntuacion: 0, adicional: true },
  { reactivo: "Guitarra", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Escoba", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Piña", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Plancha", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Calabaza", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Canguro", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Cebra", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Catarina/Mariquita", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Concha/Caracol", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Silbato", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Candado", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Rinoceronte", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Ambulancia", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Clavo", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Globo terráqueo/Tierra", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Termómetro", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Tetera/Cafetera", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Rastrillo", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Arpa", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Xilófono/Marimba", respuesta: "", puntuacion: 0, adicional: false },
  { reactivo: "Extinguidor", respuesta: "", puntuacion: 0, adicional: false },
]

export function WppsiDenominaciones() {
  return (
    <form className="space-y-3 p-3">
      <div className={"grid grid-cols-3 gap-3 border-b border-muted pb-3 items-center"}>
        <p className="text-xs font-medium text-muted-foreground">Reactivo</p>
        <p className="text-xs font-medium text-muted-foreground">Respuesta</p>
        <p className="text-xs font-medium text-muted-foreground">Puntuación</p>
      </div>

      {ITEMS_DENOMINACIONES.map((item, index) => (
        <div key={index + 1} className="grid grid-cols-3 items-center gap-3">
          <p className="text-sm">
            {item.adicional && <span className="text-destructive">*</span>}
            {index}. {item.reactivo}
          </p>

          <Input
            aria-label={`Respuesta del reactivo ${index + 1}`}
            placeholder="Respuesta del evaluado"
          />

          <Input
            aria-label={`Puntuación del reactivo ${index + 1}`}
            type="number" min={0} max={1} step={1} placeholder="0 - 1"
          />
        </div>
      ))}
    </form>
  )
}
