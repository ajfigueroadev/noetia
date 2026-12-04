import { RoundAltArrowRightIcon, StopwatchIcon, PenIcon } from "@solar-icons/react/bold-duotone";

type WppsiInstruccionesProps = {
  consecutivas?: number;
  puntuaciones?: number;
}

export function WppsiInstrucciones({ consecutivas = 0, puntuaciones = 5 } : WppsiInstruccionesProps) {
  return (
    <div className="grid grid-cols-[1fr_1.5fr_1fr] rounded-md bg-primary p-3 text-primary-foreground">
      <div className="flex items-start gap-3">
        <RoundAltArrowRightIcon className="size-4 shrink-0" />
        <div>
          <h3 className="text-sm font-semibold">Inicio</h3>
          <p className="text-xs opacity-80">Edades: 2:3</p>
          <p className="text-xs opacity-80">Reactivo: I</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <StopwatchIcon className="size-4 shrink-0" />
        <div>
          <h3 className="text-sm font-semibold">Descontinuación</h3>
          <p className="text-xs opacity-80">
            Después de {puntuaciones} puntuaciones consecutivas de {consecutivas}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <PenIcon className="size-4 shrink-0" />
        <div>
          <h3 className="text-sm font-semibold">Puntuación</h3>
          <p className="text-xs opacity-80">Asignar 0-1 punto</p>
          <p className="text-xs opacity-80">Correctas resaltadas</p>
        </div>
      </div>
    </div>
  )
}
