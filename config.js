// ============================================================
//  CONFIGURACIÓN DE LA PÁGINA (puedes editar este archivo)
//  Cambia solo el texto que está entre comillas.
// ============================================================
window.CONFIG = {
  // (29/12) Botón "Actualizar ventas" (pestaña Ventas): manda un aviso SIN datos; la PC del corte lo revisa cada 2 min
  temaActualizar: "",   // (29/12) apagado: ntfy.sh bloquea avisos desde páginas; se cambia a Google Form

  // Títulos que se ven en la página
  titulo: "Megacable",
  empresa: "Callcom · Corte por intervalo",
  nota: "",

  // Nombres de las pestañas
  pestanaIntervalo: "Intervalo general",
  pestanaResumen: "Resumen",
  pestanaSupervisor: "Por supervisor",

  // Archivo de datos que genera corte_web.py
  datos: "datos.csv",

  // Campañas que se muestran por separado.
  // "nombre" = como viene en la columna canal (Resumen); "titulo" = como se ve.
  // El TOTAL siempre suma todos los canales.
  campanas: [
    { nombre: "Social Selling", titulo: "Social Selling" },
    { nombre: "Google", titulo: "Google" }
  ],

  // Cada cuántos minutos la página vuelve a leer los datos
  refrescarMinutos: 5
};
