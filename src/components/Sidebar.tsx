import { Link } from "@tanstack/react-router";

import { Button } from "./ui/button";
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'

import { Home2Icon, MedicalKitIcon, FolderIcon, KeyIcon, QuestionCircleIcon, SettingsIcon } from '@solar-icons/react/bold'

export function Sidebar() {
  return (
    <aside className="flex flex-col h-dvh w-52 shrink-0 border-r border-muted bg-secondary p-3">
      <h1 className="text-xl font-extrabold">Noetia.</h1>

      {/* Contenido de la barra lateral */}
      <section className="flex flex-col flex-1 w-full gap-3 mt-4">
        {/* Seccion de la barra lateral (Main Home) */}
        <section className="flex flex-col w-full">
          <h2 className="text-xs font-medium mb-2">Espacio de Trabajo</h2>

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
        <section className="flex flex-col border-t pt-4 w-full">
          <h2 className="text-xs font-medium mb-2">Modulos Psicometricas</h2>

          <Link to="/pacientes">
            {({ isActive }) => (
              <Button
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
        <section className="flex flex-col border-t pt-4 w-full">
          <h2 className="text-xs font-medium mb-2">Administraciónes</h2>

          <Link to="/pacientes">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <KeyIcon />
                Roles & Permisos
              </Button>
            )}
          </Link>

          <Link to="/pacientes">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <SettingsIcon />
                Configuraciones
              </Button>
            )}
          </Link>

          <Link to="/pacientes">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "ghost"}
                className={'justify-start w-full'}
              >
                <QuestionCircleIcon />
                Ayuda & Recursos
              </Button>
            )}
          </Link>
        </section>
      </section>

      <footer className="flex flex-col mt-auto gap-3 w-full">
        {/* Perfil de usuario conectado */}
        <section className="flex gap-3 w-full items-center">
          <Avatar>
            <AvatarImage src="https://i.pinimg.com/736x/2b/d7/77/2bd777d7c47d056106d238c8cc2724de.jpg"/>
            <AvatarFallback>U</AvatarFallback>
          </Avatar>

          <div className="space-y-0.5">
            <p className="text-xs font-semibold truncate">Roxy Miguardia</p>
            <p className="text-xs text-muted-foreground">Administradora</p>
          </div>
        </section>
      </footer>
    </aside>
  );
}
