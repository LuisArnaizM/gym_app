const Tables = {
  SERVICES: {
    table: 'fv_services',
    id: 'service_id',
  },
  USERS: {
    table: 'fv_users',
    id: 'user_id',
  },
  TAGS: {
    table: 'fv_tags',
    id: 'tag_id',
  },
  BOOKINGS: {
    table: 'fv_booking',
    id: 'booking_id',
  },
  APPOINTMENTS: {
    table: 'fv_appointments',
    id: 'appointment_id',
  },
  TIMETABLE: {
    table: 'fv_timetable',
    id: 'timetable_id',
  },
  SERVICE_TAG: {
    table: 'fv_service_tag',
    id: null, // tabla puente sin id único
  },
};

export default Tables;