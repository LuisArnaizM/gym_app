/**
 * Toma dos strings ISO (YYYY-MM-DDTHH:mm:ss) y devuelve un objeto 
 * con la fecha y las horas sin segundos.
 *
 * @param {string} startIso - Fecha de inicio en formato ISO (p.ej. "2025-05-10T18:25:57")
 * @param {string} endIso   - Fecha de fin    en formato ISO (p.ej. "2025-05-10T20:25:57")
 * @returns {{ date: string, startTime: string, endTime: string }}
 */
export function extractDateAndHours(startIso, endIso) {
  const [dateIso, startTimeFull] = startIso.split('T');
  const [, endTimeFull]          = endIso.split('T');

  const [year, month, day] = dateIso.split('-');

  const date = `${day}-${month}-${year}`;

  const startTime = startTimeFull.slice(0, 5);
  const endTime   = endTimeFull.slice(0, 5);

  return { date, startTime, endTime };
}