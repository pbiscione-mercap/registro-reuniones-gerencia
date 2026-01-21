# Registro de Reuniones de Gerencia

Sistema web para registrar temas y accionables de reuniones de gerencia con clasificación ISO 9001.

## 📋 Descripción

Esta aplicación permite:
- Registrar reuniones de gerencia con fecha y descripción
- Agregar temas de agenda a cada reunión
- Clasificar temas en categorías/ejes ISO 9001 (ej: Satisfacción de Clientes, Mejora Continua)
- Crear accionables derivados de cada tema con responsable, fecha límite y estado
- Visualizar reuniones con sus temas y accionables organizados

## 🚀 Tecnologías

- **Backend**: Node.js + Express
- **Base de datos**: PostgreSQL (Neon)
- **Frontend**: EJS (templates)
- **Estilos**: CSS personalizado (estilo Google Drive-like)
- **Hosting**: Vercel

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/usuario/registro-reuniones-gerencia.git
cd registro-reuniones-gerencia
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear archivo `.env` basado en `.env.example`:

```env
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
PORT=3000
NODE_ENV=development
```

### 4. Configurar base de datos

1. Crear proyecto en [Neon](https://neon.tech)
2. Copiar la `DATABASE_URL` y agregarla al `.env`
3. Ejecutar los scripts SQL en orden:
   - `Database/01_create_tables.sql` - Crea las tablas
   - `Database/02_insert_sample_data.sql` - Inserta datos de ejemplo (opcional)

### 5. Ejecutar localmente

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🗄️ Estructura de Base de Datos

### Tablas principales:

- **reuniones**: Registro de reuniones de gerencia
- **temas**: Items de agenda de cada reunión
- **accionables**: Acciones derivadas de cada tema
- **categorias**: Ejes de clasificación ISO 9001

## 📁 Estructura del Proyecto

```
registro-reuniones-gerencia/
├── src/
│   ├── app.js                 # Aplicación Express principal
│   ├── config/
│   │   └── database.js        # Configuración de conexión PostgreSQL
│   ├── controllers/           # Controladores (lógica de requests/responses)
│   ├── models/                # Modelos de datos
│   ├── routes/                # Definición de rutas
│   ├── public/                # Archivos estáticos
│   │   ├── css/main.css
│   │   └── js/main.js
│   └── views/                 # Templates EJS
│       ├── layouts/
│       └── pages/
├── Database/                  # Scripts SQL
│   ├── 01_create_tables.sql
│   └── 02_insert_sample_data.sql
├── .env.example
├── package.json
├── vercel.json
└── README.md
```

## 🚀 Deploy en Vercel

1. Conectar el repositorio de GitHub a Vercel
2. Configurar variables de entorno en Vercel:
   - `DATABASE_URL`
   - `NODE_ENV=production`
3. El deploy se realizará automáticamente en cada push a `main`

## 📝 Uso

### Crear una reunión

1. Ir a "Reuniones" → "Nueva Reunión"
2. Completar título, fecha y descripción
3. Guardar

### Agregar temas

1. Abrir el detalle de una reunión
2. Click en "Agregar Tema"
3. Completar título y descripción
4. Opcionalmente asignar una categoría ISO 9001

### Crear accionables

1. En el detalle de una reunión, dentro de un tema
2. Click en "+ Agregar Accionable"
3. Completar descripción, responsable, fecha límite y estado
4. Guardar

### Gestionar categorías

1. Ir a "Categorías"
2. Crear nuevas categorías para clasificar temas
3. Las categorías se pueden asignar a los temas desde el detalle de la reunión

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia servidor en modo desarrollo con nodemon
- `npm start` - Inicia servidor en producción
- `npm run build` - Build del proyecto (para Vercel)

## 📄 Licencia

ISC


