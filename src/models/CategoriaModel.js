// Modelo para Categorías/Ejes ISO 9001
const pool = require('../config/database');

class CategoriaModel {
    // Obtener todas las categorías
    static async obtenerTodas() {
        const client = await pool.connect();
        try {
            const result = await client.query(
                'SELECT * FROM categorias ORDER BY nombre ASC'
            );
            return result.rows;
        } catch (error) {
            console.error('Error al obtener categorías:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Obtener categoría por ID
    static async obtenerPorId(id) {
        const client = await pool.connect();
        try {
            const result = await client.query(
                'SELECT * FROM categorias WHERE id = $1',
                [id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al obtener categoría:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Crear nueva categoría
    static async crear(datos) {
        const client = await pool.connect();
        try {
            const { nombre, descripcion } = datos;
            const result = await client.query(
                `INSERT INTO categorias (nombre, descripcion) 
                 VALUES ($1, $2) 
                 RETURNING *`,
                [nombre, descripcion]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al crear categoría:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Actualizar categoría
    static async actualizar(id, datos) {
        const client = await pool.connect();
        try {
            const { nombre, descripcion } = datos;
            const result = await client.query(
                `UPDATE categorias 
                 SET nombre = $1, descripcion = $2, updated_at = NOW() 
                 WHERE id = $3 
                 RETURNING *`,
                [nombre, descripcion, id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al actualizar categoría:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Eliminar categoría
    static async eliminar(id) {
        const client = await pool.connect();
        try {
            await client.query('DELETE FROM categorias WHERE id = $1', [id]);
            return true;
        } catch (error) {
            console.error('Error al eliminar categoría:', error);
            throw error;
        } finally {
            client.release();
        }
    }
}

module.exports = CategoriaModel;


