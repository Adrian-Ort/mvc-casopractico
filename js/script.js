// ============================ SCRIPT PRINCIPAL ============================
// Crea instancias de Modelo, Vista y Controlador y arranca la app.

// Esperamos a que el DOM esté listo (jQuery)
$(function(){
  // 1) Creamos el Modelo (datos)
  const model = new window.UserModel(); // Maneja la consulta a la API y guarda "users"

  // 2) Creamos la Vista (interfaz)
  const view = new window.UserView();   // Render de tabla + mensajes + eventos UI

  // 3) Creamos el Controlador (pega modelo y vista)
  const controller = new window.UserController(model, view);

  // 4) Disparamos el flujo: consultar y pintar usuarios
  controller.fetchAndDisplayUsers();
});
