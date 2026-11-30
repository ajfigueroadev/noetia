import { RoundAltArrowRightIcon, StopwatchIcon, PenIcon } from "@solar-icons/react/bold-duotone";

/** Banner azul con las reglas de aplicación de la subprueba */
export function ReglasPrueba() {
  return (
    <div className="grid grid-cols-3 rounded-md bg-primary p-3 text-primary-foreground">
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
          <p className="text-xs opacity-80">Después de 2 puntuaciones consecutivas de 0</p>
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
