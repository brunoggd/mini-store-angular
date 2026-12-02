# 🛒 Mini Store - Angular

Aplicación web de una tienda online desarrollada con **Angular**, que permite consultar, buscar y explorar productos mediante la API de [DummyJSON](https://dummyjson.com/).

El proyecto utiliza una arquitectura modular basada en componentes y servicios, separando las responsabilidades para favorecer la reutilización del código y facilitar su mantenimiento.

## 🚀 Características

- 🛍️ **Listado de productos:** visualización de productos obtenidos desde la API de DummyJSON.
- 🔎 **Búsqueda de productos:** permite filtrar productos por nombre.
- 📄 **Paginación:** navegación entre páginas de resultados mediante los parámetros `limit` y `skip` de la API.
- ⏳ **Estado Loading:** indicador visual durante la carga de información.
- ✅ **Estado Success:** presentación de los productos obtenidos correctamente.
- ❌ **Estado Error:** manejo de errores durante las solicitudes a la API.
- 🧩 **Componentes reutilizables:** separación de la interfaz en componentes independientes.

## 🏗️ Arquitectura del proyecto

El proyecto está organizado en los siguientes componentes y servicios:

| Elemento | Responsabilidad |
|---|---|
| Products Page | Página principal encargada de coordinar y mostrar los productos. |
| Product Card | Representa individualmente la información de cada producto. |
| Product List | Organiza y muestra la lista de productos. |
| Product Service | Gestiona las consultas a la API y la búsqueda de productos. |
| Pagination Component | Permite navegar entre las distintas páginas de resultados. |
| Loader Component | Muestra un indicador visual durante los procesos de carga. |

## 🛠️ Tecnologías utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- RxJS
- DummyJSON API

## ⚙️ Ejecución del proyecto

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/brunoggd/mini-store-angular.git
   ```

2. Ingresar a la carpeta del proyecto:

   ```bash
   cd mini-store-angular
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   ng serve
   ```

5. Abrir el navegador en:

   ```text
   http://localhost:4200/
   ```

## 🎯 Objetivo del proyecto

Practicar y profundizar los conocimientos de Angular, especialmente en la creación de componentes reutilizables, la comunicación entre componentes, la implementación de servicios, el consumo de APIs REST y la gestión de estados y paginación.

## 👨‍💻 Autor

**Bruno González**

Estudiante de la Tecnicatura Universitaria en Programación.

[GitHub](https://github.com/brunoggd)
