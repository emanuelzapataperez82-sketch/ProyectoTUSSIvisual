/* ==========================================================
   funciones.js - Lógica compartida de todas las páginas
   - Inicio de sesión (simulado) en ventana modal
   - Tabla con el listado asignado por el instructor
   - Validación de formularios de contacto y registro
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Datos de demostración ---------- */
  // Credenciales de DEMO. No es autenticación real: sirve para la práctica.
  const USUARIO_DEMO = { usuario: 'aprendiz', clave: 'SENA2026' };

  // Listado de ejemplo. Reemplazar por el listado asignado por el instructor.
  const LISTADO_INSTRUCTOR = [
    { nombre: 'Nombre Apellido 1', documento: '1000000001', rol: 'Aprendiz' },
    { nombre: 'Nombre Apellido 2', documento: '1000000002', rol: 'Aprendiz' },
    { nombre: 'Nombre Apellido 3', documento: '1000000003', rol: 'Aprendiz' },
    { nombre: 'Nombre Apellido 4', documento: '1000000004', rol: 'Instructor' },
    { nombre: 'Nombre Apellido 5', documento: '1000000005', rol: 'Aprendiz' }
  ];

  const CLAVE_SESION = 'sesionActiva';

  /* ---------- Utilidades de validación ---------- */
  const validarEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const validarTelefono = (v) => /^\d{7,10}$/.test(v.replace(/[\s-]/g, ''));
  const validarDocumento = (v) => /^\d{6,12}$/.test(v);

  /**
   * Marca cada campo como válido o inválido según su regla.
   * reglas: [ [idDelCampo, funcionDeValidacion(valor, campo)], ... ]
   * Devuelve true si todos los campos son válidos.
   */
  function validarFormulario(reglas) {
    let todoValido = true;
    reglas.forEach(([id, regla]) => {
      const campo = document.getElementById(id);
      const ok = Boolean(regla(campo.value.trim(), campo));
      campo.classList.toggle('is-valid', ok);
      campo.classList.toggle('is-invalid', !ok);
      todoValido = todoValido && ok;
    });
    return todoValido;
  }

  /** Quita los estados de validación de un formulario. */
  function limpiarValidacion(form) {
    form.reset();
    form.querySelectorAll('.is-valid, .is-invalid').forEach((el) => {
      el.classList.remove('is-valid', 'is-invalid');
    });
  }

  /** Muestra un mensaje dentro de un contenedor con una clase de Bootstrap. */
  function mostrarMensaje(id, texto, tipo) {
    const caja = document.getElementById(id);
    if (!caja) return;
    caja.className = `alert alert-${tipo} mb-0`;
    caja.textContent = texto;
  }

  /* ---------- Sesión y tabla de usuarios ---------- */
  const sesionActiva = () => sessionStorage.getItem(CLAVE_SESION) === 'si';

  function renderizarTabla() {
    const cuerpo = document.getElementById('cuerpoTabla');
    if (!cuerpo) return;
    cuerpo.innerHTML = LISTADO_INSTRUCTOR
      .map((p, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${p.nombre}</td>
          <td>${p.documento}</td>
          <td><span class="badge text-bg-secondary">${p.rol}</span></td>
        </tr>`)
      .join('');
  }

  /** Muestra u oculta la tabla y los botones de sesión según el estado. */
  function actualizarSesion() {
    const activa = sesionActiva();

    const panel = document.getElementById('panelUsuarios');
    if (panel) {
      panel.classList.toggle('d-none', !activa);
      if (activa) renderizarTabla();
    }

    document.getElementById('btnAbrirLogin')?.classList.toggle('d-none', activa);
    document.getElementById('btnCerrarSesion')?.classList.toggle('d-none', !activa);
  }

  /* ---------- Inicio de sesión (modal) ---------- */
  const formLogin = document.getElementById('formLogin');
  if (formLogin) {
    formLogin.addEventListener('submit', (e) => {
      e.preventDefault();
      const usuario = document.getElementById('loginUsuario').value.trim();
      const clave = document.getElementById('loginClave').value;
      const correcto = usuario === USUARIO_DEMO.usuario && clave === USUARIO_DEMO.clave;

      if (!correcto) {
        document.getElementById('mensajeLogin').classList.remove('d-none');
        document.getElementById('mensajeLogin').textContent = 'Usuario o contraseña incorrectos. Revisa los datos de demostración.';
        return;
      }

      sessionStorage.setItem(CLAVE_SESION, 'si');
      document.getElementById('mensajeLogin').classList.add('d-none');
      limpiarValidacion(formLogin);
      bootstrap.Modal.getOrCreateInstance(document.getElementById('modalLogin')).hide();

      // Si estamos fuera de Inicio, llevamos al usuario a la tabla.
      if (!document.getElementById('panelUsuarios')) {
        window.location.href = 'index.html';
        return;
      }
      actualizarSesion();
      document.getElementById('panelUsuarios').scrollIntoView({ behavior: 'smooth' });
    });
  }

  document.getElementById('btnCerrarSesion')?.addEventListener('click', () => {
    sessionStorage.removeItem(CLAVE_SESION);
    actualizarSesion();
  });

  /* ---------- Formulario de contacto ---------- */
  const formContacto = document.getElementById('formContacto');
  if (formContacto) {
    formContacto.addEventListener('submit', (e) => {
      e.preventDefault();
      const valido = validarFormulario([
        ['nombre', (v) => v.length >= 3],
        ['correo', validarEmail],
        ['telefono', validarTelefono],
        ['mensaje', (v) => v.length >= 10]
      ]);
      if (!valido) return;

      const nombre = document.getElementById('nombre').value.trim();
      mostrarMensaje('mensajeContacto', `Gracias, ${nombre}. Recibimos tu mensaje y te responderemos pronto.`, 'success');
      limpiarValidacion(formContacto);
    });
  }

  /* ---------- Formulario de registro ---------- */
  const formRegistro = document.getElementById('formRegistro');
  if (formRegistro) {
    formRegistro.addEventListener('submit', (e) => {
      e.preventDefault();
      const valido = validarFormulario([
        ['nombreCompleto', (v) => v.split(/\s+/).length >= 2],
        ['documento', validarDocumento],
        ['correoRegistro', validarEmail],
        ['usuarioRegistro', (v) => v.length >= 4],
        ['claveRegistro', (v) => v.length >= 8],
        ['confirmarClave', (v) => v.length > 0 && v === document.getElementById('claveRegistro').value]
      ]);
      if (!valido) {
        mostrarMensaje('mensajeRegistro', 'Revisa los campos marcados en rojo.', 'danger');
        return;
      }
      mostrarMensaje('mensajeRegistro', 'Registro enviado. Ya puedes iniciar sesión con tu usuario.', 'success');
      limpiarValidacion(formRegistro);
    });
  }

  /* ---------- Arranque ---------- */
  actualizarSesion();
});
