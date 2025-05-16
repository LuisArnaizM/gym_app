import { Pencil, Trash2, CirclePlus } from 'lucide-react';
import { extractDateAndHours } from './utils.js';
import Tables from './Global.js';
import DatabaseAPI from './DatabaseAPI.js';
import AlertManager from './AlertManager.js';
import SlotDataRow from '../components/SlotDataRow';

class DataAdapter {
  static toSlotData(tableConfig, rawData = [], onAction = () => {}, total = 0) {
    const { table, id: idKey } = tableConfig;
    let adaptedData = [];
    switch (table) {
      case Tables.USERS.table:
        adaptedData = rawData.map((user) => ({
          image: '',
          title: user.name,
          subtitle: user.email,
          extraData: user.role,
          actions: [
            {
              icon: <Pencil size={18} />,
              label: 'Editar',
              onClick: () => onAction('edit', user.id, user, user, idKey),
            },
            {
              icon: <Trash2 size={18} />,
              label: 'Eliminar',
              onClick: () => onAction('delete', user.id, user.name, null, idKey),
            },
          ],
        }));
        break;

      case Tables.SERVICES.table:
        adaptedData = rawData.map((service) => ({
          image: `${service.url_profile}`,
          title: service.name,
          subtitle: service.desc,
          extraData: `${service.capacity} plazas`,
          actions: [
            {
              icon: <Pencil size={18} />,
              label: 'Editar',
              onClick: () => onAction('edit', service.id, service, service, idKey),
            },
            {
              icon: <Trash2 size={18} />,
              label: 'Eliminar',
              onClick: () => onAction('delete', service.id, service.name, null, idKey),
            },
          ],
        }));
        break;

      case Tables.APPOINTMENTS.table:
        adaptedData = rawData.map((appointment) => {
          const bookingRows =
            (appointment.bookings || []).length > 0
              ? appointment.bookings.map((booking) => ({
                  image: '',
                  title: `${booking.user.name}`,
                  subtitle: `${booking.user.email}`,
                  extraData: `${booking.num_attendees} Asistentes`,
                  actions: [
                    {
                      icon: <Trash2 size={18} />,
                      label: 'Eliminar',
                      onClick: () =>
                        onAction('delete', booking.id, booking.user.name, null, 'bookings'),
                    },
                  ],
                }))
              : [
                  {
                    image: null,
                    title: 'No hay reservas',
                    subtitle: '',
                    extraData: '',
                    actions: [],
                  },
                ];

          const dates = extractDateAndHours(appointment.start, appointment.end);

          return {
            image: `${appointment.service.url_profile}`,
            title: `${appointment.service.name}`,
            subtitle: `${dates.date}  ${dates.startTime}-${dates.endTime}`,
            extraData: `${appointment.bookings.length} Reservas`,
            actions: [
              {
                icon: <CirclePlus size={18} />,
                label: 'Añadir',
                onClick: () => onAction('edit', appointment, appointment, appointment, idKey),
              },
              {
                icon: <Trash2 size={18} />,
                label: 'Eliminar',
                onClick: () => onAction('delete', appointment.id, appointment.service.name, null, idKey),
              },
            ],
            children: bookingRows.map((booking, idx) => (
              <SlotDataRow key={`booking-${idx}`} {...booking} />
            )),
          };
        });
        break;

      default:
        adaptedData = [];
    }

    return {
      adaptedData,
      total,
    };
  }

  static async insertItem(tableId, data) {
    const res = await DatabaseAPI.insert(tableId, data);
    if (res.success) {
      AlertManager.toast('success', res.message);
    } else {
      AlertManager.toast('error', res.message);
    }
  }

  static openDeleteConfirm(tableId, id, name, onSuccess) {
    AlertManager.confirm({
      title: `¿Eliminar registro de ${name}?`,
      content: 'Esta acción no se puede deshacer.',
      onOk: async () => {
        const res = await DatabaseAPI.delete(tableId, id);
        if (res.success) {
          AlertManager.toast('success', res.message);
          if (onSuccess) onSuccess();
        } else {
          AlertManager.toast('error', res.message);
        }
      },
      onCancel: () => console.log('Cancelado'),
    });
  }

  static openUpdateConfirm(tableId, id, data, onSuccess) {
    AlertManager.confirm({
      title: `¿Actualizar registro de ${tableId}?`,
      content: 'Esta acción no se puede deshacer.',
      onOk: async () => {
        const res = await DatabaseAPI.update(tableId, id, data);
        if (res.success) {
          AlertManager.toast('success', res.message);
          if (onSuccess) onSuccess();
        } else {
          AlertManager.toast('error', res.message);
        }
      },
      onCancel: () => console.log('Cancelado'),
    });
  }

  static createBookingFromFormData(data, onSuccess) {
    AlertManager.confirm({
      title: `¿Quieres crear esta cita?`,
      content: 'Los usuarios podran reservar esta por la web',
      onOk: async () => {
        const res = await DatabaseAPI.createBookingFromFormData(data);
        if (res.success) {
          AlertManager.toast('success', res.message);
          if (onSuccess) onSuccess();
        } else {
          AlertManager.toast('error', res.message);
        }  
          
      },
      onCancel: () => console.log('Cancelado'),
    });
  }
}

export default DataAdapter;
