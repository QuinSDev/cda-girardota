// Lógica pura del formulario de turno (sin DOM) para poder probarla.
export type Datos = { tipo: string; servicio: string; placa: string; nombre: string; fecha: string; hora: string };

export const normalizarPlaca = (s: string) => s.toUpperCase().replace(/[\s-]/g, '');

// Particular/público: ABC123. Remolques y semirremolques: R12345 / S12345.
const PLACA = /^([A-Z]{3}\d{3}|[RS]\d{5})$/;

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function validar(d: Datos, ahora: Date): Record<string, string> {
  const e: Record<string, string> = {};
  if (!d.tipo) e.tipo = 'Elige el tipo de vehículo: liviano, pesado o servicio público.';
  if (!d.placa) e.placa = 'Escribe la placa del vehículo.';
  else if (!PLACA.test(d.placa))
    e.placa = 'La placa debe tener 3 letras y 3 números, por ejemplo ABC123. Si es remolque, una R o S y 5 números.';
  if (d.nombre.length < 2) e.nombre = 'Escribe tu nombre para saber a quién esperamos.';
  const hoy = iso(ahora);
  if (!d.fecha) e.fecha = 'Elige el día en que vienes.';
  else if (d.fecha < hoy) e.fecha = 'Esa fecha ya pasó. Elige hoy o un día próximo.';
  if (!d.hora) e.hora = 'Elige la hora a la que llegas.';
  else if (d.fecha === hoy) {
    const [h, m] = d.hora.split(':').map(Number);
    if (h * 60 + m <= ahora.getHours() * 60 + ahora.getMinutes())
      e.hora = 'Esa hora ya pasó hoy. Elige una hora más tarde u otro día.';
  }
  return e;
}

export function fechaLarga(isoFecha: string) {
  const [y, m, d] = isoFecha.split('-').map(Number);
  return new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(y, m - 1, d));
}

export function horaLegible(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return new Intl.DateTimeFormat('es-CO', { hour: 'numeric', minute: '2-digit' }).format(new Date(2000, 0, 1, h, m));
}
