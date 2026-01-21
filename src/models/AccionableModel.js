// Modelo para Accionables
const pool = require('../config/database');

class AccionableModel {
    // Obtener todos los accionables
    static async obtenerTodos() {
        const client = await pool.connect();
        try {
            const result = await client.query(
                `SELECT a.*, t.titulo as tema_titulo, t.reunion_id,
                        r.titulo as reunion_titulo, r.fecha as reunion_fecha
                 FROM accionables a
                 LEFT JOIN temas t ON t.id = a.tema_id
                 LEFT JOIN reuniones r ON r.id = t.reunion_id
                 ORDER BY a.fecha_limite ASC, a.created_at ASC`
            );
            return result.rows;
        } catch (error) {
            console.error('Error al obtener accionables:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Obtener accionables por tema
    static async obtenerPorTema(temaId) {
        const client = await pool.connect();
        try {
            const result = await client.query(
                `SELECT * FROM accionables 
                 WHERE tema_id = $1 
                 ORDER BY fecha_limite ASC, created_at ASC`,
                [temaId]
            );
            return result.rows;
        } catch (error) {
            console.error('Error al obtener accionables por tema:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Obtener accionable por ID
    static async obtenerPorId(id) {
        const client = await pool.connect();
        try {
            const result = await client.query(
                `SELECT a.*, t.titulo as tema_titulo, t.reunion_id
                 FROM accionables a
                 LEFT JOIN temas t ON t.id = a.tema_id
                 WHERE a.id = $1`,
                [id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al obtener accionable:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Crear nuevo accionable
    static async crear(datos) {
        const client = await pool.connect();
        try {
            const { tema_id, descripcion, responsable, fecha_limite, estado } = datos;
            const result = await client.query(
                `INSERT INTO accionables (tema_id, descripcion, responsable, fecha_limite, estado) 
                 VALUES ($1, $2, $3, $4, $5) 
                 RETURNING *`,
                [tema_id, descripcion, responsable, fecha_limite, estado || 'pendiente']
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al crear accionable:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Actualizar accionable
    static async actualizar(id, datos) {
        const client = await pool.connect();
        try {
            const { descripcion, responsable, fecha_limite, estado } = datos;
            const result = await client.query(
                `UPDATE accionables 
                 SET descripcion = $1, responsable = $2, fecha_limite = $3, 
                     estado = $4, updated_at = NOW() 
                 WHERE id = $5 
                 RETURNING *`,
                [descripcion, responsable, fecha_limite, estado, id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al actualizar accionable:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Eliminar accionable
    static async eliminar(id) {
        const client = await pool.connect();
        try {
            await client.query('DELETE FROM accionables WHERE id = $1', [id]);
            return true;
        } catch (error) {
            console.error('Error al eliminar accionable:', error);
            throw error;
        } finally {
            client.release();
        }
    }
}

module.exports = AccionableModel;


