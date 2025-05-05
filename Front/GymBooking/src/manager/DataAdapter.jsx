import { Pencil, Trash2, CirclePlus } from 'lucide-react';
import Tables from './Global.js';
import DatabaseAPI from './DatabaseAPI.js';
import AlertManager from './AlertManager.js';
import SlotDataRow from '../components/SlotDataRow';

class DataAdapter {
  static toSlotData(tableConfig, rawData = [], onAction = () => {}) {
    const { table, id: idKey } = tableConfig;

    switch (table) {
      case Tables.USERS.table:
        return rawData.map((user) => ({
          image: null,
          title: user.user_name,
          subtitle: user.user_email,
          extraData: user.role,
          actions: [
            {
              icon: <Pencil size={18} />,
              label: 'Editar',
              onClick: () => onAction('edit', user, user,user, idKey),
            },
            {
              icon: <Trash2 size={18} />,
              label: 'Eliminar',
              onClick: () => onAction('delete', user.user_id, user.user_name, null, idKey),
            },
          ],
        }));

      case Tables.SERVICES.table:
        return rawData.map((service) => ({
          image: service.url_profile || 'https://via.placeholder.com/48',
          title: service.service_name,
          subtitle: service.service_desc,
          extraData: `${service.capacity} plazas`,
          actions: [
            {
              icon: <Pencil size={18} />,
              label: 'Editar',
              onClick: () => onAction('edit', service, service,service, idKey),
            },
            {
              icon: <Trash2 size={18} />,
              label: 'Eliminar',
              onClick: () => onAction('delete', service.service_id, service.service_name, null, idKey),
            },
          ],
        }));

        case Tables.APPOINTMENTS.table:
          return rawData.map((appointment) => {
            // const bookingRows = (appointment.bookings || []).map((booking) => ({
            //   image: 'https://via.placeholder.com/48',
            //   title: booking.user_name || `Usuario ${booking.user_id}`,
            //   subtitle: `Reserva ID ${booking.id}`,
            //   extraData: booking.status || '',
            //   actions: [
            //     {
            //       icon: <Trash2 size={18} />,
            //       label: 'Eliminar',
            //       onClick: () => onAction('delete-booking', booking.id, booking.user_id, null, 'booking_id'),
            //     },
            //   ],
            // }));

            const bookingRows = [
              {
                image: 'https://via.placeholder.com/48',
                title: 'Laura Gómez',
                subtitle: 'Reserva ID 101',
                extraData: 'Confirmado',
                actions: [
                  {
                    icon: <Trash2 size={18} />,
                    label: 'Eliminar',
                    onClick: () => onAction('delete-booking', 101, 12, null, 'booking_id'),
                  },
                ],
              },
              {
                image: 'https://via.placeholder.com/48',
                title: 'Carlos Ruiz',
                subtitle: 'Reserva ID 102',
                extraData: 'Pendiente',
                actions: [
                  {
                    icon: <Trash2 size={18} />,
                    label: 'Eliminar',
                    onClick: () => onAction('delete-booking', 102, 13, null, 'booking_id'),
                  },
                ],
              },
            ];
            
        
            return {
              image: 'https://via.placeholder.com/48',
              title: `${appointment.start} - ${appointment.end}`,
              subtitle: `Servicio: ${appointment.service_id}`,
              extraData: '',
              actions: [
                {
                  icon: <CirclePlus size={18} />,
                  label: 'Añadir',
                  onClick: () => onAction('edit', appointment, appointment, appointment, idKey),
                },
                {
                  icon: <Trash2 size={18} />,
                  label: 'Eliminar',
                  onClick: () => onAction('delete', appointment.id, appointment.service_id, null, idKey),
                },
              ],
              children: bookingRows.map((booking, idx) => (
                <SlotDataRow
                  key={`booking-${idx}`}
                  {...booking}
                />
              )),
            };
          });
        

      case Tables.TAGS.table:
        return rawData.map((tag) => ({
          image: 'https://via.placeholder.com/48',
          title: tag.tag_name,
          subtitle: 'Etiqueta de servicio',
          extraData: '',
          actions: [
            {
              icon: <Pencil size={18} />,
              label: 'Editar',
              onClick: () => onAction('edit', tag),
            },
            {
              icon: <Trash2 size={18} />,
              label: 'Eliminar',
              onClick: () => DataAdapter.openDeleteConfirm(idKey, tag[idKey]),
            },
          ],
        }));

      default:
        return [];
    }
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
}

export default DataAdapter;
