const db = require('../config/db');

exports.getStats = async (req, res, next) => {
    try {
        const [total] = await db.query('SELECT COUNT(*) as count FROM chamados');
        const [abertos] = await db.query('SELECT COUNT(*) as count FROM chamados WHERE status != "fechado"');
        const [fechados] = await db.query('SELECT COUNT(*) as count FROM chamados WHERE status = "fechado"');
        const [atrasados] = await db.query('SELECT COUNT(*) as count FROM chamados WHERE data_vencimento_sla < NOW() AND status != "fechado"');
        
        res.json({
            total: total[0].count,
            abertos: abertos[0].count,
            fechados: fechados[0].count,
            atrasados: atrasados[0].count
        });
    } catch (error) {
        next(error);
    }
};

exports.getChartData = async (req, res, next) => {
    try {
        // Tickets grouped by status
        const [statusData] = await db.query('SELECT status, COUNT(*) as count FROM chamados GROUP BY status');
        
        // Tickets grouped by priority
        const [priorityData] = await db.query('SELECT prioridade, COUNT(*) as count FROM chamados GROUP BY prioridade');
        
        // Tickets grouped by sector
        const [sectorData] = await db.query(`
            SELECT s.nome as setor, COUNT(c.id) as count 
            FROM chamados c 
            JOIN usuarios u ON c.usuario_id = u.id 
            LEFT JOIN setores s ON u.setor_id = s.id 
            GROUP BY s.id
        `);
        
        res.json({
            byStatus: statusData,
            byPriority: priorityData,
            bySector: sectorData
        });
    } catch (error) {
        next(error);
    }
};
