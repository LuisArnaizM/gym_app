// utils/CRUD.js
import axios from 'axios';
import ApiResponse from './ApiResponse';

const urlAPI = "";

class CRUD {
  static async get(table, id) {
    try {
      const res = await axios.get(`${urlAPI}/${table}/${id}`);
      return ApiResponse.success(res.data, `Datos obtenidos de ${table}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al obtener ${table} con ID ${id}`);
    }
  }

  static async getAll(table, query = '', page = 1) {
    try {
      const res = await axios.get(`${urlAPI}/${table}?q=${query}&page=${page}`);
      return ApiResponse.success(res.data, `Registros obtenidos de ${table}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al obtener todos los registros de ${table}`);
    }
  }

  static async insert(table, data) {
    try {
      const res = await axios.post(`${urlAPI}/${table}`, data);
      return ApiResponse.success(res.data, `Registro insertado en ${table}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al insertar en ${table}`);
    }
  }

  static async update(table, id, data) {
    try {
      const res = await axios.put(`${urlAPI}/${table}/${id}`, data);
      return ApiResponse.success(res.data, `Registro actualizado en ${table}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al actualizar ${table} con ID ${id}`);
    }
  }

  static async delete(table, id) {
    try {
      const res = await axios.delete(`${urlAPI}/${table}/${id}`);
      return ApiResponse.success(res.data, `Registro eliminado de ${table}`);
    } catch (err) {
      return ApiResponse.error(err, `Error al eliminar de ${table} con ID ${id}`);
    }
  }
}

export default CRUD;
