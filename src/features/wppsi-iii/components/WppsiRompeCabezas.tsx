import { Fragment, useState } from "react"

import { cn } from "cn"

import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Reactivo = {
  nombre: string
  /** Cantidad de ensayos del reactivo (1 y 2 tienen dos) */
  ensayos: number
  /** Máximo de ejecuciones correctas, ej. (0-3) */
  maximo: number
  /** Factor por el que se multiplican las ejecuciones correctas */
  multiplicador: 1 | 0.5
}

export const REACTIVOS_ROMPECABEZAS: Reactivo[] = [
  { nombre: "Pelota", ensayos: 2, maximo: 1, multiplicador: 1 },
  { nombre: "Hot-dog", ensayos: 2, maximo: 1, multiplicador: 1 },
  { nombre: "Ave", ensayos: 1, maximo: 1, multiplicador: 1 },
  { nombre: "Reloj", ensayos: 1, maximo: 3, multiplicador: 1 },
  { nombre: "Pez", ensayos: 1, maximo: 2, multiplicador: 1 },
  { nombre: "Carro", ensayos: 1, maximo: 2, multiplicador: 1 },
  { nombre: "Mano", ensayos: 1, maximo: 2, multiplicador: 1 },
  { nombre: "Oso", ensayos: 1, maximo: 3, multiplicador: 1 },
  { nombre: "Casa", ensayos: 1, maximo: 3, multiplicador: 1 },
  { nombre: "Manzana", ensayos: 1, maximo: 5, multiplicador: 1 },
  { nombre: "Perro", ensayos: 1, maximo: 3, multiplicador: 1 },
  { nombre: "Estrella", ensayos: 1, maximo: 3, multiplicador: 1 },
  { nombre: "Vaca", ensayos: 1, maximo: 6, multiplicador: 0.5 },
  { nombre: "Árbol", ensayos: 1, maximo: 10, multiplicador: 0.5 },
]

/** Las puntuaciones de 1/2 se redondean hacia arriba */
const puntuacionMaxima = (reactivo: Reactivo) => Math.ceil(reactivo.maximo * reactivo.multiplicador)

const PUNTUACION_NATURAL_MAXIMA = REACTIVOS_ROMPECABEZAS.reduce((suma, reactivo) => suma + puntuacionMaxima(reactivo), 0)

const COLUMNAS = "grid grid-cols-[minmax(7rem,1fr)_4.5rem_5rem_22rem_2.5rem_12rem] items-center gap-3"

const rango = (hasta: number) => Array.from({ length: hasta + 1 }, (_, i) => String(i))

export function WppsiRompeCabezas() {
  const [puntuaciones, setPuntuaciones] = useState<Record<number, number>>({})

  const total = Object.values(puntuaciones).reduce((suma, puntos) => suma + puntos, 0)

  function puntuar(indice: number, puntos: number | undefined) {
    setPuntuaciones((prev) => {
      const siguiente = { ...prev }

      if (puntos === undefined) delete siguiente[indice]
      else siguiente[indice] = puntos

      return siguiente
    })
  }

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="overflow-x-auto">
        <div className="flex min-w-fit flex-col gap-3">
          {/* Encabezado de columnas */}
          <div className={`${COLUMNAS} text-xs font-medium text-muted-foreground`}>
            <p>Reactivo</p>
            <p>Ensayo</p>
            <p>Tiempo empleado</p>
            <p>Número de ejecuciones correctas</p>
            <p>Multiplicar por</p>
            <p>Puntuación</p>
          </div>

          {REACTIVOS_ROMPECABEZAS.map((reactivo, index) => (
            <ReactivoRompecabezas
              key={reactivo.nombre}
              numero={index + 1}
              reactivo={reactivo}
              onPuntuar={(puntos) => puntuar(index, puntos)}
            />
          ))}
        </div>
      </div>

      <div className="flex items-end justify-between gap-3 border-t border-muted pt-3">
        <p className="text-xs text-muted-foreground">*Las puntuaciones de 1/2 redondear hacia arriba.</p>

        <Field orientation="vertical" className="w-48">
          <FieldLabel htmlFor="rompecabezas-total">
            Puntuación natural total (Máxima = {PUNTUACION_NATURAL_MAXIMA})
          </FieldLabel>
          <Input disabled id="rompecabezas-total" value={total} readOnly />
        </Field>
      </div>
    </div>
  )
}

interface IReactivoRompecabezas {
  numero: number
  reactivo: Reactivo
  onPuntuar: (puntos: number | undefined) => void
}

function ReactivoRompecabezas({ numero, reactivo, onPuntuar }: IReactivoRompecabezas) {
  const [primerEnsayo, ...otrosEnsayos] = Array.from({ length: reactivo.ensayos }, (_, i) => i + 1)
  const ocupaFilas = reactivo.ensayos > 1 ? "row-span-2" : ""

  return (
    <div className={`${COLUMNAS} border-t border-muted pt-3`}>
      <p className={cn("text-sm", ocupaFilas)}>
        <strong>{numero}.</strong> {reactivo.nombre}
      </p>

      <CeldasEnsayo numero={numero} ensayo={primerEnsayo} reactivo={reactivo} />

      <p className={cn("text-center text-sm", ocupaFilas)}>{reactivo.multiplicador === 1 ? "1" : "1/2*"}</p>

      {/* Puntuación final del reactivo */}
      <div className={cn("justify-self-start rounded-md bg-secondary", ocupaFilas)}>
        <ToggleGroup
          spacing={1}
          aria-label={`Puntuación del reactivo ${numero}`}
          onValueChange={(valor) => onPuntuar(valor[0] === undefined ? undefined : Number(valor[0]))}
        >
          {rango(puntuacionMaxima(reactivo)).map((puntuacion) => (
            <ToggleGroupItem key={puntuacion} value={puntuacion}>
              {puntuacion}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {otrosEnsayos.map((ensayo) => (
        <CeldasEnsayo key={ensayo} numero={numero} ensayo={ensayo} reactivo={reactivo} />
      ))}
    </div>
  )
}

interface ICeldasEnsayo {
  numero: number
  ensayo: number
  reactivo: Reactivo
}

function CeldasEnsayo({ numero, ensayo, reactivo }: ICeldasEnsayo) {
  return (
    <Fragment>
      <p className="text-xs text-muted-foreground">{reactivo.ensayos > 1 ? `Ensayo ${ensayo}` : ""}</p>

      <Input
        type="number"
        min={0}
        placeholder="Seg."
        aria-label={`Tiempo empleado del reactivo ${numero}, ensayo ${ensayo}`}
      />

      {/* Número de ejecuciones correctas */}
      <div className="justify-self-start rounded-md bg-secondary">
        <ToggleGroup spacing={1} aria-label={`Ejecuciones correctas del reactivo ${numero}, ensayo ${ensayo}`}>
          {rango(reactivo.maximo).map((ejecuciones) => (
            <ToggleGroupItem key={ejecuciones} value={ejecuciones}>
              {ejecuciones}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </Fragment>
  )
}
