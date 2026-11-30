import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { manuales } from '@/features/wppsi-iii/manuales.mocks'
import { createFileRoute } from '@tanstack/react-router'
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { format } from "date-fns"
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardMeta, CardPanel } from '@/components/Card';
import { VocabularioReceptivo } from '@/features/wppsi-iii/components/pruebas/VocabularioReceptivo';
import { ReglasPrueba } from '@/features/wppsi-iii/components/pruebas/ReglasPruebas';

export const Route = createFileRoute('/_home/wpsii-iii/prueba')({  component: PruebaPage })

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
  const manual = manuales.find((m) => m.id === 'preescolar-inicial');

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
        <PageHeader title={["WPPSI-III", manual?.nombre]}/>
        <Button variant={'default'}>Regresar</Button>
      </div>

      <div className='flex justify-between items-center  mt-2 gap-1'>
        <p className='text-sm font-medium'>Modulos</p>
        <p className='text-xs text-muted-foreground'>Elementos de la prueba que se tienen que rellenar.</p>
      </div>

      {/* Formulario Inicial de Información */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"Información de la Consulta"}
            description="Ingresa los datos iniciales sobre este expediente."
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
            title={"Calculo de la Edad"}
            description="Ingresa las fechas para hacer el calculo de edad."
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
      <Card>
        <CardContent>
          <CardMeta
            title={"Subprueba: Vocabulario Receptivo"}
            description="Prueba para el niño/niña sobre la instrumentalización del vocabulario."
          />
        </CardContent>

        <CardPanel className='p-0'>
          <ReglasPrueba />
          <VocabularioReceptivo/>
        </CardPanel>
      </Card>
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
