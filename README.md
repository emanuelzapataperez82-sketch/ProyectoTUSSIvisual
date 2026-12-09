# ReparaYa Hogar: sitio web dinÃ¡mico y responsivo

**Aprendiz:** Emanuel
**Ficha:** 3606077
**Programa:** TecnologÃ­a en AnÃ¡lisis y Desarrollo de Software (SENA)
**Competencia:** HTML-CSS-GIT-Framework
**Proyecto:** Sitio web de servicio tÃ©cnico y reparaciones a domicilio
**Fecha:** diciembre de 2026

---

## 1. DescripciÃ³n

Sitio web de varias pÃ¡ginas para un servicio tÃ©cnico a domicilio. EstÃ¡ construido con **Bootstrap 5.3.3** como framework CSS (cargado desde CDN), con un archivo de estilos propio (`css/estilos.css`) y lÃ³gica en JavaScript (`js/funciones.js`). Es responsivo y se controla con Git y GitHub.

### Funcionalidades

| Requisito del instructor | DÃ³nde estÃ¡ |
|---|---|
| Barra de navegaciÃ³n principal | Presente en todas las pÃ¡ginas (`navbar` de Bootstrap) |
| Inicio | `index.html` |
| Sobre nosotros: misiÃ³n, visiÃ³n, objetivos e historia | `nosotros.html` |
| Productos o servicios: galerÃ­a, cards y carrusel | `productos.html` |
| ContÃ¡ctanos: nombre, correo, telÃ©fono y mensaje | `contacto.html` |
| Inicio de sesiÃ³n en ventana modal | Modal `#modalLogin` en todas las pÃ¡ginas |
| Tabla con el listado tras el acceso | SecciÃ³n `#panelUsuarios` en `index.html` |
| BotÃ³n hacia el formulario de registro | BotÃ³n en la secciÃ³n de la tabla |
| Registro: nombre, documento, correo, usuario, contraseÃ±a y confirmaciÃ³n | `registro.html` |
| Sitios de interÃ©s: enlaces externos | `sitios.html` |

### Credenciales de demostraciÃ³n

El inicio de sesiÃ³n es **simulado** y sirve solo para la prÃ¡ctica. Usuario `aprendiz`, contraseÃ±a `SENA2026`. No es seguro para datos reales.

## 2. Framework y herramientas

- **Bootstrap 5.3.3**: navbar, modal, cards, carousel, forms, tables y grid.
- **Bootstrap Icons 1.11.3**: Ã­conos.
- **HTML5, CSS3 y JavaScript** (sin dependencias adicionales).

## 3. InstalaciÃ³n

No necesita instalaciÃ³n. Clona el repositorio y abre `index.html` en el navegador. Bootstrap y los Ã­conos se cargan desde internet, asÃ­ que hace falta conexiÃ³n.

```bash
git clone https://github.com/TU_USUARIO/ProyectoWeb.git
cd ProyectoWeb
# Abrir index.html con el navegador
```

## 4. Estructura del proyecto

```
ProyectoWeb/
â”œâ”€â”€ index.html        # Inicio, panel con tabla y modal de inicio de sesiÃ³n
â”œâ”€â”€ nosotros.html     # MisiÃ³n, visiÃ³n, objetivos e historia
â”œâ”€â”€ productos.html    # Carrusel, galerÃ­a y cards de servicios
â”œâ”€â”€ contacto.html     # Formulario de contacto
â”œâ”€â”€ registro.html     # Formulario de registro
â”œâ”€â”€ sitios.html       # Enlaces externos de interÃ©s
â”œâ”€â”€ css/
â”‚   â””â”€â”€ estilos.css   # Colores, tipografÃ­as, diseÃ±os y animaciones
â”œâ”€â”€ js/
â”‚   â””â”€â”€ funciones.js  # Modal, tabla, validaciones y sesiÃ³n
â”œâ”€â”€ img/
â”‚   â”œâ”€â”€ lavadora.svg
â”‚   â”œâ”€â”€ nevera.svg
â”‚   â””â”€â”€ aire.svg
â”œâ”€â”€ .gitignore
â””â”€â”€ README.md
```

## 5. Control de versiones con Git y GitHub

### 5.1 Repositorio por consola

```bash
# Crear el repositorio local con la rama principal "main"
git init -b main

# Registrar tu identidad (solo la primera vez en el equipo)
git config user.name "Emanuel"
git config user.email "tu-correo@ejemplo.com"

# Primer commit
git add .
git commit -m "VersiÃ³n inicial del sitio con Bootstrap 5"

# Crear la rama de desarrollo
git branch develop

# Crear la rama personal y trabajar en ella
git checkout -b Emanuel develop
# ... editar archivos ...
git add .
git commit -m "Agrega validaciÃ³n al formulario de registro"

# Fusionar la rama personal en develop
git checkout develop
git merge --no-ff Emanuel -m "Fusiona la rama Emanuel en develop"

# Publicar la rama principal con los cambios de develop
git checkout main
git merge --no-ff develop -m "Publica la versiÃ³n de desarrollo en main"

# Conectar con GitHub (repositorio vacÃ­o creado en github.com)
git remote add origin https://github.com/TU_USUARIO/ProyectoWeb.git
git push -u origin main
git push -u origin develop
git push -u origin Emanuel

# Actualizar el repositorio local desde GitHub
git pull origin main

# Ver el historial y las ramas
git log --oneline --graph --all
git branch -a
```

### 5.2 Revertir cambios

```bash
git restore archivo.html          # descartar cambios no guardados de un archivo
git revert HEAD                   # crear un commit que deshace el Ãºltimo
git reset --soft HEAD~1           # quitar el Ãºltimo commit y conservar los cambios
```

### 5.3 Resolver conflictos

Cuando dos ramas cambian la misma lÃ­nea, `git merge` avisa del conflicto. Abre el archivo, busca las marcas `<<<<<<<`, `=======` y `>>>>>>>`, deja el texto correcto, y despuÃ©s:

```bash
git add archivo.html
git commit -m "Resuelve conflicto en archivo.html"
```

### 5.4 Repositorio con la extensiÃ³n de Visual Studio Code

*Pendiente: en VS Code, abrir el panel **Control de cÃ³digo fuente**, inicializar el repositorio, hacer commit, publicar la rama en GitHub y documentar con capturas de pantalla.*

## 6. Publicar en GitHub Pages

1. En GitHub, ve a **Settings â†’ Pages**.
2. En *Build and deployment*, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
3. El sitio queda en `https://TU_USUARIO.github.io/ProyectoWeb/`.

## 7. Enlaces de los repositorios

- Repositorio por consola: *pendiente, pegar aquÃ­ la URL*
- Repositorio con VS Code: *pendiente, pegar aquÃ­ la URL*

