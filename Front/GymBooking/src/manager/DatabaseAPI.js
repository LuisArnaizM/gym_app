import axios from 'axios';
import ApiResponse from './ApiResponse.js';

const urlAPI = "http://localhost:4000/api";

class DatabaseAPI {
  static async get(tableId, id) {
    try {
      const res = await axios.get(`${urlAPI}/${tableId}/${id}`);
      return ApiResponse.success(res.data, `Datos obtenidos de ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al obtener ${tableId} con ID ${id}`);
    }
  }

  static async getAll(tableId, query = '', page = 1) {
    try {
      const res = await axios.get(`${urlAPI}/${tableId}?q=${query}&page=${page}`);
      return ApiResponse.success(res.data, `Registros obtenidos de ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al obtener todos los registros de ${tableId}`);
    }
  }

  static async insert(tableId, data) {
    try {
      const res = await axios.post(`${urlAPI}/${tableId}`, data);
      return ApiResponse.success(res.data, `Registro insertado en ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al insertar en ${tableId}`);
    }
  }

  static async update(tableId, id, data) {
    try {
      const res = await axios.put(`${urlAPI}/${tableId}/${id}`, data);
      return ApiResponse.success(res.data, `Registro actualizado en ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al actualizar ${tableId} con ID ${id}`);
    }
  }

  static async delete(tableId, id) {
    try {
      const res = await axios.delete(`${urlAPI}/${tableId}/${id}`);
      return ApiResponse.success(res.data, `Registro eliminado de ${tableId}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al eliminar de ${tableId} con ID ${id}`);
    }
  }
}

export default DatabaseAPI;
