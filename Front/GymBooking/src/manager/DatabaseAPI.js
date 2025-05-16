import axios from 'axios';
import ApiResponse from './ApiResponse.js';

const urlAPI = "http://localhost:8000";

const getAuthHeaders = () => {
  const token = localStorage.getItem('access_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

class DatabaseAPI {
  static async get(tableId, id) {
    try {
      const res = await axios.get(`${urlAPI}/${tableId}/${id}`, {
        headers: getAuthHeaders(),
      });
      return ApiResponse.success(res.data, `Datos obtenidos de ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al obtener ${tableId} con ID ${id}`);
    }
  }

  static async getAll(tableId) {
    try {
      const res = await axios.get(`${urlAPI}/${tableId}?page_num=1&page_size=100`, {
        headers: getAuthHeaders(),
      });
      return ApiResponse.success(res.data, `Registros obtenidos de ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al obtener todos los registros de ${tableId}`);
    }
  }

  static async getAllFilter(tableId, page = 1, maxPageSize = 10) {
    try {
      console.log(`${urlAPI}/${tableId}?page_num=${page}&page_size=${maxPageSize}`);
      const res = await axios.get(`${urlAPI}/${tableId}?page_num=${page}&page_size=${maxPageSize}`, {
        headers: getAuthHeaders(),
      });
      console.log(res.data);
      return ApiResponse.success(res.data, `Registros obtenidos de ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al obtener todos los registros de ${tableId}`);
    }
  }

  static async insert(tableId, data) {
    console.log(data);
    try {
      tableId = tableId === "users" ? "users/register" : tableId;
      const res = await axios.post(`${urlAPI}/${tableId}`, data, {
        headers: getAuthHeaders(),
      });
      return ApiResponse.success(res.data, `Registro insertado en ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al insertar en ${tableId}`);
    }
  }

  static async update(tableId, id, data) {
    try {
      const res = await axios.put(`${urlAPI}/${tableId}/${id}`, data, {
        headers: getAuthHeaders(),
      });
      return ApiResponse.success(res.data, `Registro actualizado en ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al actualizar ${tableId} con ID ${id}`);
    }
  }

  static async delete(tableId, id) {
    try {
      const res = await axios.delete(`${urlAPI}/${tableId}/${id}`, {
        headers: getAuthHeaders(),
      });
      return ApiResponse.success(res.data, `Registro eliminado de ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al eliminar de ${tableId} con ID ${id}`);
    }
  }

  static async createBookingFromFormData(formData) {
    try {
      const { user_id, service_id, day, time } = formData;
      const parsedDay = new Date(day); 

      const yyyy = parsedDay.getFullYear();
      const mm = String(parsedDay.getMonth() + 1).padStart(2, '0');
      const dd = String(parsedDay.getDate()).padStart(2, '0');

      const formattedDay = `${yyyy}-${mm}-${dd}`;
      const start = `${formattedDay}T${time}:00`; 

      const payload = {
        service_id,
        start,
        num_attendees: 1,
        user_id,
      };

      const res = await axios.post(
        `${urlAPI}/bookings`,
        payload,
        {
          headers: getAuthHeaders(),
        }
      );

      console.log('Reserva creada:', res.data);
      return ApiResponse.success(res.data, 'Reserva creada exitosamente');
    } catch (error) {
      console.error('Error al crear reserva:', error.response?.data || error.message);
      return ApiResponse.error(error, 'Error al crear la reserva');
    }
  }

}

export default DatabaseAPI;
