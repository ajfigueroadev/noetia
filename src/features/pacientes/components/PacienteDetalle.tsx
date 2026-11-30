import { Button } from '@/components/ui/button'

import { PenNewSquareIcon } from '@solar-icons/react/bold-duotone'

export type PruebaRealizada = {
  id: number
  nombre: string
  fecha: string
}

export type PacienteDetalleData = {
  nombre: string
  edad: string
  fechaNacimiento: string
  pruebas: PruebaRealizada[]
}

export function PacienteDetalle({ paciente }: { paciente: PacienteDetalleData }) {
  return (
    <aside className={`flex h-full w-2/5 shrink-0 flex-col gap-4 overflow-y-auto border-l border-muted bg-secondary p-4`} >
      {/* Encabezado con boton para ocultar el detalle */}
      <header className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold">{paciente.nombre}</h2>
      </header>

      {/* Datos importantes del paciente */}
      <dl className="flex flex-col gap-2">
        <dt className="text-xs text-muted-foreground">Edad</dt>
        <dd className="text-sm font-medium">{paciente.edad}</dd>

        <dt className="text-xs text-muted-foreground">Fecha de nacimiento</dt>
        <dd className="text-sm font-medium">{paciente.fechaNacimiento}</dd>
      </dl>

      {/* Registro de pruebas realizadas (lista en grid) */}

      <footer className='flex flex-row gap-2 mt-auto justify-end'>
        <Button variant={'outline'}> <PenNewSquareIcon/>  Editar </Button>
        <Button variant={'default'}> Cerrar </Button>
      </footer>
    </aside>
  )
}
