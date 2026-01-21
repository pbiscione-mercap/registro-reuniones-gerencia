// Aplicación principal Express
require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

// Configuración de vistas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware para archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta principal
app.get('/', async (req, res) => {
    try {
        // Verificar si hay DATABASE_URL configurada
        if (!process.env.DATABASE_URL) {
            return res.render('pages/index', {
                title: 'Reuniones de Gerencia',
                activeMenu: 'inicio',
                reuniones: [],
                sinBaseDatos: true
            });
        }
        
        const ReunionModel = require('./models/ReunionModel');
        const reuniones = await ReunionModel.obtenerTodas();
        res.render('pages/index', {
            title: 'Reuniones de Gerencia',
            activeMenu: 'inicio',
            reuniones
        });
    } catch (error) {
        console.error('Error al cargar reuniones:', error);
        // Si es error de conexión, mostrar página sin base de datos
        if (error.code === 'ECONNREFUSED' || error.message && error.message.includes('ECONNREFUSED')) {
            return res.render('pages/index', {
                title: 'Reuniones de Gerencia',
                activeMenu: 'inicio',
                reuniones: [],
                sinBaseDatos: true
            });
        }
        res.status(500).render('pages/500', {
            title: 'Error del servidor',
            activeMenu: 'inicio',
            error: error
        });
    }
});

// Rutas
const reunionesRoutes = require('./routes/reunionesRoutes');
const temasRoutes = require('./routes/temasRoutes');
const accionablesRoutes = require('./routes/accionablesRoutes');
const categoriasRoutes = require('./routes/categoriasRoutes');

app.use('/reuniones', reunionesRoutes);
app.use('/temas', temasRoutes);
app.use('/accionables', accionablesRoutes);
app.use('/categorias', categoriasRoutes);

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).render('pages/404', {
        title: 'Página no encontrada',
        activeMenu: ''
    });
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).render('pages/500', {
        title: 'Error del servidor',
        activeMenu: '',
        error: err
    });
});

// Iniciar servidor solo en desarrollo local
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
}

// Exportar para Vercel
module.exports = app;

