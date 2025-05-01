import { Pencil, Trash2 } from 'lucide-react';
import { TABLES } from './ENUMData';
import CRUD from './CRUD';
import AlertManager from './AlertManager';

class DataAdapter {
  static toSlotData(tableConfig, rawData = [], onAction = () => {}) {
    const { table, id: idKey } = tableConfig;

    switch (table) {
      case TABLES.USERS.table:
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
              onClick: () => DataAdapter.#openDeleteConfirm(table, user[idKey]),
            },
          ],
        }));

      case TABLES.SERVICES.table:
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
              onClick: () => DataAdapter.#openDeleteConfirm(table, service[idKey]),
            },
          ],
        }));

      case TABLES.TAGS.table:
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
              onClick: () => DataAdapter.#openDeleteConfirm(table, tag[idKey]),
            },
          ],
        }));

      default:
        return [];
    }
  }

  static #openDeleteConfirm(table, id) {
    AlertManager.confirm({
      title: '¿Eliminar registro?',
      content: 'Esta acción no se puede deshacer.',
      onOk: async () => {
        const res = await CRUD.delete(table, id);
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
