import { createFileRoute } from '@tanstack/react-router'

import { Header } from '@/components/Header';

import { WppsiManuales } from '@/features/wppsi-iii/components/WppsiManuales';
import { WppsiManualesMocks } from '@/features/wppsi-iii/manuales.mocks';

export const Route = createFileRoute('/_home/wppsi-iii/')({ component: RouteComponent });

function RouteComponent() {
  return (
    <section className='grid grid-cols-1 gap-3'>
      <Header
        title={["WPPSI-III", "Evaluaciones"]}
        description="Escala de inteligencia de Wechsler para preescolar y primaria."
      />

      <div className='flex justify-between items-center mt-3 gap-1'>
        <p className='text-xs text-muted-foreground'>Manuales ({WppsiManualesMocks.length} Disponibles)</p>
        <p className='text-xs text-muted-foreground'>Organizadas por rango de edad</p>
      </div>

      <WppsiManuales />
    </section>
  )
}
