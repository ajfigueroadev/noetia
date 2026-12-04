import { Link } from "@tanstack/react-router";

import { Button } from "./ui/button";
import { Avatar, AvatarImage, AvatarFallback, AvatarBadge } from './ui/avatar'

import { Home2Icon, MedicalKitIcon, FolderIcon, KeyIcon, QuestionCircleIcon, SettingsIcon } from '@solar-icons/react/bold'
import { AddCircleIcon } from "@solar-icons/react/bold-duotone";

export function Sidebar() {
  return (
    <aside className="flex flex-col h-dvh w-52 shrink-0 border-r border-muted bg-secondary p-3">
      <header className="flex justify-between items-start">
        <h1 className="inline-flex items-baseline gap-1 text-[1.4rem] font-extrabold">
          NeuroTest <span className="bg-primary rounded-md size-2.5"/>
        </h1>

        <Avatar size={"default"}>
          <AvatarImage src={undefined} />
          <AvatarFallback>AJ</AvatarFallback>
          <AvatarBadge className="bg-yellow-500"/>
        </Avatar>
      </header>

      <Button
        className={'justify-start mt-3'}
      >
        <AddCircleIcon />
        Nueva evaluación
      </Button>

      {/* Contenido de la barra lateral */}
      <section className="flex flex-col flex-1 w-full gap-3 mt-4">
        {/* Seccion de la barra lateral (Main Home) */}
        <section className="flex flex-col border-t pt-3 w-full">
          <h2 className="text-xs font-semibold mb-1">Espacio de trabajo</h2>

          <Link to="/">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <Home2Icon />
                Dashboard
              </Button>
            )}
          </Link>

          <Link to="/pacientes">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <MedicalKitIcon />
                Pacientes
              </Button>
            )}
          </Link>
        </section>

        {/* Seccion de la barra lateral (Pruebas) */}
        <section className="flex flex-col border-t pt-3 w-full">
          <h2 className="text-xs font-semibold mb-1">Modulos psicometricos</h2>

          <Link disabled to="/wisc-v">
            {({ isActive }) => (
              <Button
                disabled={true}
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <FolderIcon />
                Wisc-V
              </Button>
            )}
          </Link>

          <Link to="/wppsi-iii">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <FolderIcon />
                Wpssi-III
              </Button>
            )}
          </Link>
        </section>

        {/* Seccion de la barra lateral (Administración) */}
        <section className="flex flex-col border-t pt-3 w-full">
          <h2 className="text-xs font-semibold mb-1">Administraciónes</h2>

          <Link disabled to="/wisc-v">
            {({ isActive }) => (
              <Button
                disabled={true}
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <KeyIcon />
                Roles & Permisos
              </Button>
            )}
          </Link>

          <Link disabled to="/wisc-v">
            {({ isActive }) => (
              <Button
                disabled={true}
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <SettingsIcon />
                Configuraciones
              </Button>
            )}
          </Link>


        </section>
      </section>

      <footer className="flex flex-col mt-auto gap-1 w-full">
        <Link disabled to="/wisc-v">
          {({ isActive }) => (
            <Button
              disabled={true}
              variant={isActive ? "default" : "ghost"}
              className={'justify-start w-full'}
            >
              <QuestionCircleIcon />
              Ayuda y Recursos
            </Button>
          )}
        </Link>

        <section className="w-full rounded-md border bg-muted p-3">
          <header className="flex items-center justify-between">
            <h2 className="text-xs font-bold">Esta semana</h2>
            <span className="text-xs text-muted-foreground">Nov – Dic</span>
          </header>

          <ol className="mt-2 grid grid-cols-5 gap-1 text-center leading-4">
            <li className="rounded-sm bg-primary py-1 text-white" aria-current="date">
              <span className="block text-xs">L</span>
              <span className="block text-xs font-bold">30</span>
            </li>
            <li className="rounded-sm py-1">
              <span className="block text-xs text-muted-foreground">M</span>
              <span className="block text-xs font-bold">1</span>
            </li>
            <li className="rounded-sm py-1">
              <span className="block text-xs text-muted-foreground">X</span>
              <span className="block text-xs font-bold">2</span>
            </li>
            <li className="rounded-sm py-1">
              <span className="block text-xs text-muted-foreground">J</span>
              <span className="block text-xs font-bold">3</span>
            </li>
            <li className="rounded-sm py-1">
              <span className="block text-xs text-muted-foreground">V</span>
              <span className="block text-xs font-bold">4</span>
            </li>
          </ol>

          <p className="mt-2 text-xs text-muted-foreground">3 citas hoy</p>
        </section>
      </footer>
    </aside>
  );
}
