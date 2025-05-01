import { Pencil, Trash2 } from 'lucide-react';
import Tables from './Global.js';
import DatabaseAPI from './DatabaseAPI.js';
import AlertManager from './AlertManager.js';

class DataAdapter {
  static toSlotData(tableConfig, rawData = [], onAction = () => {}) {
    const { table, id: idKey } = tableConfig;

    switch (table) {
      case Tables.USERS.table:
        return rawData.map((user) => ({
          image: 'https://via.placeholder.com/48',
          title: user.user_name,
          subtitle: `Cliente desde ${new Date().getFullYear()}`,
          extraData: user.user_email,
          actions: [
            {
              icon: <Pencil size={18} />,
              label: 'Editar',
              onClick: () => onAction('edit', user),
            },
            {
              icon: <Trash2 size={18} />,
              label: 'Eliminar',
              onClick: () => DataAdapter.openDeleteConfirm(idKey, user[idKey]),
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
              onClick: () => onAction('edit', service),
            },
            {
              icon: <Trash2 size={18} />,
              label: 'Eliminar',
              onClick: () => DataAdapter.openDeleteConfirm(idKey, service[idKey]),
            },
          ],
        }));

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

  static openDeleteConfirm(tableId, id) {
    AlertManager.confirm({
      title: `¿Eliminar registro de ${id}?`,
      content: 'Esta acción no se puede deshacer.',
      onOk: async () => {
        const res = await DatabaseAPI.delete(tableId, id);
        if (res.success) {
          AlertManager.toast('success', res.message);
        } else {
          AlertManager.toast('error', res.message);
        }
      },
      onCancel: () => console.log('Cancelado'),
    });
  }

  static openUpdateConfirm(tableId, id, data) {
    AlertManager.confirm({
      title: `¿Actualizar registro de ${id}?`,
      content: 'Esta acción no se puede deshacer.',
      onOk: async () => {
        const res = await DatabaseAPI.update(tableId, id, data);
        if (res.success) {
          AlertManager.toast('success', res.message);
        } else {
          AlertManager.toast('error', res.message);
        }
      },
      onCancel: () => console.log('Cancelado'),
    });
  }
}

export default DataAdapter;
