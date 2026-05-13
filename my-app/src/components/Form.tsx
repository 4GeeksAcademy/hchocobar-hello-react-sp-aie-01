"use client";

import { FormEvent, useState } from "react";

type ContactFormData = {
	nombre: string;
	correo: string;
	mensaje: string;
};

const initialFormData: ContactFormData = {
	nombre: "",
	correo: "",
	mensaje: "",
};

export default function Form() {
	const [formData, setFormData] = useState<ContactFormData>(initialFormData);
	const [enviado, setEnviado] = useState(false);

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		if (!formData.nombre || !formData.correo || !formData.mensaje) {
			return;
		}

		setEnviado(true);
		setFormData(initialFormData);
	}

	return (
		<section className="w-full max-w-xl rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
			<h2 className="text-2xl font-semibold text-gray-900">Formulario de contacto</h2>
			<p className="mt-2 text-sm text-gray-600">Completa tus datos y te responderemos pronto.</p>

			<form className="mt-6 space-y-4" onSubmit={handleSubmit}>
				<div>
					<label htmlFor="nombre" className="mb-1 block text-sm font-medium text-gray-700">
						Nombre
					</label>
					<input
						id="nombre"
						type="text"
						value={formData.nombre}
						onChange={(event) => setFormData({ ...formData, nombre: event.target.value })}
						className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-gray-500"
						placeholder="Tu nombre"
						required
					/>
				</div>

				<div>
					<label htmlFor="correo" className="mb-1 block text-sm font-medium text-gray-700">
						Correo
					</label>
					<input
						id="correo"
						type="email"
						value={formData.correo}
						onChange={(event) => setFormData({ ...formData, correo: event.target.value })}
						className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-gray-500"
						placeholder="correo@ejemplo.com"
						required
					/>
				</div>

				<div>
					<label htmlFor="mensaje" className="mb-1 block text-sm font-medium text-gray-700">
						Mensaje
					</label>
					<textarea
						id="mensaje"
						value={formData.mensaje}
						onChange={(event) => setFormData({ ...formData, mensaje: event.target.value })}
						className="min-h-28 w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-gray-500"
						placeholder="Escribe tu mensaje"
						required
					/>
				</div>

				<button
					type="submit"
					className="rounded-md bg-gray-900 px-4 py-2 font-medium text-white transition hover:bg-gray-700"
				>
					Enviar
				</button>
			</form>

			{enviado ? (
				<p className="mt-4 rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
					Mensaje enviado correctamente.
				</p>
			) : null}
		</section>
	);
}