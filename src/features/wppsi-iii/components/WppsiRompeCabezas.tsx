import { Fragment } from "react"

import { Input } from "@/components/ui/input"

type WppsiRompeCabezasItem = {
  nombre: string;
  ejecuciones: number;
  ensayos: number;
  tiempoEmpleado?: Date;
  multiplicador: 0.5 | 1;
  puntuacion: number;
}

export const ITEMS_ROMPECABEZAS: WppsiRompeCabezasItem[] = [
  { nombre: "Pelota", ensayos: 2, ejecuciones: 1, multiplicador: 1, puntuacion: 0 },
  { nombre: "Hot-dog", ensayos: 2, ejecuciones: 1, multiplicador: 1, puntuacion: 0 },
  { nombre: "Ave", ensayos: 1, ejecuciones: 1, multiplicador: 1, puntuacion: 0 },
  { nombre: "Reloj", ensayos: 1, ejecuciones: 3, multiplicador: 1, puntuacion: 0 },
  { nombre: "Pez", ensayos: 1, ejecuciones: 2, multiplicador: 1, puntuacion: 0 },
  { nombre: "Carro", ensayos: 1, ejecuciones: 2, multiplicador: 1, puntuacion: 0 },
  { nombre: "Mano", ensayos: 1, ejecuciones: 2, multiplicador: 1, puntuacion: 0 },
  { nombre: "Oso", ensayos: 1, ejecuciones: 3, multiplicador: 1, puntuacion: 0 },
  { nombre: "Casa", ensayos: 1, ejecuciones: 3, multiplicador: 1, puntuacion: 0 },
  { nombre: "Manzana", ensayos: 1, ejecuciones: 5, multiplicador: 1, puntuacion: 0 },
  { nombre: "Perro", ensayos: 1, ejecuciones: 3, multiplicador: 1, puntuacion: 0 },
  { nombre: "Estrella", ensayos: 1, ejecuciones: 3, multiplicador: 1, puntuacion: 0 },
  { nombre: "Vaca", ensayos: 1, ejecuciones: 6, multiplicador: 0.5, puntuacion: 0 },
  { nombre: "Árbol", ensayos: 1, ejecuciones: 10, multiplicador: 0.5, puntuacion: 0 },
]

export function WppsiRompeCabezas() {
  return (
    <form className="flex flex-col gap-3 p-3">
      <div className={"grid grid-cols-[1fr_0.3fr_0.3fr_0.3fr] gap-3 border-b border-muted pb-3 items-center"}>
        <p className="text-xs font-medium text-muted-foreground">Reactivo</p>
        <p className="text-xs font-medium text-muted-foreground">Tiempo</p>
        <p className="text-xs font-medium text-muted-foreground">Ejecuciones</p>
        <p className="text-xs font-medium text-muted-foreground">Puntuaciones</p>
      </div>

      {ITEMS_ROMPECABEZAS.map((reactivo, index) => {
        const ensayos = Array.from({ length: reactivo.ensayos }, (_, i) => i + 1)

        return (
          <div
            key={reactivo.nombre}
            className={`grid grid-cols-[1fr_0.3fr_0.3fr_0.3fr] items-start gap-3 ${index > 0 ? "border-t border-muted pt-3" : ""}`}
          >
            <div className={`flex flex-col gap-1 ${reactivo.ensayos > 1 ? "row-span-2" : ""}`}>
              <p className="text-sm">
                {index + 1}. {reactivo.nombre}
              </p>
              <p className="text-xs text-muted-foreground">
                Ensayos: {reactivo.ensayos} · Multiplicador: x{reactivo.multiplicador}
              </p>
            </div>

            {ensayos.map((ensayo) => (
              <Fragment key={ensayo}>
                <Input type="number" min={0} placeholder="Seg."/>
                <Input type="number" min={0} max={reactivo.ejecuciones} placeholder={`0-${reactivo.ejecuciones}`}/>
                <Input type="number" min={0} max={5} placeholder={`0-5`}/>
              </Fragment>
            ))}
          </div>
        )
      })}
    </form>
  )
}
