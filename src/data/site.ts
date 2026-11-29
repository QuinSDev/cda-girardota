// Datos reales del CDA, definidos una sola vez.
export const WHATSAPP = '573006214509';
export const WHATSAPP_VISIBLE = '300 621 4509';
export const ONAC = '22-CDA-070';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=CDA+Livianos+y+Pesados+Girardota+Autopista+Norte';

export const waLink = (mensaje: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

export const SECCIONES = [
  { id: 'vehiculo', label: 'Tu vehículo' },
  { id: 'pista', label: 'La pista' },
  { id: 'respaldo', label: 'Respaldo' },
  { id: 'antes', label: 'Antes de venir' },
  { id: 'llegar', label: 'Cómo llegar' },
];
