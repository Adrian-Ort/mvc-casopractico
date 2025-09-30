// ============================ VISTA ============================
// Responsabilidad: renderizar datos en el DOM (no conoce cómo se obtienen).
// Usamos jQuery para manipular la interfaz de usuario.

(function(global, $){

  class UserView {
    constructor(){
      // Cacheamos selectores para evitar buscarlos repetidamente
      this.$tbody = $('#usersTable tbody');   // <tbody> donde agregaremos filas
      this.$status = $('#status');            // Mensajes (cargando, error, vacío)
      this.$search = $('#search');            // Caja de búsqueda
      this.$reloadBtn = $('#reloadBtn');      // Botón para recargar
    }

    // Muestra un mensaje de "cargando..."
    showLoading(){
      this.$status
        .removeClass('error')
        .text('Cargando usuarios…');
      this.$tbody.empty(); // Limpiamos la tabla mientras llegan los datos
    }

    // Muestra un error
    showError(message){
      this.$status
        .addClass('error')
        .text(message);
      this.$tbody.empty();
    }

    // Limpia el estado/errores
    clearStatus(){
      this.$status.removeClass('error').empty();
    }

    // Renderiza la tabla a partir de un arreglo de usuarios
    displayUsers(users){
      // Si no hay usuarios, mostramos un estado vacío
      if(!users || users.length === 0){
        this.$tbody.html('<tr><td class="empty" colspan="6">Sin resultados</td></tr>');
        this.clearStatus();
        return;
      }

      // Construimos las filas de la tabla de forma eficiente
      const rows = users.map(u => {
        // Desestructuramos datos con seguridad (algunas propiedades pueden ser null)
        const city = u?.address?.city ?? '-';
        const company = u?.company?.name ?? '-';

        return `
          <tr>
            <td>${u.name}</td>
            <td>${u.username}</td>
            <td><a href="mailto:${u.email}">${u.email}</a></td>
            <td>${u.phone}</td>
            <td>${city}</td>
            <td>${company}</td>
          </tr>
        `;
      }).join('');

      // Inyectamos el HTML generado y limpiamos el estado
      this.$tbody.html(rows);
      this.clearStatus();
    }

    // Vincula el click del botón de recarga a un "handler" que nos pase el controlador
    bindReload(handler){
      this.$reloadBtn.on('click', () => handler());
    }

    // Vincula el input de búsqueda a un handler que recibe el texto
    bindSearch(handler){
      this.$search.on('input', (e) => handler(e.target.value));
    }
  }

  // Exponemos la vista para que el controlador la use
  global.UserView = UserView;

})(window, jQuery);
