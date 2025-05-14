import axios from 'axios';
import ApiResponse from './ApiResponse.js';

const urlAPI = "http://localhost:8000";

// ✅ Función para obtener headers con el token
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

  static async getAllFilter(tableId, query = '', page = 1, maxPageSize = 10) {
    try {
      console.log(tableId, query, page, maxPageSize);
      console.log(`${urlAPI}/${tableId}?q=${query}&page_num=${page}&page_size=${maxPageSize}`);
      const res = await axios.get(`${urlAPI}/${tableId}?q=${query}&page_num=${page}&page_size=${maxPageSize}`, {
        headers: getAuthHeaders(),
      });
      return ApiResponse.success(res.data, `Registros obtenidos de ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al obtener todos los registros de ${tableId}`);
    }
  }

  static async insert(tableId, data) {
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
}

export default DatabaseAPI;
