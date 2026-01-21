// Modelo para Reuniones de Gerencia
const pool = require('../config/database');

class ReunionModel {
    // Obtener todas las reuniones
    static async obtenerTodas() {
        const client = await pool.connect();
        try {
            const result = await client.query(
                `SELECT r.*, 
                        COUNT(DISTINCT t.id) as total_temas,
                        COUNT(DISTINCT a.id) as total_accionables
                 FROM reuniones r
                 LEFT JOIN temas t ON t.reunion_id = r.id
                 LEFT JOIN accionables a ON a.tema_id = t.id
                 GROUP BY r.id
                 ORDER BY r.fecha DESC, r.created_at DESC`
            );
            return result.rows;
        } catch (error) {
            console.error('Error al obtener reuniones:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Obtener reunión por ID con temas y accionables
    static async obtenerPorId(id) {
        const client = await pool.connect();
        try {
            // Obtener datos de la reunión
            const reunionResult = await client.query(
                'SELECT * FROM reuniones WHERE id = $1',
                [id]
            );
            
            if (reunionResult.rows.length === 0) {
                return null;
            }

            const reunion = reunionResult.rows[0];

            // Obtener temas con sus categorías
            const temasResult = await client.query(
                `SELECT t.*, c.nombre as categoria_nombre, c.id as categoria_id
                 FROM temas t
                 LEFT JOIN categorias c ON c.id = t.categoria_id
                 WHERE t.reunion_id = $1
                 ORDER BY t.created_at ASC`,
                [id]
            );

            reunion.temas = temasResult.rows;

            // Obtener accionables para cada tema
            for (let tema of reunion.temas) {
                const accionablesResult = await client.query(
                    `SELECT * FROM accionables 
                     WHERE tema_id = $1 
                     ORDER BY fecha_limite ASC, created_at ASC`,
                    [tema.id]
                );
                tema.accionables = accionablesResult.rows;
            }

            return reunion;
        } catch (error) {
            console.error('Error al obtener reunión:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Crear nueva reunión
    static async crear(datos) {
        const client = await pool.connect();
        try {
            const { fecha, titulo, descripcion } = datos;
            const result = await client.query(
                `INSERT INTO reuniones (fecha, titulo, descripcion) 
                 VALUES ($1, $2, $3) 
                 RETURNING *`,
                [fecha, titulo, descripcion]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al crear reunión:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Actualizar reunión
    static async actualizar(id, datos) {
        const client = await pool.connect();
        try {
            const { fecha, titulo, descripcion } = datos;
            const result = await client.query(
                `UPDATE reuniones 
                 SET fecha = $1, titulo = $2, descripcion = $3, updated_at = NOW() 
                 WHERE id = $4 
                 RETURNING *`,
                [fecha, titulo, descripcion, id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error al actualizar reunión:', error);
            throw error;
        } finally {
            client.release();
        }
    }

    // Eliminar reunión
    static async eliminar(id) {
        const client = await pool.connect();
        try {
            await client.query('DELETE FROM reuniones WHERE id = $1', [id]);
            return true;
        } catch (error) {
            console.error('Error al eliminar reunión:', error);
            throw error;
        } finally {
            client.release();
        }
    }
}

module.exports = ReunionModel;


