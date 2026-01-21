// Modelo para Temas de Agenda
const pool = require('../config/database');

class TemaModel {
    // Obtener todos los temas
    static async obtenerTodos() {
        const client = await pool.connect();
        try {
            const result = await client.query(
                `SELECT t.*, r.titulo as reunion_titulo, r.fecha as reunion_fecha,
                        c.nombre as categoria_nombre
                 FROM temas t
                 LEFT JOIN reuniones r ON r.id = t.reunion_id
                 LEFT JOIN categorias c ON c.id = t.categoria_id
                 ORDER BY r.fecha DESC, t.created_at ASC`
            );
            return result.rows;
        } catch (error) {
            console.error('Error al obtener temas:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Obtener temas por reunión
    static async obtenerPorReunion(reunionId) {
        const client = await pool.connect();
        try {
            const result = await client.query(
                `SELECT t.*, c.nombre as categoria_nombre, c.id as categoria_id
                 FROM temas t
                 LEFT JOIN categorias c ON c.id = t.categoria_id
                 WHERE t.reunion_id = $1
                 ORDER BY t.created_at ASC`,
                [reunionId]
            );
            return result.rows;
        } catch (error) {
            console.error('Error al obtener temas por reunión:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Obtener tema por ID
    static async obtenerPorId(id) {
        const client = await pool.connect();
        try {
            const result = await client.query(
                `SELECT t.*, r.titulo as reunion_titulo, r.fecha as reunion_fecha,
                        c.nombre as categoria_nombre, c.id as categoria_id
                 FROM temas t
                 LEFT JOIN reuniones r ON r.id = t.reunion_id
                 LEFT JOIN categorias c ON c.id = t.categoria_id
                 WHERE t.id = $1`,
                [id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al obtener tema:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Crear nuevo tema
    static async crear(datos) {
        const client = await pool.connect();
        try {
            const { reunion_id, titulo, descripcion, categoria_id } = datos;
            const result = await client.query(
                `INSERT INTO temas (reunion_id, titulo, descripcion, categoria_id) 
                 VALUES ($1, $2, $3, $4) 
                 RETURNING *`,
                [reunion_id, titulo, descripcion, categoria_id || null]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al crear tema:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Actualizar tema
    static async actualizar(id, datos) {
        const client = await pool.connect();
        try {
            const { titulo, descripcion, categoria_id } = datos;
            const result = await client.query(
                `UPDATE temas 
                 SET titulo = $1, descripcion = $2, categoria_id = $3, updated_at = NOW() 
                 WHERE id = $4 
                 RETURNING *`,
                [titulo, descripcion, categoria_id || null, id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al actualizar tema:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Eliminar tema
    static async eliminar(id) {
        const client = await pool.connect();
        try {
            await client.query('DELETE FROM temas WHERE id = $1', [id]);
            return true;
        } catch (error) {
            console.error('Error al eliminar tema:', error);
            throw error;
        } finally {
            client.release();
        }
    }
}

module.exports = TemaModel;


