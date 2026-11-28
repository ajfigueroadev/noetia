import { createFileRoute } from '@tanstack/react-router'

import { PageHeader } from '@/components/PageHeader';

import { WppsiManuals } from '@/features/wppsi-iii/components/WppsiManuals';

export const Route = createFileRoute('/_home/wpsii-iii/')({ component: RouteComponent });

function RouteComponent() {
  return (
    <section className="grid grid-cols-1 gap-4">
      <PageHeader
        title={["WPPSI-III", "Pruebas"]}
        description="Explora y selecciona el instrumento de evaluación que deseas aplicar."
      />

      <WppsiManuals />
    </section>
  )
}
