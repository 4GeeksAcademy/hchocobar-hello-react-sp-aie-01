"use client";

import { useGlobalContext } from "@/context/GlobalContext";

export default function Footer() {
  const { store } = useGlobalContext();
  const selectedUser =
    "name" in store.userSelected ? store.userSelected.name : "Sin seleccionar";

  return (
    <footer className="p-4 text-center">
      © 2024 Tu Nombre | Cohorte: {store.cohorte} | Estudiante: {selectedUser}
    </footer>
  );
}