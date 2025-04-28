# AlphaMovie

## Descripción del Proyecto

AlphaMovie es una plataforma web para la administración y reserva de funciones en un cine. Permite a los administradores gestionar películas, salas, horarios y usuarios, y a los clientes consultar la cartelera y comprar boletos en línea.

### Problema que Resuelve

Optimiza la gestión manual y desorganizada de funciones de cine, facilitando la reserva y control de disponibilidad de boletos.

### Público Objetivo

- **Administradores de cines**: Necesitan una plataforma eficiente para gestionar su operación.
- **Clientes**: Desean comprar boletos de manera rápida y sencilla.

### Objetivos Principales

- Facilitar la administración de películas, salas y horarios.
- Permitir a los usuarios registrarse y realizar reservas en línea.
- Garantizar un control eficiente de la disponibilidad de boletos.
- Ofrecer una interfaz para la consulta y compra de boletos.

## Autenticación y Roles

Utilizamos JWT (JSON Web Token) para la autenticación de usuarios. Los roles incluyen:

- **Administrador**: Gestiona películas, salas, funciones y usuarios.
- **Cliente**: Consulta cartelera y reserva boletos.
- **Taquillero**: Vende boletos y consulta funciones.

## Módulos Principales

1. **Gestión de Películas**: CRUD de películas.
2. **Gestión de Salas**: CRUD de salas de cine.
3. **Gestión de Funciones**: CRUD de horarios de películas.
4. **Gestión de Usuarios**: CRUD de usuarios.
5. **Gestión de Boletos**: CRUD de boletos.

## Módulo de Reportes

El administrador puede generar reportes de ventas, vistas y horarios con más clientes.

## Integración con API

La plataforma se integra con APIs externas para pagos en línea (Stripe) y para obtener información adicional de películas.

## Configuración del Proyecto

Este es el backend del proyecto, desarrollado en NestJS. Para configurar y ejecutar el proyecto:

```bash
$ npm install
$ npm run start
$ npm run start:dev
$ npm run start:prod
```

## Ejecutar Pruebas

```bash
$ npm run test
$ npm run test:e2e
$ npm run test:cov
```

## Integrantes

- Alejandro Muñoz
- Samuel Ibarra
- Santiago Castillo

