# Trabajo Práctico — Patrones de Diseño

Ejercicios de patrones de diseño resueltos en **TypeScript**, ejecutados directamente con Node.js.

- **Autor:** Pereyra Roman, Ramiro Nicolas
- **Materia:** TLP IV

---

## Contenido

| Archivo | Patrón | Descripción |
|---|---|---|
| [ej1.ts](ej1.ts) | Singleton | Un `Inventario` único y global de equipos, con constructor privado y acceso mediante `obtenerInstancia()`. |
| [ej2.ts](ej2.ts) | Factory Method | Una `EquipoFactory` que crea `Notebook`, `Desktop` o `Servidor` a partir de un tipo. |
| [ej3.ts](ej3.ts) | Observer | Un `Equipo` que notifica a sus observadores (`Soporte`) cada vez que cambia de estado. |
| [ej4.ts](ej4.ts) | Adapter | Un `AdaptorInventario` que adapta la clase legacy `InventarioViejo` a la interfaz `Inventario`. |

---

## Requisitos

- **Node.js 22.6 o superior** (recomendado 24.x). Node ejecuta los archivos `.ts` de forma nativa quitando los tipos, por lo que **no hace falta compilar**.
- **npm** (viene incluido con Node.js).

Para verificar las versiones instaladas:

```bash
node --version
npm --version
```

Si no tenés Node instalado, descargalo desde https://nodejs.org

---

## Cómo iniciar el proyecto

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd tp
```

### 2. Instalar las dependencias

```bash
npm install
```

Esto instala TypeScript como dependencia de desarrollo (usada para el chequeo de tipos).

### 3. Ejecutar los ejercicios

Cada ejercicio tiene su propio script:

```bash
npm run ej1    # Singleton
npm run ej2    # Factory Method
npm run ej3    # Observer
npm run ej4    # Adapter
```

También se pueden correr directamente con Node:

```bash
node ej1.ts
```

---

## Salida esperada

**Ejercicio 1 — Singleton**

```
[ { nombre: 'A01', tipo: 'Celular', estado: 'disponible' } ]
```

**Ejercicio 2 — Factory Method**

```
Tipo: Notebook, Nombre: HP, RAM: 16GB, Procesador: Ryzen 7
```

**Ejercicio 3 — Observer**

```
El equipo A01 pasó a En reparacion
```

**Ejercicio 4 — Adapter**

```
[
  { nombre: 'HP', tipo: 'Notebook', estado: 'Disponible' },
  { nombre: 'Dell', tipo: 'Notebook', estado: 'Disponible' },
  { nombre: 'Lenovo', tipo: 'Notebook', estado: 'Disponible' }
]
```

---

## Verificar los tipos (opcional)

Para chequear que no haya errores de tipos sin generar archivos JavaScript:

```bash
npx tsc --noEmit
```

La configuración del compilador está en [tsconfig.json](tsconfig.json), con `strict` activado.

---

## Estructura del proyecto

```
tp/
├── ej1.ts              # Patrón Singleton
├── ej2.ts              # Patrón Factory Method
├── ej3.ts              # Patrón Observer
├── ej4.ts              # Patrón Adapter
├── package.json        # Scripts y dependencias
├── tsconfig.json       # Configuración de TypeScript
└── README.md
```

---

## Problemas comunes

- **`ERR_UNKNOWN_FILE_EXTENSION` o error al ejecutar un `.ts`**: la versión de Node es anterior a la 22.6. Actualizá Node o probá con `node --experimental-strip-types ej1.ts`.
- **`Cannot find module 'typescript'`**: faltó correr `npm install`.
