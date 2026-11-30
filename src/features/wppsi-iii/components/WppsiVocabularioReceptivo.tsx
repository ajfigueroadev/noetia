import { Fragment } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export const ITEMS_VOCABULARIO_RECEPTIVO = [
  { texto: "Señala el pie", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la muñeca", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la mariposa", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la taza", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la jirafa", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quien esta acostado", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la lluvia", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el caracol", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la pintura", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala cual salta", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el triangulo", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el pajaro debajo del arbol", opciones: ["Amarillo", "Negro", "Azul", "Rojo", "NS"] },
  { texto: "Señala quien se agacha", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quien patea", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el tostador", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quien es peludo", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quien carga", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala los platillos", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la que aprieta", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quién paga", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el carrusel", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la pelota de básquetbol", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quien muerde", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quien batea", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quien se balancea", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el desierto", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la excavadora", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala quién tiene la cola enroscada", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el telescopio", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la caja registradora", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la aspiradora", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la lámpara de mesa", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala cuáles son iguales", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el cilindro", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala las lineas paralelas", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la casa elegante", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala el caballete", opciones: ["1", "2", "3", "4", "NS"] },
  { texto: "Señala la línea horizontal", opciones: ["1", "2", "3", "4", "NS"] },
]

export function WppsiVocabularioReceptivo() {
  return (
    <div className="grid grid-cols-[2fr_auto_1fr] items-center gap-3 p-3">
      {ITEMS_VOCABULARIO_RECEPTIVO.map((item, index) => (
        <Fragment key={index + 1}>
          <p className="text-sm"><strong>{index + 1}.</strong> {item.texto}</p>

          {/* Opciones de inmedio */}
          <div className="bg-secondary rounded-md justify-self-start">
            <ToggleGroup spacing={1} >
              {item.opciones.map((opcion) => (
                <ToggleGroupItem key={opcion} value={opcion}>
                  {opcion}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          {/* Puntuaciones finales */}
          <div className="bg-secondary rounded-md justify-self-end">
            <ToggleGroup spacing={1}>
              {["0", "1"].map((puntuacion) => (
                <ToggleGroupItem key={puntuacion} value={puntuacion}>
                  {puntuacion}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </Fragment>
      ))}
    </div>
  )
}
