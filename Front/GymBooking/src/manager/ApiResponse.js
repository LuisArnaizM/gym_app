class ApiResponse {
    static success(data, message = 'Operación exitosa') {
      return {
        success: true,
        data,
        message,
      };
    }
  
    static error(err, message = 'Ocurrió un error') {
      return {
        success: false,
        data: null,
        message,
        error: err?.response?.data || err.message || err,
      };
    }
  }
  
  export default ApiResponse;