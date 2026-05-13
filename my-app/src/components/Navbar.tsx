"use client";

// Archivo: components/Navbar.tsx
import Link from 'next/link'
import { useGlobalContext } from "@/context/GlobalContext";

export default function Navbar() {
  const { store } = useGlobalContext();
  const selectedUser = "name" in store.userSelected ? store.userSelected.name : "Sin seleccionar";

  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4">
        <Link href="/" className="hover:underline">Inicio</Link>
        <Link href="/about" className="hover:underline">Acerca de</Link>
        <Link href="/contacto" className="hover:underline">Contacto</Link>
        <span className="ml-auto text-sm text-gray-200">Cohorte: {store.cohorte}</span>
        <span className="text-sm text-gray-200">Estudiante: {selectedUser}</span>
      </div>
    </nav>
  )
}