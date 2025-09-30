// ============================ CONTROLADOR ============================
// Responsabilidad: coordinar Modelo y Vista (flujo de datos y eventos).

(function(global){

  class UserController {
    constructor(model, view){
      // Guardamos referencias para usarlas en los métodos
      this.model = model;
      this.view = view;

      // Configuramos listeners de la vista
      this._bindViewEvents();
    }

    // Método principal que orquesta: cargar -> mostrar
    async fetchAndDisplayUsers(){
      try {
        // Indicamos "cargando" en la interfaz
        this.view.showLoading();

        // Pedimos datos al modelo (consulta a la API)
        await this.model.fetchUsers();

        // Tomamos los datos del modelo y se los pasamos a la vista para renderizarlos
        this.view.displayUsers(this.model.getUsers());
      } catch (err) {
        // Si algo falló, mostramos el error en la vista
        this.view.showError(err.message || 'Ocurrió un error inesperado');
      }
    }

    // Configura los enlaces de eventos de la vista a acciones del controlador
    _bindViewEvents(){
      // Recargar fuerza una nueva consulta a la API
      this.view.bindReload(() => this.fetchAndDisplayUsers());

      // Búsqueda: filtramos los usuarios ya cargados y delegamos el render a la vista
      this.view.bindSearch((query) => {
        const q = (query || '').toLowerCase().trim();

        // Obtenemos del modelo el listado completo actual
        const all = this.model.getUsers();

        // Si la caja está vacía, mostramos todo
        if(q.length === 0){
          this.view.displayUsers(all);
          return;
        }

        // Filtramos por varias propiedades
        const filtered = all.filter(u => {
          const city = u?.address?.city ?? '';
          const company = u?.company?.name ?? '';
          return (
            (u.name || '').toLowerCase().includes(q) ||
            (u.username || '').toLowerCase().includes(q) ||
            (u.email || '').toLowerCase().includes(q) ||
            (city).toLowerCase().includes(q) ||
            (company).toLowerCase().includes(q)
          );
        });

        // Mostramos el resultado del filtro
        this.view.displayUsers(filtered);
      });
    }
  }

  // Exponemos el controlador
  global.UserController = UserController;

})(window);
