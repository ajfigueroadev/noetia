import { Fragment, useState } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type WppsiVocabularioReceptivoProps = {
  onChange?: (items: WppsiVocabularioReceptivoItem[], puntuacionTotal: number) => void;
}

export type WppsiVocabularioReceptivoItem = {
  reactivo: string;
  respuesta: string | null;
  puntuacion: number;
  opciones: string[];
}

export const ITEMS_VOCABULARIORECEPTIVO: WppsiVocabularioReceptivoItem[] = [
  { reactivo: "Señala el pie", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la muñeca", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la mariposa", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la taza", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la jirafa", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién está acostado", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la lluvia", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el caracol", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la pintura", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala cuál salta", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el triángulo", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el pájaro debajo del árbol", opciones: ["Amarillo", "Negro", "Azul", "Rojo", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién se agacha", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién patea", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el tostador", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién es peludo", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién carga", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala los platillos", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la que aprieta", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién paga", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el carrusel", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la pelota de básquetbol", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién muerde", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién batea", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién se balancea", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el desierto", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la excavadora", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala quién tiene la cola enroscada", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el telescopio", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la caja registradora", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la aspiradora", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la lámpara de mesa", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala cuáles son iguales", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el cilindro", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala las líneas paralelas", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la casa elegante", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala el caballete", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
  { reactivo: "Señala la línea horizontal", opciones: ["1", "2", "3", "4", "NS"], respuesta: null, puntuacion: 0 },
]

export function WppsiVocabularioReceptivo({ onChange }: WppsiVocabularioReceptivoProps) {
  const [items, setItems] = useState(ITEMS_VOCABULARIORECEPTIVO)

  function actualizar(index: number, cambio: Partial<WppsiVocabularioReceptivoItem>) {
    const nuevos = items.map((item, i) => (i === index ? { ...item, ...cambio } : item))
    const total = nuevos.reduce((suma, item) => suma + item.puntuacion, 0)

    setItems(nuevos)
    onChange?.(nuevos, total)
  }

  return (
    <form className="flex flex-col gap-3 p-3">
      <div className={"grid grid-cols-3 gap-3 border-b border-muted pb-3 items-center"}>
        <p className="text-xs font-medium text-muted-foreground">Pregunta</p>
        <p className="text-xs font-medium text-muted-foreground">Respuesta</p>
        <p className="text-xs font-medium text-muted-foreground">Puntuación</p>
      </div>

      <div className="grid grid-cols-3 items-center gap-3">
        {ITEMS_VOCABULARIORECEPTIVO.map((item, index) => (
          <Fragment key={index + 1}>
            <p className="text-sm">{index + 1}. {item.reactivo}</p>

            <ToggleGroup
              className="flex-wrap bg-secondary rounded-md"
              spacing={1}
              value={item.respuesta === null ? [] : [item.respuesta]}
              onValueChange={(valores) => actualizar(index, { respuesta: valores[0] ?? null })}
            >
              {item.opciones.map((opcion) => (
                <ToggleGroupItem key={opcion} value={opcion}>
                  {opcion}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>

            <ToggleGroup
              className="bg-secondary rounded-md"
              spacing={1}
              value={[String(item.puntuacion)]}
              onValueChange={(valores) => actualizar(index, { puntuacion: Number(valores[0] ?? 0) })}
            >
              {["0", "1"].map((puntuacion) => (
                <ToggleGroupItem key={puntuacion} value={puntuacion}>
                  {puntuacion}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Fragment>
        ))}
      </div>
    </form>
  )
}
