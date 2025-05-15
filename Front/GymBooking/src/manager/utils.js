import dayjs from 'dayjs';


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

export function getAvailableTimes(serviceDuration, selectedDate) {
  const startTime = 8 * 60;  
  const endTime = 20 * 60;   
  const availableTimes = [];


  const datePart = selectedDate.split("T")[0]; 
  for (let time = startTime; time + serviceDuration <= endTime; time += serviceDuration) {
    const hour = Math.floor(time / 60);      
    const minute = time % 60;                

    const formattedTime = `${hour < 10 ? '0' + hour : hour}:${minute < 10 ? '0' + minute : minute}`;

    const fullDateTime = `${datePart}T${formattedTime}:00`;

    availableTimes.push({ value: fullDateTime, label: formattedTime });
  }

  return availableTimes;
}

export const generateTimeSlots = (durationMinutes) => {
  const slots = [];
  const startHour = 8;
  const endHour = 20;

  let current = new Date();
  current.setHours(startHour, 0, 0, 0);

  while (current.getHours() < endHour) {
    const end = new Date(current.getTime() + durationMinutes * 60 * 1000);
    if (end.getHours() > endHour || (end.getHours() === endHour && end.getMinutes() > 0)) break;

    const format = (date) => date.toTimeString().slice(0, 5); 
    slots.push({
      label: `${format(current)} - ${format(end)}`,
      value: format(current),
    });
    current = new Date(current.getTime() + durationMinutes * 60 * 1000);
  }

  return slots;
};

export const adaptAppointmentInitialValues = (appointment) => {
  if (!appointment) return {};

  const start = dayjs(appointment.start);

  return {
    id: appointment.id,
    user_id: appointment.user_id,
    service_id: appointment.service_id,
    day: start,
    time: start.format('HH:mm'),
  };
};


