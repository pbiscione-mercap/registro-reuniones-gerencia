-- Datos de ejemplo para pruebas
-- Ejecutar después de crear las tablas

-- Insertar categorías de ejemplo (Ejes ISO 9001)
INSERT INTO categorias (nombre, descripcion) VALUES
('Satisfacción de Clientes', 'Temas relacionados con la satisfacción y necesidades de los clientes'),
('Mejora Continua', 'Iniciativas y acciones para mejorar procesos y servicios'),
('Gestión de Recursos', 'Administración de recursos humanos, materiales y tecnológicos'),
('Liderazgo', 'Decisiones estratégicas y dirección de la organización'),
('Planificación', 'Estrategias, objetivos y planificación organizacional')
ON CONFLICT DO NOTHING;

-- Insertar reunión de ejemplo
INSERT INTO reuniones (fecha, titulo, descripcion) VALUES
('2024-01-15', 'Reunión Gerencia - Enero 2024', 'Reunión mensual de gerencia para revisar temas estratégicos')
ON CONFLICT DO NOTHING;

-- Insertar temas de ejemplo (asumiendo que la reunión tiene id=1)
INSERT INTO temas (reunion_id, titulo, descripcion, categoria_id) VALUES
(1, 'Revisión de encuestas de satisfacción', 'Análisis de resultados de encuestas del último trimestre', 1),
(1, 'Implementación de nuevo sistema', 'Seguimiento del proyecto de implementación del sistema ERP', 2),
(1, 'Capacitación del personal', 'Plan de capacitación para el primer semestre', 3)
ON CONFLICT DO NOTHING;

-- Insertar accionables de ejemplo
INSERT INTO accionables (tema_id, descripcion, responsable, fecha_limite, estado) VALUES
(1, 'Enviar reporte de satisfacción a dirección', 'Juan Pérez', '2024-02-01', 'pendiente'),
(1, 'Implementar mejoras sugeridas por clientes', 'María González', '2024-02-15', 'en_progreso'),
(2, 'Completar migración de datos', 'Carlos Rodríguez', '2024-02-28', 'pendiente'),
(3, 'Definir cronograma de capacitaciones', 'Ana Martínez', '2024-01-30', 'completado')
ON CONFLICT DO NOTHING;


