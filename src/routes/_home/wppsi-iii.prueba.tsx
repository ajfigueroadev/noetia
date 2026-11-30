import { useState } from 'react';
import { format } from "date-fns"
import { Link, createFileRoute } from '@tanstack/react-router'

import { PageHeader } from '@/components/PageHeader';

import { WppsiInstrucciones } from '@/features/wppsi-iii/components/WppsiInstrucciones';
import { WppsiRompeCabezas } from '@/features/wppsi-iii/components/WppsiRompeCabezas';
import { WppsiVocabularioReceptivo } from '@/features/wppsi-iii/components/WppsiVocabularioReceptivo';
import { WppsiManualesMocks } from '@/features/wppsi-iii/manuales.mocks'

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardMeta, CardPanel } from '@/components/Card';
import { Field, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export const Route = createFileRoute('/_home/wppsi-iii/prueba')({ component: PruebaPage })

function PruebaPage() {
  const [formulario, setFormulario] = useState<{
    edad: number;
    evaluación: Date | undefined;
    nacimiento: Date | undefined;
  }>({
    edad: 0,
    evaluación: undefined,
    nacimiento: undefined,
  });

  // TODO: Esta ruta sera mediante un $id para obtener esto dinamicamente.
  const manual = WppsiManualesMocks.find((m) => m.id === 'preescolar-inicial');

  const edad =
    formulario.nacimiento && formulario.evaluación
      ? calcularEdad(
          formulario.nacimiento,
          formulario.evaluación
        )
      : '';

  return (
    <section className='grid grid-cols-1 gap-3'>
      <div className='flex items-center justify-between'>
        <PageHeader
          title={["WPPSI-III", manual?.nombre]}
          description="Evaluación de las capacidades cognitivas en niños y niñas."
        />

        <Link to='/wppsi-iii'>
          <Button variant={'default'}>Regresar</Button>
        </Link>
      </div>

      <div className='flex justify-between items-center  mt-2 gap-1'>
        <p className='text-sm font-medium'>Módulos (4)</p>
        <p className='text-xs text-muted-foreground'>Completa cada sección del protocolo.</p>
      </div>

      {/* Formulario Inicial de Información */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"1. Datos generales"}
            description="Identificación del niño o niña y de la persona examinadora."
          />
        </CardContent>

        <CardPanel>
          <Field orientation={'vertical'}>
            <FieldLabel aria-required htmlFor='nombre-paciente'>Nombre del niño/niña</FieldLabel>
            <Input id='nombre-paciente' placeholder='Nombre del niño o niña.'/>
          </Field>

          <Field orientation={'vertical'}>
            <FieldLabel aria-required htmlFor='sexo'>Sexo</FieldLabel>
            <Input id='sexo' placeholder='Ingrese el sexo.'/>
          </Field>

          <Field orientation={'vertical'}>
            <FieldLabel aria-required htmlFor='nombre-examinador'>Nombre del examinador</FieldLabel>
            <Input id='nombre-examinador' placeholder='Nombre del examinador.'/>
          </Field>
        </CardPanel>
      </Card>

      {/* Formulario Calculo de edad del niño */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"2. Edad Cronologica"}
            description="Se calcula a partir de las fechas de evaluación y nacimiento."
          />
        </CardContent>

        <CardPanel>
          <Field orientation={'vertical'}>
            <FieldLabel aria-required htmlFor='fecha-evaluación'>
              Fecha de evaluación
            </FieldLabel>
            <Popover>
              <PopoverTrigger
                render={
                  <Button variant="outline" id="date-picker-simple" className="justify-start font-normal">
                    {formulario.evaluación ?
                      format(formulario.evaluación, "PPP")
                      : "Selecciona una fecha"}
                  </Button>
                }
              />
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  captionLayout="dropdown"
                  selected={formulario.evaluación}
                  onSelect={(date) => setFormulario((prev) => ({ ...prev, evaluación: date }))}
                  defaultMonth={formulario.evaluación}
                />
              </PopoverContent>
            </Popover>
          </Field>

          <Field orientation={'vertical'}>
            <FieldLabel aria-required htmlFor='fecha-nacimiento'>
              Fecha de nacimiento
            </FieldLabel>
            <Popover>
              <PopoverTrigger
                render={
                  <Button variant="outline" id="date-picker-simple" className="justify-start font-normal">
                    {formulario.nacimiento ?
                      format(formulario.nacimiento, "PPP")
                      : "Selecciona una fecha"}
                  </Button>
                }
              />
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  captionLayout="dropdown"
                  selected={formulario.nacimiento}
                  onSelect={(date) => setFormulario((prev) => ({ ...prev, nacimiento: date }))}
                  defaultMonth={formulario.nacimiento}
                />
              </PopoverContent>
            </Popover>
          </Field>

          <Field orientation={'vertical'}>
            <FieldLabel htmlFor='fecha-edad'>Edad a la evaluación</FieldLabel>
            <Input
              disabled
              id="edad"
              value={edad !== '' ? `${edad} años` : ''}
              placeholder="Calculo automáticamente."
            />
          </Field>
        </CardPanel>
      </Card>

      {/* Formulario de la subprueba vocabulario receptivo.  */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"3. Vocabulario receptivo"}
            description="El niño o niña identifica imágenes a partir de palabras que escucha."
          />
        </CardContent>

        <CardPanel className='p-0'>
          <WppsiInstrucciones />
          <WppsiVocabularioReceptivo/>
        </CardPanel>
      </Card>

      {/* Formulario de la subprueba rompecabezas.  */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"4. Rompecabezas"}
            description="El niño o niña completa figuras seleccionando las piezas correspondientes."
          />
        </CardContent>

        <CardPanel className='p-0'>
          <WppsiInstrucciones />
          <WppsiRompeCabezas/>
        </CardPanel>
      </Card>

      <Button variant={'default'}>Entregar Evaluación</Button>
    </section>
  )
}

function calcularEdad(fechaNacimiento: Date, fechaEvaluacion: Date): number {
  let edad = fechaEvaluacion.getFullYear() - fechaNacimiento.getFullYear();

  const noHaCumplidoAnos =
    fechaEvaluacion.getMonth() < fechaNacimiento.getMonth() || (
      fechaEvaluacion.getMonth() === fechaNacimiento.getMonth() &&
      fechaEvaluacion.getDate() < fechaNacimiento.getDate()
    );

  if (noHaCumplidoAnos) edad--;

  return edad;
}
