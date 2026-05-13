"use client";

import { useState } from "react";
import { useGlobalContext } from "@/context/GlobalContext";

export default function Home() {
  const { store, dispatch } = useGlobalContext();
  const [selectedStudentIndex, setSelectedStudentIndex] = useState<string>("");

  const handleSelectStudent = () => {
    if (selectedStudentIndex === "") return;

    // student es una variable que recibe un objeto
    // store.students es un array de objetos, por lo que se accede a cada objeto por su índice
    const student = store.students[Number(selectedStudentIndex)];
    // const student = store.students['1'];
    if (!student) return;

    dispatch({ type: "SET_USER_SELECTED", payload: student });
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Proyecto de ejemplo para context
          </h1>

          <div className="flex w-full max-w-md flex-col gap-3">
            <label
              htmlFor="student"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
            >
              Selecciona un estudiante
            </label>

            <select
              id="student"
              className="rounded-md border border-zinc-300 p-2 text-zinc-900"
              value={selectedStudentIndex}
              onChange={(event) => setSelectedStudentIndex(event.target.value)}
            >
              <option value="">-- Elige un estudiante --</option>
              {store.students.map((student, index) => (
                <option key={student.name} value={index}>
                  {student.name} - {student.country}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSelectStudent}
              className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700"
            >
              Enviar estudiante al store
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
