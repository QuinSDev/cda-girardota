// Prueba mínima de la validación del turno: node --experimental-strip-types scripts/turno.test.mjs
import assert from 'node:assert/strict';
import { validar, normalizarPlaca } from '../src/scripts/turno.ts';

const ahora = new Date(2026, 10, 28, 10, 0); // 28 nov 2026, 10:00
const ok = { tipo: 'liviano', servicio: 'x', placa: 'ABC123', nombre: 'Ana', fecha: '2026-11-29', hora: '08:00' };

assert.deepEqual(validar(ok, ahora), {});
assert.equal(normalizarPlaca('abc-12 3'), 'ABC123');
assert.ok(validar({ ...ok, placa: 'AB1234' }, ahora).placa);
assert.deepEqual(validar({ ...ok, placa: 'R12345' }, ahora), {});
assert.ok(validar({ ...ok, fecha: '2026-11-27' }, ahora).fecha, 'fecha pasada');
assert.ok(validar({ ...ok, fecha: '2026-11-28', hora: '09:30' }, ahora).hora, 'hora pasada hoy');
assert.deepEqual(validar({ ...ok, fecha: '2026-11-28', hora: '11:00' }, ahora), {});
assert.equal(Object.keys(validar({ tipo: '', servicio: '', placa: '', nombre: '', fecha: '', hora: '' }, ahora)).length, 5);
console.log('turno: ok');
