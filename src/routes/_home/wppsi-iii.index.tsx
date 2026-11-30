import { createFileRoute } from '@tanstack/react-router'

import { PageHeader } from '@/components/PageHeader';

import { WppsiManuales } from '@/features/wppsi-iii/components/WppsiManuales';

export const Route = createFileRoute('/_home/wppsi-iii/')({ component: RouteComponent });

function RouteComponent() {
  return (
    <section className="grid grid-cols-1 gap-4">
      <PageHeader
        title={["WPPSI-III", "Pruebas"]}
        description="Explora y selecciona el instrumento de evaluación que deseas aplicar."
      />

      <WppsiManuales />
    </section>
  )
}
