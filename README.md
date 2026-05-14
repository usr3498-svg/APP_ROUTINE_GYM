# 🏋️ GymFlow — App de Rutinas de Gimnasio

App de gestión de rutinas de gimnasio construida con **Next.js 14 (App Router)**, **Tailwind CSS** y **SQLite** mediante `better-sqlite3`.

---

## 🚀 Instalación y ejecución

### Requisitos
- Node.js 18+ (recomendado: 20 LTS)
- npm o yarn

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar en modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

La base de datos `gym.db` se creará automáticamente en la raíz del proyecto en el primer arranque.

### Producción

```bash
npm run build
npm start
```

---

## 🗂 Estructura del proyecto

```
gym-routines/
├── app/
│   ├── api/
│   │   └── routines/
│   │       ├── route.ts          # GET (lista) + POST (crear)
│   │       └── [id]/
│   │           └── route.ts      # GET · PUT · DELETE por ID
│   ├── globals.css               # Estilos globales + fuentes
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Página principal (CRUD completo)
│
├── components/
│   ├── DeleteConfirm.tsx         # Modal de confirmación de borrado
│   ├── icons.tsx                 # Iconos SVG inline
│   ├── Modal.tsx                 # Modal reutilizable
│   ├── RoutineCard.tsx           # Tarjeta de rutina
│   ├── RoutineForm.tsx           # Formulario crear/editar
│   └── Sidebar.tsx               # Sidebar con filtros
│
├── lib/
│   ├── db.ts                     # Singleton SQLite + schema init
│   ├── types.ts                  # Tipos TypeScript compartidos
│   └── validations.ts            # Validaciones de payload
│
├── gym.db                        # Base de datos SQLite (auto-generada)
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 📡 API Endpoints

| Método   | Ruta                   | Descripción                        |
|----------|------------------------|------------------------------------|
| `GET`    | `/api/routines`        | Lista todas las rutinas            |
| `GET`    | `/api/routines?search=texto` | Búsqueda por título/descripción |
| `GET`    | `/api/routines?muscle_group=Pecho` | Filtro por grupo muscular |
| `POST`   | `/api/routines`        | Crea una nueva rutina              |
| `GET`    | `/api/routines/:id`    | Obtiene una rutina por ID          |
| `PUT`    | `/api/routines/:id`    | Actualiza una rutina               |
| `DELETE` | `/api/routines/:id`    | Elimina una rutina                 |

### Ejemplo POST `/api/routines`

```json
{
  "title": "Empuje — Pecho y Tríceps",
  "description": "Press banca 4x8, Fondos 3x12, Press militar 3x10...",
  "muscle_group": "Pecho"
}
```

---

## 🗄 Esquema de base de datos

```sql
CREATE TABLE routines (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  title        TEXT    NOT NULL CHECK(length(trim(title)) > 0),
  description  TEXT    NOT NULL DEFAULT '',
  muscle_group TEXT    NOT NULL,
  created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
```

---

## ✨ Funcionalidades

- **CRUD completo** — Crear, ver, editar y eliminar rutinas
- **Sidebar con filtros** — Filtra por grupo muscular con contadores
- **Búsqueda en tiempo real** — Por título y descripción (client-side)
- **10 grupos musculares** — Pecho, Espalda, Hombros, Bíceps, Tríceps, Piernas, Glúteos, Core, Full Body, Cardio
- **Validaciones** — Client-side y server-side con mensajes de error claros
- **Loading states** — Spinner en carga inicial y en formularios
- **Estado vacío** — Pantalla amigable cuando no hay rutinas
- **Diseño premium** — Tema oscuro estilo Notion/Linear con acento lima eléctrico
- **Responsive** — Grid adaptable de 1 a 4 columnas
- **Animaciones** — Fade-in, slide-up y scale-in suaves

---

## 🛠 Stack técnico

| Tecnología       | Rol                                  |
|------------------|--------------------------------------|
| Next.js 14       | Framework con App Router             |
| TypeScript       | Tipado estático                      |
| Tailwind CSS     | Estilos utilitarios                  |
| better-sqlite3   | Base de datos SQLite síncrona        |
| Syne             | Fuente display (titulares)           |
| DM Sans          | Fuente body (texto)                  |
