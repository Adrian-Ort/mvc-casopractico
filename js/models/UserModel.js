// ============================ MODELO ============================
// Responsabilidad: obtener y almacenar los datos (no toca el DOM).
// Aquí usamos Fetch API para consultar la API pública JSONPlaceholder.

(function(global){
  // Definimos la clase UserModel en un IIFE para no contaminar el scope global
  class UserModel {
    constructor(){
      // Arreglo donde guardaremos los usuarios obtenidos de la API
      this.users = []; // <- estado del modelo
    }

    // Método asíncrono que consulta la API y guarda el resultado
    async fetchUsers(){
      // URL del recurso que expone JSONPlaceholder con usuarios de ejemplo
      const url = 'https://jsonplaceholder.typicode.com/users';

      // Hacemos la petición con fetch y esperamos la respuesta
      const response = await fetch(url);

      // Si la respuesta no es 2xx, lanzamos un error para que lo maneje el controlador
      if(!response.ok){
        throw new Error('Error al consultar la API: ' + response.status + ' ' + response.statusText);
      }

      // Convertimos el cuerpo a JSON y lo almacenamos en el estado del modelo
      this.users = await response.json();

      // Devolvemos los usuarios por conveniencia
      return this.users;
    }

    // Método de solo lectura para obtener el estado actual
    getUsers(){
      return this.users;
    }
  }

  // Exponemos el modelo en el objeto global (window) para que otras capas lo usen
  global.UserModel = UserModel;

})(window);
