import { Activity, useState } from 'react';
import { createFileRoute } from '@tanstack/react-router'

import { PageHeader } from '@/components/PageHeader';
import { PacienteDetalle } from '@/features/pacientes/components/PacienteDetalle';

import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { MagnifierIcon } from '@solar-icons/react/bold'
import { Button } from '@/components/ui/button';
import { EyeIcon } from '@solar-icons/react/bold-duotone';
import { AltArrowRightIcon } from '@solar-icons/react/linear';

export const Route = createFileRoute('/_home/pacientes')({ component: Pacientes });

const pacientes = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  edad: '3 años, 3 meses.',
  codigo: "VADT-1235",
  nombre: 'Alejandro Josue Sanchez Velasquez',
}))

const pacienteDetalle = {
  codigo: "VADT-1235",
  nombre: 'Alejandro Josue Sanchez Velasquez',
  edad: '3 años, 3 meses.',
  fechaNacimiento: '27 de agosto de 2023',
}

function Pacientes() {
  const [detalleAbierto, setDetalleAbierto] = useState(true)

  return (
    <section className="-m-4 flex h-dvh">
      {/* Lista de pacientes */}
      <section className="flex min-w-0 flex-1 flex-col gap-5 overflow-y-auto p-3.5">
        {/* Encabezado */}
        <PageHeader
          title={["Pacientes"]}
          description="Todos los pacientes registrados en el sistema."
        />

        {/* Buscador */}
        <InputGroup>
          <InputGroupAddon align={'inline-start'}>
            <MagnifierIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder={`${pacientes.length} items`} />
        </InputGroup>

        {/* Lista de pacientes */}
        <ul className="flex flex-col ml-1 gap-3">
          {pacientes.map((paciente) => (
            <li
              key={paciente.id}
              className="relative flex justify-between items-start border-b border-muted pb-3"
            >
              <div className='space-y-1'>
                <p className="text-xs text-muted-foreground">{paciente.codigo}</p>
                <p className="text-sm font-medium">{paciente.nombre}</p>
              </div>

              <Button variant={'ghost'}><AltArrowRightIcon/></Button>
            </li>
          ))}
        </ul>
      </section>

      {/* Detalle del paciente (split view) */}
      <Activity mode={detalleAbierto ? 'visible' : 'hidden'}>
        <PacienteDetalle paciente={pacienteDetalle} />
      </Activity>
    </section>
  )
}
