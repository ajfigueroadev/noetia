import { useState } from 'react';
import { format } from "date-fns"
import { Link, createFileRoute } from '@tanstack/react-router'

import { Header } from '@/components/Header';

import { WppsiManualesMocks } from '@/features/wppsi-iii/manuales.mocks'
import { WppsiInstrucciones } from '@/features/wppsi-iii/components/WppsiInstrucciones';
import { WppsiRompeCabezas } from '@/features/wppsi-iii/components/WppsiRompeCabezas';
import { WppsiDenominaciones } from '@/features/wppsi-iii/components/WppsiDenominaciones';
import { WppsiInformacion } from '@/features/wppsi-iii/components/WppsiInformacion';
import { WppsiVocabularioReceptivo } from '@/features/wppsi-iii/components/WppsiVocabularioReceptivo';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { Field, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Card, CardContent, CardMeta, CardPanel } from '@/components/Card';

import { DocumentIcon, RoundArrowLeftIcon, RoundArrowUpIcon } from '@solar-icons/react/bold-duotone';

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

  const manual = WppsiManualesMocks.find((m) => m.id === 'preescolar-inicial');

  return (
    <section className='grid grid-cols-1 gap-3'>
      <div className='flex items-center justify-between'>
        <Header
          title={["WPPSI-III", manual?.nombre]}
          description="Evaluación de las capacidades cognitivas en niños y niñas."
        />
        <Link to='/wppsi-iii'>
          <Button variant={'default'}>
            <RoundArrowLeftIcon />
            Regresar
          </Button>
        </Link>
      </div>

      <div className='flex justify-between items-center mt-3 gap-1'>
        <p className='text-xs text-muted-foreground'>Modulos (4 Disponibles)</p>
        <p className='text-xs text-muted-foreground'>Completa cada sección del protocolo.</p>
      </div>

      {/* Formulario Inicial de Información */}
      <Card defaultOpen={true}>
        <CardContent>
          <CardMeta
            title={"Datos generales"}
            description="Identificación del niño o niña y de la persona examinadora."
          />
        </CardContent>
        <CardPanel>
          <Field orientation={'vertical'}>
            <FieldLabel htmlFor='paciente'>Nombre del niño/niña</FieldLabel>
            <Input id='paciente' placeholder='E.j. Miguel Angel.'/>
          </Field>

          <Field orientation={'vertical'}>
            <FieldLabel htmlFor='sexo'>Sexo</FieldLabel>
            <Input id='sexo' placeholder='E.j. Masculino o Femenino.'/>
          </Field>

          <Field orientation={'vertical'}>
            <FieldLabel htmlFor='examinador'>Nombre del examinador</FieldLabel>
            <Input id='examinador' placeholder='E.j. Genesis Lopez'/>
          </Field>
        </CardPanel>
      </Card>

      {/* Formulario Calculo de edad del niño */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"Edad Cronologica"}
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
            <Input disabled id="edad" placeholder="Calculo automáticamente."/>
          </Field>
        </CardPanel>
      </Card>

      {/* Formulario de la subprueba vocabulario receptivo. */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"Vocabulario receptivo"}
            description="Comprensión de palabras mediante la identificación de imágenes."
          />
        </CardContent>
        <CardPanel className='p-0'>
          <WppsiInstrucciones />
          <WppsiVocabularioReceptivo
            onChange={(items, puntuacionTotal) => {
              console.log({ items, puntuacionTotal });
            }}
          />
        </CardPanel>
      </Card>

      {/* Formulario de la subprueba rompecabezas. */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"Rompecabezas"}
            description="Razonamiento mediante el ensamblaje de piezas para formar figuras."
          />
        </CardContent>
        <CardPanel className='p-0'>
          <WppsiInstrucciones />
          <WppsiRompeCabezas />
        </CardPanel>
      </Card>

      {/* Formulario de la subprueba denominaciones. */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"Denominaciones"}
            description="Vocabulario expresivo mediante la denominación de imágenes."
          />
        </CardContent>
        <CardPanel className='p-0'>
          <WppsiInstrucciones />
          <WppsiDenominaciones />
        </CardPanel>
      </Card>

      {/* Formulario de la subprueba información. */}
      <Card defaultOpen={false}>
        <CardContent>
          <CardMeta
            title={"Información"}
            description="Conocimientos generales mediante preguntas sobre temas cotidianos."
          />
        </CardContent>
        <CardPanel className='p-0'>
          <WppsiInstrucciones />
          <WppsiInformacion />
        </CardPanel>
      </Card>

      <Button
        className={'ml-auto'}
        variant={'default'}
      >
        <DocumentIcon />
        Entregar evaluación
      </Button>
    </section>
  )
}
